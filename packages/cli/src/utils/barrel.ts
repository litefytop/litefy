import fs from "fs-extra";
import path from "node:path";
import { getFileNameFromUrl } from "./registry";
import type { Registry } from "../commands/add";

/* Consumer-side ui/index.ts. Components and utils only: the icon folder is a
   deep-import surface (one glyph per file, ui/icons/icon-<kebab>), and nothing in
   the icon folder is distributed as a barrel-visible module. Re-exporting the
   glyphs — or a factory file consumers do not receive — would be a dangling
   import at best and the whole 35-glyph set in the bundle at worst. */
export const UI_BARREL_INDEX_SOURCE = `export * from "./components";
export * from "./utils";
`;

const ICON_GLYPH = /^icon-(?!base$)[a-z0-9-]+$/u;

export async function writeBarrelIndex(indexPath: string, installed: string[], registry: Registry) {
  const lines: string[] = [];

  for (const name of installed) {
    const entry = registry[name];
    if (!entry) continue;
    // Icon adapters (barrel: false) stay out — glyph exports collide with real
    // component names (Calendar), and components import "./icons" directly.
    if (entry.barrel === false) continue;
    // Glyph files never enter the barrel either: registry marks them, this is the
    // belt-and-braces guard for a stale or hand-edited registry.
    if (ICON_GLYPH.test(name)) continue;
    const fileName = entry.installAs ?? getFileNameFromUrl(entry.url);
    const base = path.basename(fileName, path.extname(fileName));
    lines.push(`export * from "./${base}";`);
  }

  // A skin-only install (callout) never creates the components dir — the barrel
  // writer creates its own home before writing.
  await fs.ensureDir(path.dirname(indexPath));
  await fs.writeFile(indexPath, lines.join("\n") + "\n", "utf-8");
}

/* Skins have their own barrel (consumed as @/ui/skins): composed names like Button
   exist in both the skeleton and the skin layer, so a root re-export would shadow
   one side — the two barrels stay apart by design. */
export async function writeSkinBarrelIndex(indexPath: string, bases: string[]) {
  const lines = bases.map((base) => `export * from "./${base}";`);
  await fs.ensureDir(path.dirname(indexPath));
  await fs.writeFile(indexPath, lines.join("\n") + "\n", "utf-8");
}
