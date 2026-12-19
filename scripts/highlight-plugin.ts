import { readFile } from "node:fs/promises";
import { normalizePath, type HmrContext, type Plugin } from "vite";
import { codeToHtml } from "shiki";

const QUERY = "?highlight";
const THEMES = { light: "github-light", dark: "github-dark" } as const;
const LANGS: Record<string, string> = {
  ".tsx": "tsx",
  ".ts": "ts",
  ".css": "css",
  ".md": "md",
};

async function highlight(code: string, lang: string): Promise<string> {
  const options = { themes: THEMES, defaultColor: false as const };
  try {
    return await codeToHtml(code, { lang: lang || "text", ...options });
  } catch {
    return codeToHtml(code, { lang: "text", ...options });
  }
}

function highlightIds(ctx: HmrContext): string[] {
  const file = normalizePath(ctx.file);
  const ids: string[] = [];
  for (const mod of ctx.server.moduleGraph.idToModuleMap.values()) {
    if (!mod.id) continue;
    const at = mod.id.indexOf("?");
    if (at === -1) continue;
    if (mod.id.slice(0, at) === file && mod.id.slice(at).includes("highlight")) ids.push(mod.id);
  }
  return ids;
}

export function highlightPlugin(): Plugin {
  return {
    name: "litefy-highlight",
    enforce: "pre",
    async load(id) {
      const at = id.indexOf(QUERY);
      if (at === -1) return null;
      const file = id.slice(0, id.indexOf("?"));
      const lang = LANGS[file.slice(file.lastIndexOf("."))] ?? "text";
      this.addWatchFile(file);
      const code = await readFile(file, "utf8");
      const html = await highlight(code, lang);
      return `export default ${JSON.stringify({ code, html, lang })};`;
    },
    handleHotUpdate(ctx) {
      const ids = highlightIds(ctx);
      if (ids.length === 0) return undefined;
      const graph = ctx.server.moduleGraph;
      const extra = [];
      for (const id of ids) {
        const mod = graph.getModuleById(id);
        if (!mod) continue;
        graph.invalidateModule(mod);
        extra.push(mod);
      }
      return [...ctx.modules, ...extra];
    },
  };
}