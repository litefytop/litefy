import path from "node:path";
import axios from "axios";
import fs from "fs-extra";
import logger from "../utils/logger";
import {
  loadRegistry,
  resolveContentUrl,
  resolveIconDependency,
} from "../utils/registry";
import {
  UI_BARREL_INDEX_SOURCE,
  writeBarrelIndex,
  writeSkinBarrelIndex,
} from "../utils/barrel";
import {
  addSingle,
  entryFilesExist,
  styleInstall,
  type Registry,
  type RegistryEntry,
} from "./style";
import { installSkill } from "../utils/skill";
import { parseChangelog } from "../utils/changelog";
import {
  laneForEntry,
  normalizeConfig,
  skinBaseFromUrl,
  type LaneName,
  type LitefyConfig,
} from "../utils/config";
import { ensureIconLane } from "../utils/icon-lane";
import { CUSTOM_STYLE_SCHEME } from "../utils/style-preset";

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
    const res = await axios.get<string>(resolveContentUrl(entry.url), { timeout: 10000 });
    return res.data;
  } catch {
    throw new Error(
      `Download failed for the changelog: ${entry.url} unreachable — check your network or the site deployment status.`,
    );
  }
}

function staleFileCandidates(
  name: string,
  lane: LaneName,
  config: LitefyConfig,
  cwd: string,
): string[] {
  const root = path.resolve(cwd, config[lane].path);
  if (lane === "components") {
    if (name === "icons" || /^icons\/[^/]+$/u.test(name)) {
      return [path.join(root, "icons.tsx")];
    }
    if (name.startsWith("icons/")) {
      return [path.join(root, "..", "icons", `${name.split("/").pop()}.tsx`)];
    }
    return [path.join(root, `${name}.tsx`)];
  }
  if (lane === "utils") {
    return [path.join(root, `${name}.ts`), path.join(root, `${name}.tsx`)];
  }
  if (lane === "skins") {
    return [path.join(root, `${name}.tsx`)];
  }
  if (lane === "templates") {
    const base = name.startsWith("templates/") ? name.slice("templates/".length) : name;
    return [path.join(root, `${base}.tsx`)];
  }
  return [];
}

async function removeStaleFiles(
  name: string,
  lane: LaneName,
  config: LitefyConfig,
  cwd: string,
): Promise<void> {
  for (const file of staleFileCandidates(name, lane, config, cwd)) {
    if (await fs.pathExists(file)) {
      await fs.remove(file);
      logger.info(`[update] deleted stale file ${path.relative(cwd, file)}`);
    }
  }
}

async function pruneObsolete(
  config: LitefyConfig,
  registry: Registry,
  cwd: string,
): Promise<void> {
  const keptComponents: string[] = [];
  for (const name of config.components.installed) {
    const entry = registry[name];
    if (!entry) {
      await removeStaleFiles(name, "components", config, cwd);
      logger.info(`[update] pruned obsolete entry "${name}" (no longer in registry)`);
      continue;
    }
    if (entry.type === "skin") {
      await removeStaleFiles(name, "components", config, cwd);
      if (!config.skins.installed.includes(name)) config.skins.installed.push(name);
      logger.info(`[update] moved "${name}" to the skins lane (now a skin-only entry)`);
      continue;
    }
    if (entry.type !== "component") {
      await removeStaleFiles(name, "components", config, cwd);
      logger.info(`[update] pruned "${name}" from components (now a ${entry.type} entry)`);
      continue;
    }
    keptComponents.push(name);
  }
  config.components.installed = keptComponents;

  const keptUtils: string[] = [];
  for (const name of config.utils.installed) {
    if (!registry[name]) {
      await removeStaleFiles(name, "utils", config, cwd);
      logger.info(`[update] pruned obsolete entry "${name}" (no longer in registry)`);
      continue;
    }
    keptUtils.push(name);
  }
  config.utils.installed = keptUtils;

  const keptTemplates: string[] = [];
  for (const name of config.templates.installed) {
    if (!registry[name]) {
      await removeStaleFiles(name, "templates", config, cwd);
      logger.info(`[update] pruned obsolete entry "${name}" (no longer in registry)`);
      continue;
    }
    keptTemplates.push(name);
  }
  config.templates.installed = keptTemplates;

  const keptSkins: string[] = [];
  for (const name of config.skins.installed) {
    const entry = registry[name];
    if (!entry) {
      await removeStaleFiles(name, "skins", config, cwd);
      logger.info(`[update] pruned obsolete skin "${name}" (no longer in registry)`);
      continue;
    }
    if (entry.type === "component" && !config.components.installed.includes(name)) {
      config.components.installed.push(name);
      logger.info(`[update] moved "${name}" to the components lane (now a component entry)`);
    }
    keptSkins.push(name);
  }
  config.skins.installed = keptSkins;
}

async function reconcileEntries(
  registry: Registry,
  config: LitefyConfig,
  cwd: string,
  overwrite: boolean,
): Promise<boolean> {
  const iconLibrary = config.iconLibrary ?? "lucide";
  let ok = true;

  const ensureEntry = async (name: string, entry: RegistryEntry): Promise<void> => {
    const lane = laneForEntry(entry);
    if (!lane || lane === "styles") return;
    const list = config[lane].installed;
    const targetDir = config[lane].path;
    let available = await entryFilesExist(entry, targetDir, cwd);
    if (!(lane === "components" && name.startsWith("icons/")) && (overwrite || !available)) {
      const result = await addSingle(name, entry, targetDir, cwd, { overwrite: true });
      ok &&= result.ok;
      available = result.ok;
    }
    if (available && !list.includes(name)) list.push(name);
  };

  const ensureSkin = async (name: string, skinUrl: string): Promise<void> => {
    const skinEntry: RegistryEntry = { type: "skin", url: skinUrl };
    const skinBase = skinBaseFromUrl(skinUrl);
    if (!config.skins.installed.includes(skinBase)) config.skins.installed.push(skinBase);
    const exists = await entryFilesExist(skinEntry, config.skins.path, cwd);
    if (overwrite || !exists) {
      const result = await addSingle(`${name} skin`, skinEntry, config.skins.path, cwd, {
        overwrite: true,
      });
      ok &&= result.ok;
    }
  };

  const queue: string[] = [];
  for (const name of config.components.installed) queue.push(name);
  for (const name of config.utils.installed) queue.push(name);
  for (const name of config.templates.installed) queue.push(name);
  for (const name of config.skins.installed) {
    if (registry[name]?.type === "skin") queue.push(name);
  }

  const processed = new Set<string>();
  while (queue.length) {
    const name = queue.shift();
    if (!name || processed.has(name)) continue;
    const entry = registry[name];
    if (!entry) continue;
    processed.add(name);
    if (entry.type === "asset" || entry.type === "css") continue;

    await ensureEntry(name, entry);
    if (entry.type === "component" && entry.skin) {
      await ensureSkin(name, entry.skin);
    }

    for (const dep of entry.dependence ?? []) {
      const depName = resolveIconDependency(dep, iconLibrary, registry);
      if (!registry[depName]) {
        if (depName !== dep) {
          logger.warn(`Icon library "${iconLibrary}" has no glyph entry ${depName} required by ${name}, skipped.`);
        } else {
          logger.warn(`[update] dependency "${dep}" of ${name} not found in registry, skipped.`);
        }
        continue;
      }
      if (!processed.has(depName)) queue.push(depName);
    }
  }
  return ok;
}

async function ensureLaneDirs(config: LitefyConfig, cwd: string): Promise<void> {
  for (const lane of ["components", "utils", "skins", "styles", "templates"] as const) {
    await fs.ensureDir(path.resolve(cwd, config[lane].path));
  }
}

async function ensureBarrels(
  config: LitefyConfig,
  registry: Registry,
  cwd: string,
): Promise<void> {
  const compIndex = path.resolve(cwd, config.components.path, "index.ts");
  await writeBarrelIndex(compIndex, config.components.installed, registry);
  const utilIndex = path.resolve(cwd, config.utils.path, "index.ts");
  await writeBarrelIndex(utilIndex, config.utils.installed, registry);
  const skinsIndex = path.resolve(cwd, config.skins.path, "index.ts");
  await writeSkinBarrelIndex(skinsIndex, config.skins.installed);

  const rootIndex = path.join(path.dirname(path.resolve(cwd, config.components.path)), "index.ts");
  if (!(await fs.pathExists(rootIndex))) {
    await fs.ensureDir(path.dirname(rootIndex));
    await fs.writeFile(rootIndex, UI_BARREL_INDEX_SOURCE, "utf-8");
    logger.info(`[update] created ${path.relative(cwd, rootIndex)}`);
  }
}

async function schemeFilesMissing(
  registry: Registry,
  scheme: string,
  stylesPath: string,
  cwd: string,
): Promise<boolean> {
  for (const key of [`style/${scheme}/preset`, `style/${scheme}/design`]) {
    const entry = registry[key];
    if (!entry) continue;
    if (!(await entryFilesExist(entry, stylesPath, cwd))) return true;
  }
  return false;
}

export async function update() {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.error("litefy.json not found — run \"litefy init\" first.");
    return;
  }

  let config = (await fs.readJson(configPath)) as LitefyConfig;
  normalizeConfig(config);
  const previousVersion = config.version;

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

  if (outdated) logger.step(`Updating Litefy v${current} → v${latest}`);
  let ok = true;

  await pruneObsolete(config, registry, cwd);

  const iconResult = await ensureIconLane(registry, config, cwd, outdated);
  ok &&= iconResult.ok;

  const reconcileOk = await reconcileEntries(registry, config, cwd, outdated);
  ok &&= reconcileOk;

  await ensureLaneDirs(config, cwd);
  await ensureBarrels(config, registry, cwd);
  await fs.writeJson(configPath, config, { spaces: 2 });

  if (config.scheme === CUSTOM_STYLE_SCHEME) {
    const stylesRoot = path.resolve(cwd, config.styles.path);
    const customMissing =
      !config.stylePreset ||
      !(await fs.pathExists(path.join(stylesRoot, "index.css"))) ||
      !(await fs.pathExists(path.join(stylesRoot, "design.md")));
    if (outdated || customMissing) {
      if (!config.stylePreset) {
        ok = false;
        logger.warn(
          'Custom style scheme has no stylePreset in litefy.json — run "litefy style --preset <code>" to import it again.',
        );
      } else {
        try {
          const styleOk = await styleInstall(config.scheme, {});
          ok &&= styleOk;
        } catch (error) {
          ok = false;
          logger.warn(`Style sync failed: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
    }
  } else if (config.scheme) {
    const missingScheme = await schemeFilesMissing(registry, config.scheme, config.styles.path, cwd);
    if (outdated || missingScheme) {
      try {
        const styleOk = await styleInstall(config.scheme, {});
        ok &&= styleOk;
      } catch (error) {
        ok = false;
        logger.warn(`Style sync failed: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  config = (await fs.readJson(configPath)) as LitefyConfig;
  const skillOk = await installSkill(registry, cwd, config);
  ok &&= skillOk;

  if (outdated) {
    if (ok) {
      config.version = latest;
    } else {
      config.version = previousVersion;
      logger.warn(
        "Some files failed to download — the version was not bumped. Fix network issues and re-run \"litefy update\".",
      );
    }
  }
  await fs.writeJson(configPath, config, { spaces: 2 });

  if (outdated && config.version === latest) {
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