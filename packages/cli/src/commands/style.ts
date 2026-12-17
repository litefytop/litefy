import path from "node:path";
import axios from "axios";
import fs from "fs-extra";
import logger from "../utils/logger";
import { getFileNameFromUrl, loadRegistry, resolveContentUrl } from "../utils/registry";
import {
  entryFileUrls,
  type AddOptions,
  type Registry,
  type RegistryEntry,
} from "./add";

export { entryFileUrls, type Registry, type RegistryEntry };
import { fetchComponentVersion } from "../utils/changelog";
import {
  applyStyleOverrides,
  CUSTOM_STYLE_SCHEME,
  decodeStylePreset,
  encodeStylePreset,
  FACTORY_PRESET_SNAPSHOT,
  presetDesign,
  presetOverrideCss,
  type StyleOverrides,
  type StylePresetSnapshot,
} from "../utils/style-preset";

interface LitefyConfig {
  version?: string;
  scheme?: string;
  stylePreset?: string;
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
}

export interface StyleCommandOptions extends StyleOverrides {
  preset?: string;
}

const STYLE_OVERRIDE_KEYS = [
  "primary",
  "muted",
  "accent",
  "background",
  "chart",
  "shadowColor",
  "darkPrimary",
  "darkMuted",
  "darkAccent",
  "darkBackground",
  "darkChart",
  "darkShadowColor",
  "radius",
  "shadow",
] as const satisfies readonly (keyof StyleOverrides)[];

function hasStyleOverrides(options: StyleCommandOptions): boolean {
  return STYLE_OVERRIDE_KEYS.some((key) => options[key] !== undefined);
}

export interface InstallResult {
  ok: boolean;
  changed: boolean;
}

const TEMPLATE_IMPORT_ALIASES: [from: string, to: string][] = [
  ['from "@/ui/icons/', 'from "../icons/'],
  ['from "@/ui/skins"', 'from "../skins"'],
  ['from "@/ui/utils"', 'from "../utils"'],
  ['from "@/ui"', 'from ".."'],
];

function resolveTemplateSource(source: string): string {
  return TEMPLATE_IMPORT_ALIASES.reduce((acc, [from, to]) => acc.replaceAll(from, to), source);
}

export async function addSingle(
  itemName: string,
  entry: RegistryEntry,
  relTargetDir: string,
  cwd: string,
  options: AddOptions,
): Promise<InstallResult> {
  const targetDir = path.resolve(cwd, relTargetDir);
  await fs.ensureDir(targetDir);

  let ok = true;
  let changed = false;
  for (const url of entryFileUrls(entry)) {
    const fileName = entry.installAs ?? getFileNameFromUrl(url);
    const outFile = path.join(targetDir, fileName);
    await fs.ensureDir(path.dirname(outFile));
    const exists = await fs.pathExists(outFile);

    if (exists && !options.overwrite) {
      logger.warn(`${path.relative(cwd, outFile)} exists, skip. Use --overwrite to replace.`);
      continue;
    }

    logger.step(`Download ${itemName} → ${path.relative(cwd, outFile)}`);
    try {
      const res = await axios.get<string>(resolveContentUrl(url), { timeout: 10000 });
      if (typeof res.data === "string" && /^\s*<!doctype html\s*>|^\s*<html[\s>]/iu.test(res.data)) {
        throw new Error("received the site's HTML fallback instead of source");
      }
      const source = entry.type === "template" ? resolveTemplateSource(res.data) : res.data;
      await fs.writeFile(outFile, source, "utf-8");
      changed = true;
      logger.success(`Saved ${path.relative(cwd, outFile)}`);
    } catch {
      logger.error(
        `Download failed ${itemName}: ${url} unreachable — check your network or the site deployment status.`,
      );
      ok = false;
    }
  }

  return { ok, changed };
}

export async function entryFilesExist(
  entry: RegistryEntry,
  relTargetDir: string,
  cwd: string,
): Promise<boolean> {
  for (const url of entryFileUrls(entry)) {
    const fileName = entry.installAs ?? getFileNameFromUrl(url);
    if (!(await fs.pathExists(path.resolve(cwd, relTargetDir, fileName)))) return false;
  }
  return true;
}

async function removeLegacyBaseCss(config: LitefyConfig, cwd: string): Promise<void> {
  const legacyBaseCss = path.resolve(cwd, config.styles.path, "base.css");
  if (await fs.pathExists(legacyBaseCss)) {
    const content = await fs.readFile(legacyBaseCss, "utf8").catch(() => "");
    if (content.includes("Shared scheme substrate")) {
      await fs.remove(legacyBaseCss);
      logger.info(
        `Removed the legacy ${config.styles.path}/base.css — the scheme stylesheet is now one self-contained index.css.`,
      );
    }
  }
}

async function installCustomPreset(
  config: LitefyConfig,
  configPath: string,
  cwd: string,
  code: string,
  registry: Registry,
): Promise<boolean> {
  let snapshot: StylePresetSnapshot;
  try {
    snapshot = decodeStylePreset(code);
  } catch (error) {
    logger.error(error instanceof Error ? error.message : String(error));
    return false;
  }
  const minimalKey = registry["style/minimal/preset"] ? "style/minimal/preset" : "style/minimal/base";
  const minimalEntry = registry[minimalKey];
  if (!minimalEntry) {
    logger.error('Style scheme "minimal" is missing from the registry — cannot build the custom preset stylesheet.');
    return false;
  }
  logger.step("Installing custom style preset: minimal stylesheet + derived overrides");
  let minimalCss: string;
  try {
    const res = await axios.get<string>(resolveContentUrl(minimalEntry.url), { timeout: 10000 });
    if (typeof res.data !== "string" || /^\s*<!doctype html\s*>|^\s*<html[\s>]/iu.test(res.data)) {
      throw new Error("received the site's HTML fallback instead of source");
    }
    minimalCss = res.data.trimEnd();
  } catch {
    logger.error(
      `Download failed ${minimalKey}: ${minimalEntry.url} unreachable — check your network or the site deployment status.`,
    );
    return false;
  }
  const stylesDir = path.resolve(cwd, config.styles.path);
  await fs.ensureDir(stylesDir);
  const indexCssPath = path.join(stylesDir, "index.css");
  await fs.writeFile(indexCssPath, `${minimalCss}\n\n${presetOverrideCss(snapshot)}`, "utf-8");
  logger.success(`Saved ${path.relative(cwd, indexCssPath)}`);
  let minimalDesign = "";
  const designEntry = registry["style/minimal/design"];
  if (designEntry) {
    try {
      const res = await axios.get<string>(resolveContentUrl(designEntry.url), { timeout: 10000 });
      if (typeof res.data === "string" && !/^\s*<!doctype html\s*>|^\s*<html[\s>]/iu.test(res.data)) {
        minimalDesign = res.data;
      }
    } catch {
      logger.warn("Minimal design language unreachable — design.md will contain the token reference only.");
    }
  }
  const designPath = path.join(stylesDir, "design.md");
  await fs.writeFile(designPath, presetDesign(snapshot, minimalDesign), "utf-8");
  logger.success(`Saved ${path.relative(cwd, designPath)}`);
  config.scheme = CUSTOM_STYLE_SCHEME;
  config.stylePreset = code;
  config.styles.installed = [`style/${CUSTOM_STYLE_SCHEME}/preset`, `style/${CUSTOM_STYLE_SCHEME}/design`];
  await removeLegacyBaseCss(config, cwd);
  const componentVersion = await fetchComponentVersion(registry);
  if (componentVersion) config.version = componentVersion;
  else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  await fs.writeJson(configPath, config, { spaces: 2 });
  logger.success(`Custom style preset installed into ${config.styles.path} (index.css + design.md).`);
  logger.info(
    'Scheme saved as "custom" with the preset code in litefy.json — add / update / repair regenerate the stylesheet from that code.',
  );
  logger.info(`Import it into your Tailwind CSS entry after @import "tailwindcss" (Tailwind first).`);
  return true;
}

export async function styleInstall(scheme: string, options: AddOptions): Promise<boolean> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
    return false;
  }
  const config = (await fs.readJson(configPath)) as LitefyConfig;
  const registry: Registry = await loadRegistry();
  if (scheme === CUSTOM_STYLE_SCHEME) {
    if (!config.stylePreset) {
      logger.error('No saved custom style preset — import one with "litefy style --preset <code>".');
      return false;
    }
    return installCustomPreset(config, configPath, cwd, config.stylePreset, registry);
  }
  config.scheme = scheme;

  const prefix = `style/${scheme}/`;
  const baseKey = `${prefix}base`;
  const presetKey = `${prefix}preset`;
  if (!registry[baseKey]) {
    const available = registrySchemeNames(registry);
    logger.error(`Style scheme not found in registry: ${scheme}. Available: ${available.join(", ")}`);
    return false;
  }

  const entry = registry[presetKey] ?? registry[baseKey];
  const fileNames = entryFileUrls(entry).map((url) => getFileNameFromUrl(url));
  logger.step(`Installing scheme "${scheme}": complete stylesheet (${fileNames.length} file(s))`);

  const result = await addSingle(presetKey, entry, config.styles.path, cwd, { ...options, overwrite: true });
  if (!result.ok) return false;

  const designKey = `${prefix}design`;
  const designEntry = registry[designKey];
  let changed = result.changed;
  const installed = [presetKey];
  if (designEntry) {
    const designResult = await addSingle(designKey, designEntry, config.styles.path, cwd, {
      ...options,
      overwrite: true,
    });
    if (!designResult.ok) return false;
    changed ||= designResult.changed;
    installed.push(designKey);
  } else {
    logger.warn(`[style] ${designKey} missing from registry, skipping design.md`);
  }

  config.styles.installed = installed;
  delete config.stylePreset;

  await removeLegacyBaseCss(config, cwd);
  if (changed) {
    const componentVersion = await fetchComponentVersion(registry);
    if (componentVersion) config.version = componentVersion;
    else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  }

  await fs.writeJson(configPath, config, { spaces: 2 });
  logger.success(`Scheme "${scheme}" styles installed into ${config.styles.path} (index.css + design.md).`);
  logger.info(`Import it into your Tailwind CSS entry after @import "tailwindcss" (Tailwind first).`);
  return true;
}

export async function styleInstallCustom(code: string): Promise<boolean> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
    return false;
  }
  const config = (await fs.readJson(configPath)) as LitefyConfig;
  const registry: Registry = await loadRegistry();
  return installCustomPreset(config, configPath, cwd, code.trim(), registry);
}

export function registrySchemeNames(registry: Registry): string[] {
  return Object.keys(registry)
    .filter((key) => key.startsWith("style/") && key.endsWith("/base"))
    .map((key) => key.slice("style/".length, -"/base".length));
}

export async function styleCommand(scheme?: string, options: StyleCommandOptions = {}): Promise<void> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
    return;
  }
  if (options.preset !== undefined || hasStyleOverrides(options)) {
    if (scheme) {
      logger.error("Pass either a style scheme name or custom style options (--preset / --primary / --radius / ...), not both.");
      return;
    }
    const config = (await fs.readJson(configPath)) as LitefyConfig;
    let next: StylePresetSnapshot;
    try {
      let base: StylePresetSnapshot;
      if (options.preset !== undefined) {
        base = decodeStylePreset(options.preset);
        logger.info("Base snapshot: imported preset code");
      } else if (config.scheme === CUSTOM_STYLE_SCHEME && config.stylePreset) {
        base = decodeStylePreset(config.stylePreset);
        logger.info("Base snapshot: current custom preset stored in litefy.json");
      } else {
        base = FACTORY_PRESET_SNAPSHOT;
        logger.info("Base snapshot: minimal factory defaults");
      }
      next = applyStyleOverrides(base, options);
    } catch (error) {
      logger.error(error instanceof Error ? error.message : String(error));
      return;
    }
    const ok = await styleInstallCustom(encodeStylePreset(next));
    if (ok) {
      logger.info(
        "Only styles/index.css and styles/design.md changed — components, skins, barrels and npm dependencies stay untouched; the Tailwind entry import path is unchanged.",
      );
    }
    return;
  }
  if (scheme) {
    const ok = await styleInstall(scheme, { overwrite: true });
    if (ok) {
      logger.info(
        "Only styles/index.css and styles/design.md changed — components, skins, barrels and npm dependencies stay untouched; the Tailwind entry import path is unchanged.",
      );
    }
    return;
  }
  const config = (await fs.readJson(configPath)) as LitefyConfig;
  const registry: Registry = await loadRegistry();
  const schemes = registrySchemeNames(registry);
  const current =
    config.scheme === CUSTOM_STYLE_SCHEME
      ? "custom (preset code stored in litefy.json stylePreset)"
      : config.scheme || "(none set — run litefy style <scheme>)";
  logger.info(`Current style scheme: ${current}`);
  logger.info(`Available style schemes: ${schemes.join(", ")}`);
  logger.info(
    'Run "litefy style <scheme>" to switch schemes, or "litefy style --preset <code>" / "--primary <color> --radius <value> --shadow <series>" for a custom style.',
  );
}
