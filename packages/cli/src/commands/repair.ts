import path from "node:path";
import fs from "fs-extra";
import logger from "../utils/logger";
import { loadRegistry } from "../utils/registry";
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
import { installSkill, skillFilePaths } from "../utils/skill";
import { fetchComponentVersion } from "../utils/changelog";
import {
  laneForEntry,
  normalizeConfig,
  skinBaseFromUrl,
  type LitefyConfig,
} from "../utils/config";
import { ensureIconLane } from "../utils/icon-lane";
import { CUSTOM_STYLE_SCHEME } from "../utils/style-preset";

export async function repair() {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.warn(`litefy.json not found at ${configPath}`);
    logger.info("Please run `litefy init` first.");
    return;
  }

  const config = (await fs.readJson(configPath)) as LitefyConfig;
  normalizeConfig(config);
  const registry: Registry = await loadRegistry();

  let changed = false;
  let ok = true;
  const allNames = new Set<string>([
    ...config.components.installed,
    ...config.utils.installed,
    ...config.templates.installed,
    ...config.skins.installed,
  ]);

  for (const name of allNames) {
    const entry = registry[name];
    if (!entry) {
      logger.warn(`[repair] ${name} exists in config but missing from registry, skip`);
      continue;
    }
    const lane = laneForEntry(entry);
    if (!lane || lane === "styles") continue;
    const targetDir = config[lane].path;
    const targetList = config[lane].installed;
    const exists = await entryFilesExist(entry, targetDir, cwd);
    if (!exists) {
      logger.info(`[repair] missing file, restoring ${name}`);
      const result = await addSingle(name, entry, targetDir, cwd, { overwrite: true });
      changed ||= result.changed;
      ok &&= result.ok;
      if (result.ok && !targetList.includes(name)) targetList.push(name);
    } else if (!targetList.includes(name)) {
      targetList.push(name);
    }

    if (entry.type === "component" && entry.skin) {
      const skinEntry: RegistryEntry = { type: "skin", url: entry.skin };
      const skinBase = skinBaseFromUrl(entry.skin);
      if (!config.skins.installed.includes(skinBase)) config.skins.installed.push(skinBase);
      if (!(await entryFilesExist(skinEntry, config.skins.path, cwd))) {
        logger.info(`[repair] missing skin file, restoring ${name}`);
        const skinResult = await addSingle(`${name} skin`, skinEntry, config.skins.path, cwd, {
          overwrite: true,
        });
        changed ||= skinResult.changed;
        ok &&= skinResult.ok;
      }
    }
  }

  const iconResult = await ensureIconLane(registry, config, cwd, false);
  changed ||= iconResult.changed;
  ok &&= iconResult.ok;

  if (config.skill) {
    const skillDir = path.dirname(path.resolve(cwd, config.skill.path));
    const missingSkillFile = (
      await Promise.all(
        skillFilePaths(registry).map((file) => fs.pathExists(path.join(skillDir, file))),
      )
    ).some((exists) => !exists);
    if (missingSkillFile) {
      logger.info("[repair] missing skill file, restoring");
      await installSkill(registry, cwd, config);
    }
  }

  await writeBarrelIndex(
    path.resolve(cwd, config.components.path, "index.ts"),
    config.components.installed,
    registry,
  );
  await writeBarrelIndex(
    path.resolve(cwd, config.utils.path, "index.ts"),
    config.utils.installed,
    registry,
  );
  await writeSkinBarrelIndex(
    path.resolve(cwd, config.skins.path, "index.ts"),
    config.skins.installed,
  );
  const rootIndex = path.join(path.dirname(path.resolve(cwd, config.components.path)), "index.ts");
  if (!(await fs.pathExists(rootIndex))) {
    await fs.ensureDir(path.dirname(rootIndex));
    await fs.writeFile(rootIndex, UI_BARREL_INDEX_SOURCE, "utf-8");
    logger.info(`[repair] created ${path.relative(cwd, rootIndex)}`);
  }

  if (changed) {
    const componentVersion = await fetchComponentVersion(registry);
    if (componentVersion) config.version = componentVersion;
    else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  }
  await fs.writeJson(configPath, config, { spaces: 2 });

  if (config.scheme === CUSTOM_STYLE_SCHEME) {
    const stylesRoot = path.resolve(cwd, config.styles.path);
    const customMissing =
      !(await fs.pathExists(path.join(stylesRoot, "index.css"))) ||
      !(await fs.pathExists(path.join(stylesRoot, "design.md")));
    if (customMissing) {
      if (!config.stylePreset) {
        ok = false;
        logger.warn(
          '[repair] custom style scheme has no stylePreset in litefy.json — run "litefy style --preset <code>" to import it again.',
        );
      } else {
        logger.info("[repair] missing custom style file, restoring the stored preset");
        const styleOk = await styleInstall(config.scheme, { overwrite: true });
        if (!styleOk) {
          ok = false;
          logger.warn("[repair] custom style preset failed to restore");
        }
      }
    }
  } else if (config.scheme) {
    const schemeKeys = [`style/${config.scheme}/preset`, `style/${config.scheme}/design`];
    let schemeMissing = false;
    for (const key of schemeKeys) {
      const entry = registry[key];
      if (!entry) continue;
      if (!(await entryFilesExist(entry, config.styles.path, cwd))) {
        schemeMissing = true;
        break;
      }
    }
    if (schemeMissing) {
      logger.info(`[repair] missing scheme file, restoring ${config.scheme}`);
      const styleOk = await styleInstall(config.scheme, { overwrite: true });
      if (!styleOk) {
        ok = false;
        logger.warn(`[repair] scheme styles failed to restore for ${config.scheme}`);
      }
    }
  }

  if (!ok) logger.warn("[repair] some files failed to download — re-run \"litefy repair\" after checking your network.");
  logger.success("Repair finished");
}

export default repair;