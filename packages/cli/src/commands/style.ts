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

/* Template demos are written in the site, where `@/ui` is the ui root and the
   glyphs live in `app/ui/icons`. The consumer's tree puts every lane side by
   side under ui/litefy, so each alias becomes a sibling import. Ordered longest
   first: `@/ui` must not swallow `@/ui/skins`. */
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
    // `installAs` may carry a subdirectory (skill references live under
    // `references/`), so the file's own parent has to exist before writing.
    await fs.ensureDir(path.dirname(outFile));
    const exists = await fs.pathExists(outFile);

    if (exists && !options.overwrite) {
      logger.warn(`${path.relative(cwd, outFile)} exists, skip. Use --overwrite to replace.`);
      continue;
    }

    logger.step(`Download ${itemName} → ${path.relative(cwd, outFile)}`);
    try {
      const res = await axios.get<string>(resolveContentUrl(url), { timeout: 10000 });
      // The site's SPA fallback answers 200 with its index.html for paths that
      // are not deployed yet. That is "unreachable" under the single-channel
      // rule (never install stale or wrong content): fail loudly instead of
      // writing HTML into the project.
      if (typeof res.data === "string" && /^\s*<!doctype html\s*>|^\s*<html[\s>]/iu.test(res.data)) {
        throw new Error("received the site's HTML fallback instead of source");
      }
      /* Templates land in their own lane, a sibling of components/ — while the
         demo source is written against the site's aliases. Rewrite each alias
         to the sibling directory the consumer really has under ui/litefy:
         {components,skins,utils,icons} and the lane's own barrel. Longest
         specifier first, so `@/ui` cannot swallow `@/ui/skins`. */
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

export async function styleInstall(scheme: string, options: AddOptions): Promise<void> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  // styleInstall 只由 init（配置刚写入）与 add（配置已确保）调用；走到这里仍无配置
  // 属异常路径，直接报错——方案不再经自动 init 兜底。
  if (!(await fs.pathExists(configPath))) {
    logger.error('litefy.json not found — run "litefy init" first.');
    return;
  }
  const config = (await fs.readJson(configPath)) as LitefyConfig;
  config.scheme = scheme;
  const registry: Registry = await loadRegistry();

  const prefix = `style/${scheme}/`;
  const baseKey = `${prefix}base`;
  const presetKey = `${prefix}preset`;
  if (!registry[baseKey]) {
    logger.error(`Style scheme not found in registry: ${scheme}`);
    return;
  }

  // 样式整包安装：方案是自洽单位，因此 preset 就是唯一的安装单位——分发面
  // 的 index.css 已含共享语法层（站点镜像时由 base.css 合成，见 sync-sources）。
  // `options.all` 仍被接受但已无差别，整包即默认行为。
  const entry = registry[presetKey] ?? registry[baseKey];
  const fileNames = entryFileUrls(entry).map((url) => getFileNameFromUrl(url));
  logger.step(`Installing scheme "${scheme}": complete stylesheet (${fileNames.length} file(s))`);

  // 方案排他：index.css 永远等于当前方案的最新内容，切换与自动同步都强制覆盖。
  const result = await addSingle(presetKey, entry, config.styles.path, cwd, { ...options, overwrite: true });
  if (!result.ok) return;

  // 唯一出口：最后 add 的方案就是 styles/index.css 的全部来源——替换之前所有方案记录，杜绝混用。
  config.styles.installed = [presetKey];

  // 旧分发是两文件（base.css + index.css）：清掉上次安装留下的 base.css，避免
  // 消费方误 import 一份过期语法层。只删 Litefy 自己写的（按正本头部注释识别），
  // 消费方同名的手写文件不动。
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
  if (result.changed) {
    const componentVersion = await fetchComponentVersion(registry);
    if (componentVersion) config.version = componentVersion;
    else logger.warn("Could not read the component version from the changelog — litefy.json keeps its previous version.");
  }

  // 方案是纯主题层，不是入口：用户须在自己的 Tailwind 入口先 @import "tailwindcss" 再
  // @import 这份 index.css（tailwind 在前），扫描归用户入口，CLI 不改写任何路径。
  await fs.writeJson(configPath, config, { spaces: 2 });
  logger.success(`Scheme "${scheme}" styles installed into ${config.styles.path}.`);
  logger.info(`Import it into your Tailwind CSS entry after @import "tailwindcss" (Tailwind first).`);
}
