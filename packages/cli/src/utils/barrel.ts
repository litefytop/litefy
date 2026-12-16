import fs from "fs-extra";
import path from "node:path";
import { getFileNameFromUrl } from "./registry";
import type { Registry } from "../commands/add";

export const UI_BARREL_INDEX_SOURCE = `export * from "./components";
export * from "./utils";
`;

const ICON_GLYPH = /^icon-(?!base$)[a-z0-9-]+$/u;

export async function writeBarrelIndex(indexPath: string, installed: string[], registry: Registry) {
  const lines: string[] = [];

  for (const name of installed) {
    const entry = registry[name];
    if (!entry) continue;
    if (entry.barrel === false) continue;
    if (ICON_GLYPH.test(name)) continue;
    const fileName = entry.installAs ?? getFileNameFromUrl(entry.url);
    const base = path.basename(fileName, path.extname(fileName));
    lines.push(`export * from "./${base}";`);
  }

  await fs.ensureDir(path.dirname(indexPath));
  await fs.writeFile(indexPath, lines.join("\n") + "\n", "utf-8");
}

export async function writeSkinBarrelIndex(indexPath: string, bases: string[]) {
  const lines = bases.map((base) => `export * from "./${base}";`);
  await fs.ensureDir(path.dirname(indexPath));
  await fs.writeFile(indexPath, lines.join("\n") + "\n", "utf-8");
}
