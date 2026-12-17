import path from "node:path";
import fs from "fs-extra";
import inquirer from "inquirer";
import logger from "../utils/logger";
import {
  getFileNameFromUrl,
  loadRegistry,
  resolveIconDependency,
  resolveRegistryName,
} from "../utils/registry";
import { writeBarrelIndex, writeSkinBarrelIndex } from "../utils/barrel";
import { addSingle, styleInstall } from "./style";
import { detectPackageManager, installDependencies } from "../utils/pm";
import { fetchComponentVersion } from "../utils/changelog";
import { CUSTOM_STYLE_SCHEME } from "../utils/style-preset";
import init from "../commands/init";

export interface AddOptions {
  overwrite?: boolean;
  yes?: boolean;
  all?: boolean;
}

interface LitefyConfig {
  version?: string;
  sourceRoot?: string;
  scheme?: string;
  iconLibrary?: string;
  components: {
    path: string;
    installed: string[];
  };
  utils: {
    path: string;
    installed: string[];
  };
  skins: {
    path: string;
    installed: string[];
  };
  styles: {
    path: string;
    installed: string[];
  };
  templates: {
    path: string;
    installed: string[];
  };
}

export type RegistryEntry = {
  type: "component" | "skin" | "hook" | "util" | "css" | "asset" | "template";
  url: string;
  skin?: string;
  files?: string[];
  docs?: string;
  dependence?: string[];
  dependencies?: string[];
  installAs?: string;
  barrel?: false;
};

export function entryFileUrls(entry: RegistryEntry): string[] {
  return entry.files?.length ? entry.files : [entry.url];
}

export type Registry = Record<string, RegistryEntry>;

async function add(selectNames: string[], options: AddOptions): Promise<void> {
  if (!selectNames.length) {
    logger.error("Nothing to add. Pass component names to install.");
    return;
  }
  if (selectNames[0] === "style") {
    logger.error('"style" is not an add target. Run "litefy style <scheme>" to switch the style scheme in place.');
    return;
  }
  if (selectNames.length) logger.step(`Preparing to add: ${selectNames.join(", ")}`);

  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.info("litefy.json not found, running init automatically...");
    await init({});
  }

  const config = (await fs.readJson(configPath)) as LitefyConfig;
  config.skins =
    config.skins ??
    {
      path: path.posix.join(path.posix.dirname(config.components.path), "skins"),
      installed: [],
    };
  const iconLibrary = config.iconLibrary ?? "lucide";
  config.templates =
    config.templates ??
    {
      path: path.posix.join(path.posix.dirname(config.components.path), "templates"),
      installed: [],
    };
  const registry: Registry = await loadRegistry();

  const targetDirFor = (entry: RegistryEntry) =>
    entry.type === "component"
      ? config.components.path
      : entry.type === "skin"
        ? config.skins.path
        : entry.type === "css"
          ? config.styles.path
          : entry.type === "template"
            ? config.templates.path
            : config.utils.path;

  const installedListFor = (entry: RegistryEntry) =>
    entry.type === "component"
      ? config.components.installed
      : entry.type === "skin"
        ? config.skins.installed
        : entry.type === "css"
          ? config.styles.installed
          : entry.type === "template"
            ? config.templates.installed
            : config.utils.installed;

  const processed = new Set<string>();
  const queue = [...selectNames];
  let changed = false;

  while (queue.length) {
    const raw = queue.shift()!;
    let name = resolveRegistryName(registry, raw);
    if (!name) {
      logger.error(`Not found in registry: ${raw}`);
      continue;
    }
    if (name === "icons") {
      const adapterKey = `icons/${iconLibrary || "lucide"}`;
      if (!registry[adapterKey]) {
        logger.error(
          `Icon library "${iconLibrary}" not found in registry (entry ${adapterKey}). Available: ${
            Object.keys(registry)
              .filter((key) => key.startsWith("icons/") && !key.slice("icons/".length).includes("/"))
              .map((key) => key.slice("icons/".length))
              .join(", ") || "(none)"
          }`,
        );
        continue;
      }
      name = adapterKey;
    }
    if (processed.has(name)) continue;
    processed.add(name);

    const entry = registry[name];
    if (entry.type === "asset") {
      logger.error(`"${name}" is managed by Litefy (syncs with the scheme on init / add / update) and cannot be added.`);
      continue;
    }
    const entryOptions =
      name === "icons" || name.startsWith("icons/")
        ? { ...options, overwrite: true }
        : options;
    const result = await addSingle(name, entry, targetDirFor(entry), cwd, entryOptions);
    if (!result.ok) continue;
    changed ||= result.changed;

    const installedList = installedListFor(entry);
    if (!installedList.includes(name)) installedList.push(name);

    if (entry.skin) {
      const skinEntry: RegistryEntry = { type: "skin", url: entry.skin };
      const skinResult = await addSingle(`${name} skin`, skinEntry, config.skins.path, cwd, options);
      if (skinResult.ok) {
        changed ||= skinResult.changed;
        const skinBase = path.basename(getFileNameFromUrl(entry.skin), path.extname(entry.skin));
        if (!config.skins.installed.includes(skinBase)) config.skins.installed.push(skinBase);
      }
    }

    for (const dep of entry.dependence ?? []) {
      if (processed.has(dep)) continue;
      const depName = resolveIconDependency(dep, iconLibrary, registry);
      if (!registry[depName]) {
        if (depName !== dep) {
          logger.error(
            `Icon library "${iconLibrary}" not found in registry (entry ${depName}). Available: ${Object.keys(registry)
              .filter((key) => key.startsWith("icons/"))
              .map((key) => key.slice("icons/".length))
              .join(", ") || "(none)"}`,
          );
          continue;
        }
        logger.warn(`Dependency "${dep}" of ${name} not found in registry, skip`);
        continue;
      }
      logger.info(`Resolving dependency "${depName}" required by ${name}`);
      queue.push(depName);
    }
  }

  const compIndex = path.resolve(cwd, config.components.path, "index.ts");
  await writeBarrelIndex(compIndex, config.components.installed, registry);

  const utilIndex = path.resolve(cwd, config.utils.path, "index.ts");
  await writeBarrelIndex(utilIndex, config.utils.installed, registry);

  const skinsIndex = path.resolve(cwd, config.skins.path, "index.ts");
  await writeSkinBarrelIndex(skinsIndex, config.skins.installed);

  if (changed) {
    const componentVersion = await fetchComponentVersion(registry);
    if (componentVersion) config.version = componentVersion;
    else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  }
  await fs.writeJson(configPath, config, { spaces: 2 });

  await installNpmDependencies(registry, processed, cwd, options);

  if (config.scheme) {
    try {
      await styleInstall(config.scheme, options);
    } catch (error) {
      const retry =
        config.scheme === CUSTOM_STYLE_SCHEME
          ? "litefy style --preset <code>"
          : `litefy style ${config.scheme}`;
      logger.warn(
        `Style sync failed: ${error instanceof Error ? error.message : String(error)} — run "${retry}" after checking your network.`,
      );
    }
  } else {
    logger.warn(
      'No style scheme is recorded in litefy.json — run "litefy style <scheme>" so components import from the skinned lane.',
    );
  }
  logger.success("Process finished.");
}


async function installNpmDependencies(
  registry: Registry,
  processed: Set<string>,
  cwd: string,
  options: AddOptions,
): Promise<void> {
  const npmDeps = new Set<string>();
  for (const name of processed) {
    for (const dep of registry[name]?.dependencies ?? []) npmDeps.add(dep);
  }
  if (!npmDeps.size) return;

  const pkgJsonPath = path.join(cwd, "package.json");
  if (await fs.pathExists(pkgJsonPath)) {
    const pkgJson = await fs.readJson(pkgJsonPath);
    const have = new Set([
      ...Object.keys(pkgJson.dependencies ?? {}),
      ...Object.keys(pkgJson.devDependencies ?? {}),
    ]);
    for (const dep of npmDeps) {
      if (have.has(dep)) npmDeps.delete(dep);
    }
  }
  if (!npmDeps.size) return;

  const list = [...npmDeps];
  let proceed = true;
  if (!options.yes) {
    const res = await inquirer.prompt<{ ok: boolean }>([
      {
        type: "confirm",
        name: "ok",
        message: `Install npm dependencies: ${list.join(", ")}?`,
        default: true,
      },
    ]);
    proceed = res.ok;
  }

  if (!proceed) {
    logger.info(`Skipped npm dependencies. Install manually with your package manager:`);
    logger.info(`  ${list.join(" ")}`);
    return;
  }

  const pm = await detectPackageManager(cwd);
  logger.step(`Installing npm dependencies with ${pm}: ${list.join(", ")}`);
  try {
    await installDependencies(pm, list);
    logger.success("npm dependencies installed successfully!");
  } catch (error) {
    logger.error(error instanceof Error ? error.message : String(error));
    logger.warn("npm dependency installation failed, please install manually.");
    logger.info(`  ${pm} add ${list.join(" ")}`);
  }
}


export default add;
