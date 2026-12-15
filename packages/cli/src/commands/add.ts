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
  // `style` 不是指令：方案只在 init 交互选定，add 不提供任何安装/切换入口。
  if (selectNames[0] === "style") {
    logger.error('"style" is not a command. The style scheme is picked during "litefy init".');
    return;
  }
  if (selectNames.length) logger.step(`Preparing to add: ${selectNames.join(", ")}`);

  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (!(await fs.pathExists(configPath))) {
    logger.info("litefy.json not found, running init automatically...");
    // Init is stepwise interactive (icon library → scheme): these are project-wide
    // one-time picks, so they must be answered even when add carries -y.
    await init({});
  }

  const config = (await fs.readJson(configPath)) as LitefyConfig;
  // Old configs predate the skins lane: default it next to components (posix form —
  // the paths land in litefy.json and are read back cross-platform).
  config.skins =
    config.skins ??
    {
      path: path.posix.join(path.posix.dirname(config.components.path), "skins"),
      installed: [],
    };
  // Old configs predate the icon-library field: default to the lucide adapter.
  const iconLibrary = config.iconLibrary ?? "lucide";
  // Old configs predate the templates lane: default it next to components
  // (posix form — the paths land in litefy.json and are read back cross-platform).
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
    // Direct `icons` installs resolve through the project-wide pick stored in
    // litefy.json (set during init). lucide is not a special case — it has its own
    // 35-file set, so the remap runs for every library including the default.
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
    // Asset entries (the AI skill, the changelog) are managed by init / update
    // themselves — they never land in the ui lanes or barrels.
    if (entry.type === "asset") {
      logger.error(`"${name}" is managed by Litefy (init / update) and cannot be added.`);
      continue;
    }
    // Icon entries land in ui/icons/ and are overwritable without --overwrite:
    // litefy.json pins this project to one library, so re-syncing that library's
    // files is expected (ui/icons contract). Everything else keeps skip-if-exists.
    const entryOptions =
      name === "icons" || name.startsWith("icons/")
        ? { ...options, overwrite: true }
        : options;
    const result = await addSingle(name, entry, targetDirFor(entry), cwd, entryOptions);
    if (!result.ok) continue;
    changed ||= result.changed;

    const installedList = installedListFor(entry);
    if (!installedList.includes(name)) installedList.push(name);

    // The look ships with the skeleton: drop the skin next to the component's
    // skins dir and record its base for the skins barrel.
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
      // Icon glyphs: `icons` resolves to the bucket of the library pinned in
      // litefy.json at init (ui/icons contract), a per-glyph dep (icon-check …)
      // to that library's prebuilt glyph file. Both land in ui/icons, so
      // skeleton imports stay untouched; a library lacking a glyph ships its own
      // inlined fallback under the same file name.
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

  // 方案已在配置中（init 选定）→ 每次 add 自动整包同步样式
  if (config.scheme) {
    try {
      await styleInstall(config.scheme, options);
    } catch (error) {
      logger.warn(
        `Style sync failed: ${error instanceof Error ? error.message : String(error)} — run "litefy init" again after removing litefy.json to repick.`,
      );
    }
  } else {
    logger.info(
      "Skeletons are headless. The style scheme is picked during litefy init only — remove litefy.json and re-run init to choose one.",
    );
  }
  logger.success("Process finished.");
}

/** npm 依赖：按本次安装的 registry 条目收集 dependencies（外部包），去重后入 package.json。 */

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
