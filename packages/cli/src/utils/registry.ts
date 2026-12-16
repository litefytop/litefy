import axios from "axios";
import fs from "fs-extra";
import logger from "./logger";
import type { Registry } from "../commands/add";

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
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(
      `Registry at ${REGISTRY_URL} returned unexpected content (expected a JSON object) — check the site deployment of /r/.`,
    );
  }
  logger.info(`Registry loaded from litefy.top (${Object.keys(data).length} entries)`);
  return data as Registry;
}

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
