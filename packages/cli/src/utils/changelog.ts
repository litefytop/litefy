import axios from "axios";
import { resolveContentUrl } from "./registry";
import type { Registry } from "../commands/style";

/* The component version track: the top `## x.y.z` section of the distributed
   CHANGELOG (ai/changelog asset). The npm package version is a separate track
   and never lands in litefy.json (distribution/cli.md). */

export function parseChangelog(markdown: string): Array<{ version: string; body: string }> {
  const sections: Array<{ version: string; body: string }> = [];
  const lines = markdown.split(/\r?\n/u);
  let current: { version: string; body: string[] } | null = null;
  for (const line of lines) {
    const match = /^## (\d+\.\d+\.\d+)\s*$/u.exec(line);
    if (match) {
      if (current) sections.push({ version: current.version, body: current.body.join("\n").trim() });
      current = { version: match[1]!, body: [] };
    } else if (current) {
      current.body.push(line);
    }
  }
  if (current) sections.push({ version: current.version, body: current.body.join("\n").trim() });
  return sections;
}

// add / init / repair / styleInstall only need the number (update reads the
// whole file to print the pending sections). A missing entry or failed fetch
// returns null — the caller keeps the previous version and warns instead of
// failing an otherwise-successful install.
export async function fetchComponentVersion(registry: Registry): Promise<string | null> {
  const entry = registry["ai/changelog"];
  if (!entry) return null;
  try {
    const res = await axios.get<string>(resolveContentUrl(entry.url), { timeout: 10000 });
    return parseChangelog(res.data)[0]?.version ?? null;
  } catch {
    return null;
  }
}
