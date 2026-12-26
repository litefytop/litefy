#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..", "app", "ui", "schemes");

const MOTION_TOKENS = [
  ["duration-sm", "duration-sm", "text"],
  ["duration-md", "duration-md", "text"],
  ["duration-lg", "duration-lg", "text"],
  ["duration-frame", "transition-duration-frame", "text"],
  ["duration-flow", "duration-flow", "text"],
  ["ease-frame", "ease-frame", "text"],
  ["translate-lift", "translate-lift", "length"],
  ["translate-crush", "translate-crush", "length"],
  ["press-inset-delay", "press-inset-delay", "text"],
];

const DIMENSION_BLOCKS = [
  ["spacing", [["base", "spacing", "length"], ["pad-block", "pad-block", "length"]]],
  ["heights", [["control", "height-control", "length"], ["field", "height-field", "length"]]],
  [
    "borders",
    [
      ["control", "border-width-control", "length"],
      ["hair", "border-width-hair", "length"],
      ["frame", "border-width-frame", "length"],
    ],
  ],
  ["motion", MOTION_TOKENS],
  [
    "layout",
    [
      ["spacing-base", "spacing", "length"],
      ["height-control", "height-control", "length"],
      ["height-field", "height-field", "length"],
      ["stroke", "stroke", "length"],
      ["padding-control-x", "padding-control-x", "length"],
      ["padding-panel", "padding-panel", "length"],
      ["radius-md", "radius-md", "length"],
      ["radius-lg", "radius-lg", "length"],
      ["radius-2xl", "radius-2xl", "length"],
    ],
  ],
];

const LABEL_FIELDS = [
  ["fontFamily", "label-font-family", "text"],
  ["fontSize", "text-label", "length"],
  ["fontWeight", "label-font-weight", "text"],
  ["lineHeight", "leading-label", "text"],
  ["letterSpacing", "tracking-label", "text"],
  ["textTransform", "text-transform-label", "text"],
];

const DAY_TOP_LEVEL = [
  ["fill-column", "fill-column"],
  ["fill-column-hover", "fill-column-hover"],
  ["link", "link"],
];

const DARK_TOP_LEVEL = [
  ["dark-fill-column", "fill-column"],
  ["dark-fill-column-hover", "fill-column-hover"],
  ["dark-link", "link"],
];

const GRADIENT_SKIP = new Set(["primary", "primary-fg", "primary-hover"]);

const RADIUS_SKIP = new Set(["radius", "radius-check", "radius-field-inner"]);

function parseDesign(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(text);
  if (!match) return {};
  const root = {};
  const stack = [{ indent: -1, obj: root }];
  for (const line of match[1].split(/\r?\n/u)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const indent = line.match(/^ */u)[0].length;
    const field = /^\s*([A-Za-z0-9_-]+):\s*(.*)$/u.exec(line);
    if (!field) continue;
    while (stack.length > 1 && indent <= stack.at(-1).indent) stack.pop();
    const parent = stack.at(-1).obj;
    const key = field[1];
    const raw = field[2].trim();
    if (raw === "") {
      const obj = {};
      parent[key] = obj;
      stack.push({ indent, obj });
      continue;
    }
    parent[key] = raw.replace(/^(['"])(.*)\1$/u, "$2");
  }
  const resolve = (value) =>
    value.replaceAll(/\{([A-Za-z0-9_.-]+)\}/gu, (all, path) => {
      let current = root;
      for (const part of path.split(".")) current = current?.[part];
      return current === undefined ? all : resolve(String(current));
    });
  const walk = (node) => {
    for (const key of Object.keys(node)) {
      if (typeof node[key] === "string") node[key] = resolve(node[key]);
      else walk(node[key]);
    }
  };
  walk(root);
  return root;
}

function blockBody(css, selector) {
  const escaped = selector.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  const match = new RegExp(`^${escaped}\\s*\\{`, "mu").exec(css);
  if (!match) return "";
  const open = css.indexOf("{", match.index);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  return "";
}

function varsOf(body) {
  const out = new Map();
  const clean = body.replaceAll(/\/\*[\s\S]*?\*\//gu, "");
  for (const match of clean.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gu)) {
    out.set(match[1], match[2].replaceAll(/\s+/gu, " ").trim());
  }
  return out;
}

function resolveVars(value, vars, seen = new Set()) {
  return value.replaceAll(/var\((--[a-z0-9-]+)\)/gu, (all, name) => {
    const key = name.slice(2);
    if (seen.has(key) || !vars.has(key)) return all;
    const next = new Set([...seen, key]);
    return resolveVars(vars.get(key), vars, next);
  });
}

function normalizeBase(value) {
  return String(value)
    .trim()
    .replace(/^(['"])(.*)\1$/u, "$2")
    .replaceAll(/\s+/gu, " ")
    .replaceAll(/\(\s+/gu, "(")
    .replaceAll(/\s+\)/gu, ")")
    .replaceAll(/\s*,\s*/gu, ", ")
    .replaceAll(/\s*\/\s*/gu, " / ")
    .replaceAll(/(^|[^\d.])\.(\d)/gu, "$1 0.$2")
    .toLowerCase();
}

function normalizeLength(value) {
  return normalizeBase(value).replaceAll(/(-?\d*\.?\d+)rem\b/gu, (_, number) => {
    return `${Number((Number(number) * 16).toFixed(3))}px`;
  });
}

const problems = [];

function expectValue(scheme, label, expected, actual, vars, mode = "text") {
  if (actual === undefined) {
    problems.push(`${scheme}: ${label} 缺对应 CSS 令牌（design.md=${expected}）`);
    return;
  }
  const normalize = mode === "length" ? normalizeLength : normalizeBase;
  const left = normalize(resolveVars(String(expected), vars));
  const right = normalize(resolveVars(String(actual), vars));
  if (left !== right) {
    problems.push(`${scheme}: ${label} 不一致 — design.md=${expected}，CSS=${actual}`);
  }
}

const schemes = readdirSync(ROOT).filter((name) => existsSync(join(ROOT, name, "index.css")));

for (const scheme of schemes) {
  const design = parseDesign(readFileSync(join(ROOT, scheme, "design.md"), "utf8"));
  const css = readFileSync(join(ROOT, scheme, "index.css"), "utf8");
  const theme = varsOf(blockBody(css, "@theme"));
  const root = varsOf(blockBody(css, ":root"));
  const dark = varsOf(blockBody(css, ".dark"));
  const dayVars = new Map([...theme, ...root]);
  const nightVars = new Map([...dayVars, ...dark]);

  for (const [key, value] of Object.entries(design.colors ?? {})) {
    const isDark = key.startsWith("dark-");
    const base = isDark ? key.slice(5) : key;
    const token = base.endsWith("-independent") && !base.startsWith("text-")
      ? `text-${base}`
      : base;
    const vars = isDark ? nightVars : dayVars;
    const actual = isDark ? (dark.get(token) ?? dayVars.get(token)) : dayVars.get(token);
    expectValue(scheme, `${isDark ? "[dark]" : "[day]"} colors.${key} (--${token})`, value, actual, vars);
  }

  for (const [key, value] of Object.entries(design["text-independent"] ?? {})) {
    const isDark = key.startsWith("dark-");
    const base = isDark ? key.slice(5) : key;
    const token = `text-${base}-independent`;
    const vars = isDark ? nightVars : dayVars;
    const actual = isDark ? (dark.get(token) ?? dayVars.get(token)) : dayVars.get(token);
    expectValue(scheme, `${isDark ? "[dark]" : "[day]"} text-independent.${key} (--${token})`, value, actual, vars);
  }

  const typography = design.typography ?? {};
  for (const face of ["sans", "mono"]) {
    const family = typography[face]?.fontFamily;
    if (family !== undefined) {
      expectValue(scheme, `typography.${face}.fontFamily (--font-${face})`, family, dayVars.get(`font-${face}`), dayVars);
    }
  }
  for (const [key, tier] of Object.entries(typography)) {
    if (!tier || typeof tier !== "object" || key === "label" || tier.fontSize === undefined) continue;
    const token = `text-${key}`;
    if (dayVars.has(token)) {
      expectValue(scheme, `typography.${key}.fontSize (--${token})`, tier.fontSize, dayVars.get(token), dayVars, "length");
    }
  }
  for (const [field, token, mode] of LABEL_FIELDS) {
    const expected = typography.label?.[field];
    if (expected !== undefined) {
      expectValue(scheme, `typography.label.${field} (--${token})`, expected, dayVars.get(token), dayVars, mode);
    }
  }
  const headline = typography.headline;
  if (headline?.lineHeight !== undefined) {
    expectValue(scheme, "typography.headline.lineHeight (--leading-headline)", headline.lineHeight, dayVars.get("leading-headline"), dayVars);
  }
  if (headline?.letterSpacing !== undefined) {
    expectValue(scheme, "typography.headline.letterSpacing (--tracking-headline)", headline.letterSpacing, dayVars.get("tracking-headline"), dayVars);
  }

  for (const [tier, value] of Object.entries(design.rounded ?? {})) {
    if (tier === "none" || tier === "full") continue;
    const token = `radius-${tier}`;
    expectValue(scheme, `rounded.${tier} (--${token})`, value, dayVars.get(token), dayVars, "length");
  }
  if (design.rounded) {
    for (const token of dayVars.keys()) {
      if (!token.startsWith("radius-") || RADIUS_SKIP.has(token) || token === "radius-full") continue;
      const tier = token.slice("radius-".length);
      if (!(tier in design.rounded)) {
        problems.push(`${scheme}: design.md rounded 缺 ${tier}（CSS --${token}=${dayVars.get(token)}）`);
      }
    }
  }

  for (const [block, entries] of DIMENSION_BLOCKS) {
    for (const [key, token, mode] of entries) {
      const expected = design[block]?.[key];
      if (expected !== undefined) {
        expectValue(scheme, `${block}.${key} (--${token})`, expected, dayVars.get(token), dayVars, mode);
      }
    }
  }

  for (const [key, token] of DAY_TOP_LEVEL) {
    if (design[key] !== undefined) {
      expectValue(scheme, `${key} (--${token})`, design[key], dayVars.get(token), dayVars);
    }
  }
  for (const [key, token] of DARK_TOP_LEVEL) {
    if (design[key] !== undefined) {
      const actual = dark.get(token) ?? dayVars.get(token);
      expectValue(scheme, `[dark] ${key} (--${token})`, design[key], actual, nightVars);
    }
  }

  for (const [block, isDark] of [["shadows", true], ["shadows-light", false]]) {
    const vars = isDark ? nightVars : dayVars;
    for (const [key, value] of Object.entries(design[block] ?? {})) {
      const token = key === "focus-glow" ? "focus-glow" : `shadow-${key}`;
      const actual = isDark ? (dark.get(token) ?? dayVars.get(token)) : dayVars.get(token);
      expectValue(scheme, `${block}.${key} (--${token})`, value, actual, vars);
    }
  }

  for (const [block, isDark] of [["gradients", true], ["gradients-light", false]]) {
    const vars = isDark ? nightVars : dayVars;
    for (const [key, value] of Object.entries(design[block] ?? {})) {
      if (GRADIENT_SKIP.has(key)) continue;
      const token = key === "brand" ? "fill-primary" : `fill-${key}`;
      const actual = isDark ? (dark.get(token) ?? dayVars.get(token)) : dayVars.get(token);
      expectValue(scheme, `${block}.${key} (--${token})`, value, actual, vars);
    }
  }

  for (const [key, token] of [["color", "glow-color"], ["size", "glow-size"], ["width", "glow-width"]]) {
    const expected = design.glow?.[key];
    if (expected !== undefined) {
      expectValue(scheme, `glow.${key} (--${token})`, expected, dayVars.get(token), dayVars);
    }
  }
}

if (problems.length) {
  console.error(`✗ 设计规范同步门禁：${problems.length} 处 design.md YAML 与 index.css 不一致`);
  for (const problem of problems) console.error(`  ${problem}`);
  console.error("  design.md 的 YAML 是令牌数值的唯一权威：先改 design.md，再让 index.css 对齐（见 .agents/docs/schemes.md「门禁与验收」）");
  process.exit(1);
}

console.log(`✓ 设计规范同步门禁：${schemes.length} 套方案 design.md YAML 与 index.css 一致`);