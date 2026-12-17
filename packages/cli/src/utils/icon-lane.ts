import logger from "./logger";
import { addSingle, entryFilesExist, type Registry, type RegistryEntry } from "../commands/style";
import type { LitefyConfig } from "./config";

export interface IconLaneResult {
  ok: boolean;
  changed: boolean;
}

export async function ensureIconLane(
  registry: Registry,
  config: LitefyConfig,
  cwd: string,
  overwrite: boolean,
): Promise<IconLaneResult> {
  const iconLibrary = config.iconLibrary ?? "lucide";
  const prefix = `icons/${iconLibrary}/`;
  const keys = Object.keys(registry).filter((key) => key.startsWith(prefix));
  if (!keys.length) {
    logger.warn(`Icon library "${iconLibrary}" has no glyph entries in registry (${prefix}*), skipped.`);
    return { ok: true, changed: false };
  }

  let ok = true;
  let changed = false;
  for (const key of keys) {
    const entry = registry[key] as RegistryEntry | undefined;
    if (!entry) continue;
    const exists = await entryFilesExist(entry, config.components.path, cwd);
    if (overwrite || !exists) {
      const result = await addSingle(key, entry, config.components.path, cwd, { overwrite: true });
      ok &&= result.ok;
      changed ||= result.changed;
      if (!result.ok) continue;
    }
    if (!config.components.installed.includes(key)) {
      config.components.installed.push(key);
    }
  }
  return { ok, changed };
}