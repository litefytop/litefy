import path from "node:path";
import fs from "fs-extra";
import inquirer from "inquirer";
import logger from "../utils/logger";
import { detectPackageManager, installDependencies, type PackageManager } from "../utils/pm";
import { UI_BARREL_INDEX_SOURCE } from "../utils/barrel";
import { loadRegistry } from "../utils/registry";
import { installSkill } from "../utils/skill";
import { addSingle } from "./style";
import { fetchComponentVersion } from "../utils/changelog";

// Shape of the icon-adapter registry entry consumed here (structurally
// compatible with the full RegistryEntry in add.ts, kept local to avoid an
// import cycle between init and add).
interface AdapterEntry {
  type: "component";
  url: string;
  files?: string[];
  installAs?: string;
  barrel?: false;
  dependence?: string[];
  dependencies?: string[];
}

interface InitOptions {
  yes?: boolean;
  style?: string;
  iconLibrary?: string;
}

interface LitefyConfig {
  version?: string;
  scheme?: string;
  iconLibrary?: string;
  skill?: {
    path: string;
    version: string;
  };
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

const DEFAULT_PARENT = "./src";
const UI_FIXED_SUB = path.join("ui", "litefy");
const BASE_DEPENDENCIES = ["react", "react-dom"];

async function writeLitefyConfig(cwd: string, config: LitefyConfig) {
  const configPath = path.join(cwd, "litefy.json");
  await fs.writeJson(configPath, config, { spaces: 2 });
  return configPath;
}

async function init(options: InitOptions): Promise<void> {
  logger.step("Initializing Litefy configuration...");

  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");

  if (await fs.pathExists(configPath)) {
    logger.warn(`litefy.json already exists at ${configPath}`);
    logger.info("Remove the existing file and try again.");
    return;
  }

  // Flags short-circuit the matching prompt: the project-wide picks (icon
  // library, scheme) happen at init only — interactively or via flags. Both
  // flags are validated up front so a typo never half-creates a project.
  const registry = await loadRegistry();

  let flagIconLibrary = options.iconLibrary;
  const libsInRegistry = [
    ...new Set(
      Object.keys(registry)
        .filter((key) => key.startsWith("icons/"))
        .map((key) => key.slice("icons/".length).split("/")[0]),
    ),
  ];
  if (flagIconLibrary !== undefined && !libsInRegistry.includes(flagIconLibrary)) {
    logger.error(
      `Icon library "${flagIconLibrary}" not found in registry. Available: ${libsInRegistry.join(", ")}`,
    );
    return;
  }

  let flagScheme: string | undefined; // "" = explicitly headless via --style none
  if (options.style !== undefined) {
    if (options.style === "none") {
      flagScheme = "";
    } else if (options.style === "") {
      logger.error('Style scheme must be a scheme name, "none" for headless, or omitted to prompt.');
      return;
    } else if (!registry[`style/${options.style}/preset`] && !registry[`style/${options.style}/base`]) {
      logger.error(
        `Style scheme "${options.style}" not found in registry. Available: ${
          Object.keys(registry)
            .filter((key) => key.startsWith("style/") && key.endsWith("/preset"))
            .map((key) => key.slice("style/".length, -"/preset".length))
            .join(", ") || "(none)"
        } — or pass "none" for headless.`,
      );
      return;
    } else {
      flagScheme = options.style;
    }
  }

  let parentPath: string;
  let scheme: string | undefined;
  let iconLibrary: string;

  if (options.yes) {
    parentPath = DEFAULT_PARENT;
    iconLibrary = flagIconLibrary ?? "lucide";
    scheme = flagScheme || undefined;
  } else {
    // Stepwise prompts: icon library first, then parent dir, then the style
    // scheme (headless allowed). A provided flag skips its own question.
    const questions: Record<string, unknown>[] = [];
    if (flagIconLibrary === undefined) {
      questions.push({
        type: "list",
        name: "iconLibrary",
        message: "Icon library (35 prebuilt glyph files land in ui/icons):",
        choices: [
          { name: "lucide (default, zero npm dependencies)", value: "lucide" },
          { name: "tabler", value: "tabler" },
          { name: "phosphor", value: "phosphor" },
        ],
        default: "lucide",
      });
    }
    questions.push({
      type: "input",
      name: "parentPath",
      message: "Litefy parent directory (ui/litefy will be created inside):",
      default: DEFAULT_PARENT,
    });
    if (flagScheme === undefined) {
      questions.push({
        type: "list",
        name: "scheme",
        message: "Style scheme (project-wide, picked once here — add cannot change it):",
        choices: [
          { name: "minimal", value: "minimal" },
          { name: "neo-brutalist", value: "neo-brutalist" },
          { name: "neon-gradient", value: "neon-gradient" },
          { name: "flat-minimal", value: "flat-minimal" },
          { name: "None (headless — skeletons only)", value: "" },
        ],
        default: "minimal",
      });
    }
    const answers = await inquirer.prompt<{
      iconLibrary?: string;
      parentPath: string;
      scheme?: string;
    }>(questions);
    iconLibrary = flagIconLibrary ?? answers.iconLibrary ?? "lucide";
    parentPath = answers.parentPath;
    scheme = flagScheme ?? answers.scheme ?? undefined;
    scheme = scheme || undefined;
  }

  const uiRoot = path.join(parentPath, UI_FIXED_SUB);
  const componentsPath = path.join(uiRoot, "components");
  const utilsPath = path.join(uiRoot, "utils");
  const skinsPath = path.join(uiRoot, "skins");
  const stylesPath = path.join(uiRoot, "styles");
  const templatesPath = path.join(uiRoot, "templates");

  // Root version = component version (CHANGELOG top section, distribution/cli.md).
  // A failed fetch leaves the field unset — the next `litefy update` backfills it.
  const componentVersion = await fetchComponentVersion(registry);
  if (!componentVersion) {
    logger.warn("Could not read the component version from the changelog — litefy.json starts without a version.");
  }

  const config: LitefyConfig = {
    version: componentVersion ?? undefined,
    scheme,
    iconLibrary,
    components: {
      path: componentsPath,
      installed: [],
    },
    utils: {
      path: utilsPath,
      installed: [],
    },
    skins: {
      path: skinsPath,
      installed: [],
    },
    styles: {
      path: stylesPath,
      installed: [],
    },
    templates: {
      path: templatesPath,
      installed: [],
    },
  };

  await fs.ensureDir(utilsPath);

  await writeLitefyConfig(cwd, config);
  logger.success(`Generated ${configPath}`);
  logger.info(
    `Icon library: ${iconLibrary} — its 35 prebuilt glyph files install into ui/icons below.`,
  );
  if (scheme) logger.info(`Scheme set to ${scheme} — every add syncs its index.css automatically.`);

  const baseDir = path.dirname(path.resolve(cwd, componentsPath));
  const barrelIndexTs = path.resolve(baseDir, "index.ts");

  if (!(await fs.pathExists(barrelIndexTs))) {
    await fs.ensureDir(path.dirname(barrelIndexTs));
    await fs.writeFile(barrelIndexTs, UI_BARREL_INDEX_SOURCE, "utf-8");
    logger.info(`Created ${path.relative(cwd, barrelIndexTs)}`);
  } else {
    logger.info(`${path.relative(cwd, barrelIndexTs)} already exists, skipped`);
  }

  const compIndex = path.resolve(cwd, componentsPath, "index.ts");
  await fs.ensureFile(compIndex);
  const utilIndex = path.resolve(cwd, utilsPath, "index.ts");
  await fs.ensureFile(utilIndex);
  const skinIndex = path.resolve(cwd, skinsPath, "index.ts");
  await fs.ensureFile(skinIndex);
  logger.info("Created components/index.ts, utils/index.ts & skins/index.ts barrel skeletons");

  // The chosen library always installs here — lucide included: it is one of the
  // three equal prebuilt sets, not a special case. There is no bucket: each of
  // the 35 glyphs is its own file (ui/icons/icon-*.tsx), and later component
  // adds pull just the glyphs their skeleton imports.
  const pmDependencies = new Set<string>(BASE_DEPENDENCIES);
  {
    const glyphKeys = Object.keys(registry)
      .filter((key) => key.startsWith(`icons/${iconLibrary}/`))
      // CLI ships to consumer machines (Node 18 has no Array#toSorted).
      // oxlint-disable-next-line unicorn/no-array-sort
      .sort();
    if (!glyphKeys.length) {
      logger.warn(`Icon library "${iconLibrary}" has no glyph files in registry, skipped.`);
    }
    for (const key of glyphKeys) {
      const entry = registry[key] as AdapterEntry | undefined;
      if (!entry) continue;
      const result = await addSingle(key, entry, componentsPath, cwd, { overwrite: true });
      if (result.ok && !config.components.installed.includes(key)) {
        config.components.installed.push(key);
        await writeLitefyConfig(cwd, config);
      }
      for (const dep of entry.dependencies ?? []) pmDependencies.add(dep);
    }
  }

  // The AI-facing skill installs by default at init: AI tools auto-discover
  // .agents/skills/ and its description stays in their context
  // (distribution/cli.md).
  if (await installSkill(registry, cwd, config)) {
    await writeLitefyConfig(cwd, config);
  }

  let pm = await detectPackageManager(cwd);
  if (!options.yes) {
    const res = await inquirer.prompt<{ selectedPm: PackageManager }>([
      {
        type: "list",
        name: "selectedPm",
        message: `Detected package manager: ${pm}. Confirm which one to use:`,
        choices: ["npm", "pnpm", "yarn", "bun"] as PackageManager[],
        default: pm,
      },
    ]);
    pm = res.selectedPm;
  }

  logger.info(`Using package manager: ${pm}`);

  const pmList = [...pmDependencies];
  logger.step(`Installing ${pmList.join(", ")} with ${pm}...`);
  try {
    await installDependencies(pm, pmList);
    logger.success("Dependencies installed successfully!");
  } catch (error) {
    logger.error(error instanceof Error ? error.message : String(error));
    logger.warn("Dependency installation failed, please install manually.");
    logger.info(`  ${pm} add ${pmList.join(" ")}`);
  }

  // A scheme picked here travels in litefy.json: every later add syncs its index.css.
  if (scheme) {
    logger.step(`Installing the ${scheme} stylesheet...`);
    try {
      const { styleInstall } = await import("./style");
      await styleInstall(scheme, options);
    } catch (error) {
      logger.warn(
        `Style install failed: ${error instanceof Error ? error.message : String(error)} — run "litefy init" again after removing litefy.json to repick.`,
      );
    }
  } else {
    logger.info(
      "Headless for now. A scheme is picked during litefy init only — remove litefy.json and re-run init to choose one.",
    );
  }

  await fs.ensureDir(stylesPath);
  logger.success(
    `Initialized ${stylesPath} — the picked scheme's index.css entry lives there.`,
  );

  const cssImportPath = "@/ui/litefy/styles/index.css";

  console.log(`
┌──────────────────────────────────────────────────────────────────────────────┐
│ Directory layout:                                                             │
│   components: ${componentsPath.padEnd(36)}                                    │
│   utils:      ${utilsPath.padEnd(36)}                                         │
│   styles:     ${stylesPath.padEnd(36)}                                        │
└──────────────────────────────────────────────────────────────────────────────┘


⚠️  Next step: wire styles/index.css into your Tailwind CSS entry, otherwise styles will not take effect.

  In your Tailwind CSS entry file, import Tailwind first, then the scheme:
    @import "tailwindcss";
    @import "${cssImportPath}";
`);
}

export default init;
