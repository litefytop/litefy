import axios from "axios";
import { resolveContentUrl } from "./registry";
import type { Registry } from "../commands/style";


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
