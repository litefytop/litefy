import axios from "axios";
import fs from "fs-extra";
import logger from "./logger";
import type { Registry } from "../commands/add";

/* Single distribution channel (distribution/cli.md): the registry and entry
   content come from the Litefy site only. When the site is unreachable the
   command fails loudly — there is no local snapshot to degrade to, so stale
   content can never be installed silently. LITEFY_REGISTRY points at a local
   registry file for intranet/development use. */
const REGISTRY_URL = "https://litefy.top/r/registry.json";

export async function loadRegistry(): Promise<Registry> {
  const override = process.env.LITEFY_REGISTRY;
  if (override) return fs.readJson(override) as Promise<Registry>;
  let data: unknown;
  try {
    const res = await axios.get<unknown>(REGISTRY_URL, { timeout: 10000 });
    data = res.data;
  } catch {
    throw new Error(
      `Registry unreachable at ${REGISTRY_URL} — check your network or the site deployment status.`,
    );
  }
  // A 200 with non-JSON body (the site's HTML fallback page) must not masquerade
  // as a registry — that was exactly the misleading failure mode of the old CDN.
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(
      `Registry at ${REGISTRY_URL} returned unexpected content (expected a JSON object) — check the site deployment of /r/.`,
    );
  }
  logger.info(`Registry loaded from litefy.top (${Object.keys(data).length} entries)`);
  return data as Registry;
}

/* 内容通道的开发/内网重写：LITEFY_REGISTRY 只换注册表索引，条目里的文件 URL
   仍指向线上。LITEFY_CONTENT_BASE 把 https://litefy.top/r/ 前缀改写到指定源
   （如本地站点 dev 的 http://localhost:5173/r），让未发布的改动可被端到端试装。 */
const CONTENT_PREFIX = "https://litefy.top/r/";

export function resolveContentUrl(url: string): string {
  const base = process.env.LITEFY_CONTENT_BASE;
  if (!base || !url.startsWith(CONTENT_PREFIX)) return url;
  return `${base.replace(/\/+$/u, "")}/${url.slice(CONTENT_PREFIX.length)}`;
}

export function getFileNameFromUrl(url: string): string {
  return url.split("/").pop()!;
}

export function resolveRegistryName(registry: Registry, name: string): string | null {
  if (registry[name]) return name;
  const lower = name.toLowerCase();
  return registry[lower] ? lower : null;
}

/* 图标依赖换库（ui/icons 契约）：registry 的骨架依赖一律按契约名书写
   （icon-check），安装时改解析到所选库的那个字形条目
   （icons/<lib>/icon-<kebab>）。一个字形一个文件，没有桶可依赖。三库地位
   完全对等，lucide 也是一套 35 个成品文件，不是特例；库缺某个字形时该库条目
   本身已是内联回退，解析不到才退回契约条目，绝不让缺失字形变成安装失败。 */
export function resolveIconDependency(
  dep: string,
  iconLibrary: string,
  registry: Registry,
): string {
  const lib = iconLibrary || "lucide";
  if (dep.startsWith("icon-") && dep !== "icon-base") {
    const key = `icons/${lib}/${dep}`;
    if (registry[key]) return key;
    const fallback = `icons/lucide/${dep}`;
    return registry[fallback] ? fallback : dep;
  }
  return dep;
}
