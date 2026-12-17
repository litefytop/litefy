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

interface LitefyConfig {
  version?: string;
  scheme?: string;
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

export async function styleInstall(scheme: string, options: AddOptions): Promise<boolean> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
    return false;
  }
  const config = (await fs.readJson(configPath)) as LitefyConfig;
  config.scheme = scheme;
  const registry: Registry = await loadRegistry();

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

export function registrySchemeNames(registry: Registry): string[] {
  return Object.keys(registry)
    .filter((key) => key.startsWith("style/") && key.endsWith("/base"))
    .map((key) => key.slice("style/".length, -"/base".length));
}

export async function styleCommand(scheme?: string): Promise<void> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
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
  logger.info(`Current style scheme: ${config.scheme || "(none — headless)"}`);
  logger.info(`Available style schemes: ${schemes.join(", ")}`);
  logger.info('Run "litefy style <scheme>" to switch in place.');
}
