import { exportCss, FACTORY_SNAPSHOT, type CustomStyleSnapshot } from "@/lib/style-derive";
import { schemeDir, type StyleTemplate } from "@/lib/style-templates";

/* shadcn-style single-shot distribution: one self-contained stylesheet per
   style, nothing bundled across styles. The scheme files are pulled as raw
   text on demand, so a copy never costs the page its bundle. */
const sheets = import.meta.glob<string>("/app/ui/schemes/**/*.css", {
  query: "?raw",
  import: "default",
});

async function sheet(path: string): Promise<string> {
  const load = sheets[path];
  if (!load) return "";
  return (await load()).trim();
}

export async function styleCssFor(
  template: StyleTemplate,
  lang: "zh" | "en" = "zh",
  snapshot?: CustomStyleSnapshot | null,
): Promise<string> {
  const base = await sheet("/app/ui/schemes/base.css");
  const scheme = await sheet(`/app/ui/schemes/${schemeDir(template)}/index.css`);
  const name = template.name[lang];
  const date = new Date().toISOString().slice(0, 10);
  const header = `/* ${name} — Litefy UI · ${date}\n   Self-contained snapshot: import this one file and the page wears the style. */\n`;
  if (!template.editable) return `${header}\n${base}\n\n${scheme}\n`;
  const override = exportCss(snapshot ?? FACTORY_SNAPSHOT);
  return `${header}\n${base}\n\n${scheme}\n\n${override}`;
}
