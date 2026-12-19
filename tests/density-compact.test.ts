import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SCHEMES = ["minimal", "flat-minimal", "neo-brutalist", "neon-gradient"];
const PADDING_X: Record<string, string> = {
  minimal: "max(var(--spacing)*3, min(var(--radius-md), var(--height-control)/2))",
  "flat-minimal": "0.75rem",
  "neon-gradient": "0.75rem",
  "neo-brutalist": "1.5rem",
};

function read(rel: string): string {
  return readFileSync(resolve(ROOT, rel), "utf8");
}

function fineMedia(css: string): string {
  const start = css.indexOf("@media (pointer: fine) {");
  if (start < 0) return "";
  const end = css.indexOf("\n}", start);
  return end < 0 ? css.slice(start) : css.slice(start, end);
}

function rule(media: string, selector: string): string {
  const marker = `.${selector},`;
  const start = media.indexOf(marker);
  if (start < 0) return "";
  const end = media.indexOf("\n  }", start);
  return end < 0 ? media.slice(start) : media.slice(start, end);
}

describe("density-compact scope", () => {
  for (const scheme of SCHEMES) {
    it(`${scheme}: declares the compact scope on fine pointers with every derived height token`, () => {
      const block = rule(fineMedia(read(`app/ui/schemes/${scheme}/index.css`)), "density-compact");
      expect(block).toContain(".density-compact");
      expect(block).toContain('[data-density="compact"]');
      expect(block).toContain("--height-control: 2rem;");
      expect(block).toContain("--height-field: 2rem;");
      expect(block).toContain("--width-control: var(--height-control);");
      expect(block).toContain("--size-control: var(--height-control);");
      expect(block).toContain("--min-width-control: var(--height-control);");
      expect(block).toContain("--padding-snug: calc((var(--height-control) - 1.25rem) / 2);");
    });
  }

  it("pagination, floating panels and the data-table toolbar carry the compact scope by default", () => {
    expect(read("app/ui/skins/pagination.tsx")).toContain('"density-compact flex w-full');
    expect(read("app/ui/skins/popover.tsx")).toContain('"density-compact rounded-md border-frame');
    expect(read("app/ui/skins/popover.tsx")).toContain('"density-compact max-h-96');
    expect(read("app/ui/skins/data-table.tsx")).toContain('const toolbarClasses = "density-compact ');
  });
});

describe("density-regular reset", () => {
  for (const scheme of SCHEMES) {
    it(`${scheme}: restores the standard control tier inside a compact scope`, () => {
      const block = rule(fineMedia(read(`app/ui/schemes/${scheme}/index.css`)), "density-regular");
      expect(block).toContain(".density-regular");
      expect(block).toContain('[data-density="regular"]');
      expect(block).toContain("--height-control: 2.25rem;");
      expect(block).toContain("--height-field: 2.25rem;");
      expect(block).toContain("--width-control: var(--height-control);");
      expect(block).toContain("--size-control: var(--height-control);");
      expect(block).toContain("--min-width-control: var(--height-control);");
      expect(block).toContain("--padding-snug: calc((var(--height-control) - 1.25rem) / 2);");
      expect(block).toContain(`--padding-control-x: ${PADDING_X[scheme]};`);
    });
  }
});