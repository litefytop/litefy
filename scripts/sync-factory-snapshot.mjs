import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CSS_PATH = resolve(ROOT, "app/ui/schemes/minimal/index.css");
const OUT_PATH = resolve(ROOT, "packages/theme-tint/src/factory-snapshot.gen.ts");

export function extractBlock(css, selector) {
  const escaped = selector.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  const start = new RegExp(`(?:^|\\n)${escaped}\\s*\\{`, "u").exec(css);
  if (!start) throw new Error(`factory-face-sync: ${selector} block not found in minimal/index.css`);
  let i = start.index + start[0].length;
  let depth = 1;
  let body = "";
  while (i < css.length && depth > 0) {
    const ch = css[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) break;
    }
    body += ch;
    i += 1;
  }
  if (depth !== 0) throw new Error(`factory-face-sync: ${selector} block not closed`);
  return body.replaceAll(/\/\*[\s\S]*?\*\//gu, "").replaceAll(/\s+/gu, " ");
}

function parseVars(blockBody) {
  const vars = {};
  for (const [, name, value] of blockBody.matchAll(/--([a-zA-Z0-9-]+)\s*:\s*([^;]*);/gu)) {
    vars[name] = value.replaceAll(/\s+/gu, " ").trim();
  }
  return vars;
}

const SHELF_SLOTS = ["primary", "muted", "accent", "background"];

function readShelf(vars, where) {
  const shelf = {};
  for (const slot of SHELF_SLOTS) {
    const value = vars[slot];
    if (!value || !value.startsWith("oklch(")) {
      throw new Error(`factory-face-sync: --${slot} missing or not oklch() in ${where}`);
    }
    shelf[slot] = value;
  }
  return shelf;
}

export function parseFactoryFace(css) {
  const rootVars = parseVars(extractBlock(css, ":root"));
  const darkVars = parseVars(extractBlock(css, ".dark"));
  const themeVars = parseVars(extractBlock(css, "@theme"));
  const series = /litefy-shadow-series:\s*([a-z]+)/u.exec(css)?.[1];
  if (!series) {
    throw new Error("factory-face-sync: `litefy-shadow-series: <name>` marker comment missing in minimal/index.css");
  }
  const inkLight = rootVars["shadow-ink"];
  if (!inkLight?.startsWith("oklch(")) {
    throw new Error("factory-face-sync: :root --shadow-ink missing or not oklch()");
  }
  const inkDark = darkVars["shadow-ink"] || inkLight;
  const chart = rootVars["chart"];
  if (!chart?.startsWith("oklch(") && !/^#[0-9a-f]{6}$/iu.test(chart ?? "")) {
    throw new Error("factory-face-sync: :root --chart missing or not an oklch() / hex literal");
  }
  const radiusBase = themeVars["radius-md"];
  if (!radiusBase || !/^\d+(\.\d+)?px$/u.test(radiusBase)) {
    throw new Error("factory-face-sync: @theme --radius-md must be a px literal");
  }
  return {
    series,
    light: readShelf(rootVars, ":root"),
    dark: readShelf(darkVars, ".dark"),
    inkLight,
    inkDark,
    chart,
    radiusBase,
    fontSans: themeVars["font-sans"],
    fontMono: themeVars["font-mono"],
  };
}

function render(face) {
  const lines = [
    "/* eslint-disable */",
    `export const FACTORY_SHELF_LIGHT = ${JSON.stringify(face.light, null, 2)} as const;`,
    "",
    `export const FACTORY_SHELF_DARK = ${JSON.stringify(face.dark, null, 2)} as const;`,
    "",
    `export const FACTORY_SHADOW_SERIES = ${JSON.stringify(face.series)} as const;`,
    "",
    `export const FACTORY_CHART = ${JSON.stringify(face.chart)};`,
    "",
    `export const FACTORY_SHADOW_INK_LIGHT = ${JSON.stringify(face.inkLight)};`,
    "",
    `export const FACTORY_SHADOW_INK_DARK = ${JSON.stringify(face.inkDark)};`,
    "",
    `export const FACTORY_RADIUS_BASE = ${JSON.stringify(face.radiusBase)};`,
    "",
    `export const FACTORY_FONT_SANS = ${JSON.stringify(face.fontSans)};`,
    "",
    `export const FACTORY_FONT_MONO = ${JSON.stringify(face.fontMono)};`,
    "",
  ];
  return lines.join("\n");
}

function main() {
  const css = readFileSync(CSS_PATH, "utf8");
  const next = render(parseFactoryFace(css));
  let prev = null;
  try {
    prev = readFileSync(OUT_PATH, "utf8");
  } catch {
  }
  if (prev === next) {
    console.log("[factory-face-sync] factory-snapshot.gen.ts already up to date");
    return;
  }
  writeFileSync(OUT_PATH, next);
  console.log("[factory-face-sync] wrote packages/theme-tint/src/factory-snapshot.gen.ts from minimal/index.css");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
