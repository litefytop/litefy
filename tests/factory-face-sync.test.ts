import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { derive, FACTORY_SNAPSHOT, parseOklch } from "litefy-theme-tint";
import { extractBlock, parseFactoryFace } from "../scripts/sync-factory-snapshot.mjs";

/* 单一权威律（用户定 2026-12-11）：出厂令牌只写在
   app/ui/schemes/minimal/index.css，引擎出厂快照由脚本从它生成。本测试锁两
   件事——
   1. 新鲜度：生成物 factory-snapshot.gen.ts 与当前 index.css 逐槽一致
      （改了 CSS 没重跑 scripts/sync-factory-snapshot.mjs 就会红）；
   2. 派生律：引擎 derive() 对出厂快照的输出与静态 CSS 的 :root / .dark /
      @theme 逐槽一致——引擎律漂了或 CSS 改得不符律，都会在这里红。 */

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

/* CSS 槽值可能是单层 var() 引用，解一层再比对；颜色槽做语义比对（formatOklch 的定点舍入与 CSS 手写精度
   可以不同），其余槽做压平空白后的字面比对。 */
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
