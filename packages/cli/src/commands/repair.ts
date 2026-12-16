import path from "node:path";
import fs from "fs-extra";
import logger from "../utils/logger";
import { getFileNameFromUrl, loadRegistry } from "../utils/registry";
import { writeBarrelIndex } from "../utils/barrel";
import { addSingle, entryFileUrls, styleInstall, type Registry, type RegistryEntry } from "./style";
import { installSkill, skillFilePaths } from "../utils/skill";
import { fetchComponentVersion } from "../utils/changelog";

interface LitefyConfig {
  version?: string;
  scheme?: string;
  skill?: {
    path: string;
  };
  components: {
    path: string;
    installed: string[];
  };
  utils: {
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

export async function repair() {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.warn(`litefy.json not found at ${configPath}`);
    logger.info("Please run `litefy init` first.");
    return;
  }

  const config = (await fs.readJson(configPath)) as LitefyConfig;
  const registry: Registry = await loadRegistry();

  const processList: Array<{
    name: string;
    entry: RegistryEntry;
    targetDir: string;
  }> = [];

  for (const name of config.components.installed) {
    const entry = registry[name];
    if (!entry) {
      logger.warn(`[repair] ${name} exists in config but missing from registry, skip`);
      continue;
    }
    processList.push({ name, entry, targetDir: config.components.path });
  }

  for (const name of config.utils.installed) {
    const entry = registry[name];
    if (!entry) {
      logger.warn(`[repair] ${name} exists in config but missing from registry, skip`);
      continue;
    }
    processList.push({ name, entry, targetDir: config.utils.path });
  }

  if (config.templates) {
    for (const name of config.templates.installed) {
      const entry = registry[name];
      if (!entry) {
        logger.warn(`[repair] ${name} exists in config but missing from registry, skip`);
        continue;
      }
      processList.push({ name, entry, targetDir: config.templates.path });
    }
  }

  let changed = false;
  for (const item of processList) {
    const { name, entry, targetDir } = item;
    let missing = false;
    for (const url of entryFileUrls(entry)) {
      const fileName = entry.installAs ?? getFileNameFromUrl(url);
      if (!(await fs.pathExists(path.resolve(cwd, targetDir, fileName)))) {
        missing = true;
        break;
      }
    }
    if (!missing) continue;
    logger.info(`[repair] missing file, restoring ${name}`);
    const result = await addSingle(name, entry, targetDir, cwd, { overwrite: true });
    changed ||= result.changed;
  }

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

  const compIndex = path.resolve(cwd, config.components.path, "index.ts");
  await writeBarrelIndex(compIndex, config.components.installed, registry);

  const hookIndex = path.resolve(cwd, config.utils.path, "index.ts");
  await writeBarrelIndex(hookIndex, config.utils.installed, registry);

  if (changed) {
    const componentVersion = await fetchComponentVersion(registry);
    if (componentVersion) config.version = componentVersion;
    else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  }
  await fs.writeJson(configPath, config, { spaces: 2 });

  if (config.scheme) {
    const schemeKeys = [`style/${config.scheme}/preset`, `style/${config.scheme}/design`];
    let schemeMissing = false;
    for (const key of schemeKeys) {
      const entry = registry[key];
      if (!entry) continue;
      for (const url of entryFileUrls(entry)) {
        const fileName = entry.installAs ?? getFileNameFromUrl(url);
        if (!(await fs.pathExists(path.resolve(cwd, config.styles.path, fileName)))) {
          schemeMissing = true;
          break;
        }
      }
      if (schemeMissing) break;
    }
    if (schemeMissing) {
      logger.info(`[repair] missing scheme file, restoring ${config.scheme}`);
      await styleInstall(config.scheme, { overwrite: true });
    }
  }

  logger.success("Repair finished");
}

export default repair;
