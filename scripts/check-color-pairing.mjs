#!/usr/bin/env node
// 配色套用门禁（蓝图 .agents/docs/blueprints/app/ui/schemes/elevation.md「选色与配对律」、.agents/docs/blueprints/app/ui/schemes/base.md 职责 3）
// 规则 1 撞色：同一 class 串、同一状态下 bg-<role> 与 text-<role> 同角色 → 报错（tree 激活态事故）
// 规则 2 配对：同一状态下写了背景色与文字色时，文字色必须是该背景的配对前景，
//         或允许的豁免（继承 / current / transparent / 独立语义前景）→ 否则报错
// 规则 3 透明：@utility 不写 background-color / color 配色，只留结构、几何、动效与机制值；
//         bg-* 家族本体是配色工具类，豁免
// 规则 4 状态补齐：交互状态（hover / focus / data-* / aria-* / group-*）铺了背景色时，
//         该 class 串里已有的文字色必须与之一套（基态同族前景也算——-hover 档共用同族 -foreground），
//         否则状态背景只在状态里生效、基态文字色不会跟着换，就是「同色压同色」
//         （用户定 2026-12-11：cmd 结果行在 neon 夜档白字压粉底）。
//         不含任何文字色的串是纯填充件（进度条、轨道、栅格块），豁免；伪元素态（before: / after:）不承载文字，豁免；
//         确有非文字件（滑块拇指等）时在本行写 color-pairing-ignore + 原因，门禁汇总列出豁免条数。
// 只核「同一 class 串里同时出现」的配对；容器只设背景、文字由子元素继承的不设门禁。

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const APP = join(ROOT, "app");

// 背景角色 → 配对前景（与 check-color-pairs.mjs 的 PARTNER 同源，-hover 档共用本族 -foreground）
// card / popover 两档在四案里都解答 `var(--foreground)`，所以 text-foreground 压在它们上是同一色，算成套。
const PARTNER = new Map([
  ["background", ["foreground"]],
  ["card", ["card-foreground", "foreground"]],
  ["popover", ["popover-foreground", "foreground"]],
  ["primary", ["primary-foreground"]],
  ["primary-hover", ["primary-foreground"]],
  ["muted", ["muted-foreground"]],
  ["accent", ["accent-foreground"]],
  ["disabled", ["disabled-foreground"]],
  ["destructive", ["destructive-foreground"]],
  ["destructive-hover", ["destructive-foreground"]],
  ["info", ["info-foreground"]],
  ["info-hover", ["info-foreground"]],
  ["success", ["success-foreground"]],
  ["success-hover", ["success-foreground"]],
  ["warning", ["warning-foreground"]],
  ["warning-hover", ["warning-foreground"]],
]);

const TEXT_COLOR = new Set([
  ...new Set([...PARTNER.values()].flat()),
  "foreground", "inherit", "current", "transparent",
  "destructive-independent", "info-independent", "success-independent", "warning-independent",
]);

const SCAN_EXT = new Set([".ts", ".tsx"]);
const problems = [];
const exemptions = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (["node_modules", ".git", "build", ".react-router"].includes(name)) continue;
      walk(full, out);
    } else if (SCAN_EXT.has(name.slice(name.lastIndexOf(".")))) out.push(full);
  }
  return out;
}

// 字符串字面量与模板串静态块；相邻字面量用 + 拼接的（跨行续写）先并成一段再拆
function chunks(text) {
  const parts = [];
  const re = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/gu;
  let m;
  while ((m = re.exec(text))) {
    parts.push({ raw: m[1] ?? m[2] ?? m[3], idx: m.index, end: m.index + m[0].length });
  }
  const merged = [];
  let cur = null;
  for (const part of parts) {
    if (cur) {
      if (/^\s*\+\s*$/u.test(text.slice(cur.end, part.idx))) {
        cur.raw += " " + part.raw;
        cur.end = part.end;
        continue;
      }
      merged.push(cur);
    }
    cur = { ...part };
  }
  if (cur) merged.push(cur);
  const out = [];
  for (const chunk of merged) {
    for (const part of chunk.raw.split(/\$\{[^}]*\}/u)) {
      if (part.trim()) out.push({ text: part, idx: chunk.idx });
    }
  }
  return out;
}

// 变体前缀归一：hover: / data-[active=true]: / group-hover/message: 等整串作状态键
function parseToken(token) {
  const at = token.lastIndexOf(":");
  const state = at < 0 ? "" : token.slice(0, at + 1);
  const bare = at < 0 ? token : token.slice(at + 1);
  const bg = /^bg-([a-z][a-z-]*)$/u.exec(bare);
  if (bg && PARTNER.has(bg[1])) return { state, kind: "bg", role: bg[1] };
  const text = /^text-([a-z][a-z-]*)$/u.exec(bare);
  if (text && TEXT_COLOR.has(text[1])) return { state, kind: "text", role: text[1] };
  return null;
}

// ---------- 规则 1 / 2 / 4：class 串配对 ----------
const PSEUDO = /\b(?:before|after):/u;
for (const file of walk(APP)) {
  const raw = readFileSync(file, "utf8");
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  for (const { text: chunk, idx } of chunks(raw)) {
    const tokens = chunk.trim().split(/\s+/u).filter(Boolean);
    if (tokens.length < 2) continue;
    const parsed = tokens.map((token) => parseToken(token)).filter(Boolean);
    const bgs = parsed.filter((p) => p.kind === "bg");
    if (!bgs.length) continue;
    const texts = parsed.filter((p) => p.kind === "text");
    const line = raw.slice(0, idx).split("\n").length;
    const sourceLine = raw.split("\n")[line - 1] ?? "";
    for (const bg of bgs) {
      const same = texts.filter((t) => t.state === bg.state);
      // 纯填充件：整串不含文字色，状态背景不承载文字
      if (bg.state && !PSEUDO.test(bg.state) && texts.length) {
        const expect = PARTNER.get(bg.role);
        const paired = texts.some((t) => t.role.endsWith("-independent") || expect.includes(t.role));
        if (!paired) {
          if (sourceLine.includes("color-pairing-ignore")) {
            exemptions.push(`${rel}:${line} bg-${bg.role} [${bg.state}]`);
          } else {
            problems.push(
              `${rel}:${line} 状态漏配：bg-${bg.role} [${bg.state}] 的文字色须为 text-${expect.join(" / ")}，实为 ${texts.map((t) => `text-${t.role}`).join(" / ")}`,
            );
          }
        }
      }
      for (const text of same) {
        if (text.role === bg.role) {
          problems.push(`${rel}:${line} 撞色：bg-${bg.role} 配 text-${text.role} [${bg.state || "base"}]`);
          continue;
        }
        const expect = PARTNER.get(bg.role);
        // 独立语义前景是机制别名，按实际背景映射过 AA（site-shell 技能 references/contrast.md 第 4 条），不占成套律
        if (text.role.endsWith("-independent")) continue;
        if (!expect.includes(text.role)) {
          problems.push(`${rel}:${line} 错配：bg-${bg.role} 应配 text-${expect.join(" / ")}，实为 text-${text.role} [${bg.state || "base"}]`);
        }
      }
    }
  }
}

// ---------- 规则 3：utility 藏色 ----------
const cssFiles = [
  join(APP, "ui", "schemes", "base.css"),
  ...readdirSync(join(APP, "ui", "schemes"))
    .filter((name) => existsSync(join(APP, "ui", "schemes", name, "index.css")))
    .map((name) => join(APP, "ui", "schemes", name, "index.css")),
];
for (const file of cssFiles) {
  const raw = readFileSync(file, "utf8");
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  const re = /@utility\s+([a-z0-9-]+)\s*\{([\s\S]*?)\n\}/gu;
  let m;
  while ((m = re.exec(raw))) {
    const [, name, body] = m;
    if (name.startsWith("bg-")) continue; // 家族本体即配色工具类
    const line = raw.slice(0, m.index).split("\n").length;
    for (const prop of ["background-color", "color"]) {
      // 负向后顾排除 border-color / outline-color / text-decoration-color 等其他属性
      const found = new RegExp(`(?<![\\w-])${prop}\\s*:\\s*var\\(--color-`, "u").exec(body);
      if (found) {
        problems.push(`${rel}:${line} @utility ${name} 藏配色：${prop}: var(--color-*)，配色须写在皮肤 class 串`);
      }
    }
  }
}

if (problems.length) {
  console.error(`✗ 配色套用门禁：${problems.length} 处`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
if (exemptions.length) {
  console.log(`✓ 配色套用门禁：同状态无撞色、背景与文字色成套、状态背景补齐配对前景、utility 不藏配色（${exemptions.length} 条非文字件豁免）`);
} else {
  console.log("✓ 配色套用门禁：同状态无撞色、背景与文字色成套、状态背景补齐配对前景、utility 不藏配色");
}
