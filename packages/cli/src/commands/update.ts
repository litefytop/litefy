import path from "node:path";
import axios from "axios";
import fs from "fs-extra";
import logger from "../utils/logger";
import { getFileNameFromUrl, loadRegistry } from "../utils/registry";
import { writeBarrelIndex, writeSkinBarrelIndex } from "../utils/barrel";
import { addSingle, styleInstall, type Registry, type RegistryEntry } from "./style";
import { installSkill } from "../utils/skill";

interface LitefyConfig {
  version?: string;
  scheme?: string;
  iconLibrary?: string;
  skill?: { path: string; version: string };
  components: {
    path: string;
    installed: string[];
  };
  utils: {
    path: string;
    installed: string[];
  };
  skins?: {
    path: string;
    installed: string[];
  };
  styles: {
    path: string;
    installed: string[];
  };
  templates?: {
    path: string;
    installed: string[];
  };
}

function compareSemver(a: string, b: string): number {
  const pa = a.split(".");
  const pb = b.split(".");
  for (let i = 0; i < 3; i++) {
    const na = Number.parseInt(pa[i] ?? "0", 10) || 0;
    const nb = Number.parseInt(pb[i] ?? "0", 10) || 0;
    if (na !== nb) return na - nb;
  }
  return 0;
}

async function fetchEntryText(entry: RegistryEntry): Promise<string> {
  try {
    const res = await axios.get<string>(entry.url, { timeout: 10000 });
    return res.data;
  } catch {
    throw new Error(
      `Download failed for the changelog: ${entry.url} unreachable — check your network or the site deployment status.`,
    );
  }
}

function parseChangelog(markdown: string): Array<{ version: string; body: string }> {
  const sections: Array<{ version: string; body: string }> = [];
  const lines = markdown.split(/\r?\n/u);
  let current: { version: string; body: string[] } | null = null;
  for (const line of lines) {
    const match = /^## (\d+\.\d+\.\d+)\s*$/u.exec(line);
    if (match) {
      if (current) sections.push({ version: current.version, body: current.body.join("\n").trim() });
      current = { version: match[1]!, body: [] };
    } else if (current) {
      current.body.push(line);
    }
  }
  if (current) sections.push({ version: current.version, body: current.body.join("\n").trim() });
  return sections;
}

export async function update() {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.error("litefy.json not found — run \"litefy init\" first.");
    return;
  }

  let config = (await fs.readJson(configPath)) as LitefyConfig;
  // Old configs predate the skins lane: default it next to components, same
  // rule as add (posix form — the paths land in litefy.json cross-platform).
  config.skins =
    config.skins ??
    {
      path: path.posix.join(path.posix.dirname(config.components.path), "skins"),
      installed: [],
    };

  const registry: Registry = await loadRegistry();

  const changelogEntry = registry["ai/changelog"];
  if (!changelogEntry) {
    logger.error(
      "ai/changelog missing from the registry — the site deployment may be stale. Redeploy litefy.top or check the copy-registry output.",
    );
    return;
  }
  let changelog: string;
  try {
    changelog = await fetchEntryText(changelogEntry);
  } catch (error) {
    logger.error(error instanceof Error ? error.message : String(error));
    return;
  }
  const sections = parseChangelog(changelog);
  const latest = sections[0]?.version;
  if (!latest) {
    logger.error("No version section found in the changelog.");
    return;
  }

  const current = config.version ?? "0.0.0";
  const outdated = compareSemver(current, latest) < 0;

  if (outdated) {
    logger.step(`Updating Litefy v${current} → v${latest}`);
    let ok = true;

    // Whole-set re-pull from the installed lists (the update counterpart of
    // repair, but unconditional and at the new version). The pinned icon
    // adapter rides in components.installed, so it refreshes here too.
    for (const name of config.components.installed) {
      const entry = registry[name];
      if (!entry) {
        logger.warn(`[update] ${name} exists in config but missing from registry, skip`);
        continue;
      }
      const result = await addSingle(name, entry, config.components.path, cwd, { overwrite: true });
      ok &&= result.ok;
      if (entry.skin) {
        const skinResult = await addSingle(
          `${name} skin`,
          { type: "skin", url: entry.skin },
          config.skins.path,
          cwd,
          { overwrite: true },
        );
        ok &&= skinResult.ok;
        const skinBase = path.basename(getFileNameFromUrl(entry.skin), path.extname(entry.skin));
        if (!config.skins.installed.includes(skinBase)) config.skins.installed.push(skinBase);
      }
    }

    for (const name of config.utils.installed) {
      const entry = registry[name];
      if (!entry) {
        logger.warn(`[update] ${name} exists in config but missing from registry, skip`);
        continue;
      }
      const result = await addSingle(name, entry, config.utils.path, cwd, { overwrite: true });
      ok &&= result.ok;
    }

    if (config.templates) {
      for (const name of config.templates.installed) {
        const entry = registry[name];
        if (!entry) {
          logger.warn(`[update] ${name} exists in config but missing from registry, skip`);
          continue;
        }
        const result = await addSingle(name, entry, config.templates.path, cwd, { overwrite: true });
        ok &&= result.ok;
      }
    }

    // Barrels reflect the refreshed installed lists before the lane state is
    // persisted — styleInstall reads and writes litefy.json on its own.
    const compIndex = path.resolve(cwd, config.components.path, "index.ts");
    await writeBarrelIndex(compIndex, config.components.installed, registry);
    const utilIndex = path.resolve(cwd, config.utils.path, "index.ts");
    await writeBarrelIndex(utilIndex, config.utils.installed, registry);
    const skinsIndex = path.resolve(cwd, config.skins.path, "index.ts");
    await writeSkinBarrelIndex(skinsIndex, config.skins.installed);

    await fs.writeJson(configPath, config, { spaces: 2 });

    if (config.scheme) {
      try {
        await styleInstall(config.scheme, {});
      } catch (error) {
        ok = false;
        logger.warn(`Style sync failed: ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    config = (await fs.readJson(configPath)) as LitefyConfig;
    if (ok) {
      config.version = latest;
    } else {
      logger.warn("Some files failed to download — the version was not bumped. Fix network issues and re-run \"litefy update\".");
    }
  }

  // The skill is rewritten (or first-installed) on every run so its version
  // line and rules stay current even on up-to-date projects.
  await installSkill(registry, cwd, config);
  await fs.writeJson(configPath, config, { spaces: 2 });

  if (outdated && config.version === latest) {
    // Sections are newest-first; include everything newer than the installed
    // version, unshift reorders them oldest-first for print.
    const pending: Array<{ version: string; body: string }> = [];
    for (const section of sections) {
      if (compareSemver(section.version, current) > 0) pending.unshift(section);
    }
    for (const section of pending) {
      logger.step(`v${section.version}`);
      if (section.body) logger.info(section.body);
    }
    logger.success(`Litefy updated to v${latest}.`);
  } else if (!outdated) {
    logger.info(`Already up to date (v${current}).`);
  }
  logger.info(
    "Hand this output to your AI assistant, or have it read .agents/skills/litefy/SKILL.md to review affected components for migration.",
  );
}

export default update;
