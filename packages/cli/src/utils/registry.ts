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

export function getFileNameFromUrl(url: string): string {
  return url.split("/").pop()!;
}

export function resolveRegistryName(registry: Registry, name: string): string | null {
  if (registry[name]) return name;
  const lower = name.toLowerCase();
  return registry[lower] ? lower : null;
}
