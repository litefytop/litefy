import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { derive, FACTORY_SNAPSHOT } from "../app/lib/style-derive";
import { parseOklch } from "../app/lib/style-color";
import { extractBlock, parseFactoryFace } from "../scripts/sync-factory-snapshot.mjs";


const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function collapsed(value: string): string {
  return value.replaceAll(/\s+/gu, " ").trim();
}

function parseVars(blockBody: string): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [, name, value] of blockBody.matchAll(/--([a-zA-Z0-9-]+)\s*:\s*([^;]*);/gu)) {
    vars[name] = collapsed(value);
  }
  return vars;
}

function expectSameToken(token: string, derivedValue: string, vars: Record<string, string>) {
  const raw = vars[token.slice(2)];
  expect(raw, `${token} exists in the static factory face`).toBeDefined();
  const cssValue = /^var\(--[a-zA-Z0-9-]+\)$/u.test(raw ?? "")
    ? (vars[(raw.match(/var\(--([a-zA-Z0-9-]+)\)/u)?.[1] ?? "")] ?? raw)
    : raw;
  const derivedColor = parseOklch(derivedValue);
  const cssColor = parseOklch(cssValue ?? "");
  if (derivedColor && cssColor) {
    expect(Math.abs(derivedColor.l - cssColor.l), token).toBeLessThanOrEqual(1e-4);
    expect(Math.abs(derivedColor.c - cssColor.c), token).toBeLessThanOrEqual(1e-4);
    expect(Math.abs(derivedColor.h - cssColor.h), token).toBeLessThanOrEqual(5e-3);
    return;
  }
  expect(derivedValue, token).toBe(cssValue);
}

const css = readFileSync(resolve(ROOT, "app/ui/schemes/minimal/index.css"), "utf8");
const lightVars = parseVars(extractBlock(css, ":root"));
const themeVars = parseVars(extractBlock(css, "@theme"));
const darkVars = parseVars(extractBlock(css, ".dark"));
const lightMap = { ...lightVars, ...themeVars };

describe("factory face sync (index.css ↔ engine)", () => {
  it("generated snapshot matches the current index.css", () => {
    const face = parseFactoryFace(css);
    expect(FACTORY_SNAPSHOT.colors.light).toEqual(face.light);
    expect(FACTORY_SNAPSHOT.colors.dark).toEqual(face.dark);
    expect(FACTORY_SNAPSHOT.radius.base).toBe(face.radiusBase);
    expect(FACTORY_SNAPSHOT.shadow.series).toBe(face.series);
    expect(FACTORY_SNAPSHOT.shadow.color).toBe(face.inkLight);
    expect(FACTORY_SNAPSHOT.shadow.darkColor).toBe(face.inkDark);
    expect(FACTORY_SNAPSHOT.fonts.sans).toBe(face.fontSans);
    expect(FACTORY_SNAPSHOT.fonts.mono).toBe(face.fontMono);
  });

  it.each(["light", "dark"] as const)(
    "derive(%s) answers the same tokens as the static factory face",
    (mode) => {
      const vars = mode === "dark" ? { ...lightVars, ...themeVars, ...darkVars } : lightMap;
      for (const [token, value] of Object.entries(derive(FACTORY_SNAPSHOT, mode))) {
        expectSameToken(token, value, vars);
      }
    },
  );
});
