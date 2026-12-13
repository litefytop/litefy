#!/usr/bin/env node
// 原生交互件门禁：扫描业务层 app/{components,routes,demos}/**/*.{ts,tsx}
// 业务层交互件一律走组件库封装（Button / Select / Switch / Tabs …，UI 本体
// app/ui/** 不在此列——骨架封装原生件是库的职责）；JSX 里出现原生
// <button> <input> <select> <textarea> <option> <optgroup> <datalist> 即报错。
// 布局与静态标签（div / span / nav / aside / a …）不受限；
// <a> 穿按钮变体是许可用法（component-first 第 2 条）。
// 确有语义的豁免按下表登记（文件 + 标签级，一行一条带原因）——
// 新增豁免 = 改这张表 = 有意识的决定，门禁默认拦截一切新增原生交互件。

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..", "app");
const SCAN_DIRS = ["components", "routes", "demos"];
const SCAN_EXT = new Set([".ts", ".tsx"]);

// 原生交互件禁用清单
const BANNED = new Set(["button", "input", "select", "textarea", "option", "optgroup", "datalist"]);

// 确有语义的豁免（相对 app 的 posix 路径 → 标签 → 原因）
const JUSTIFIED = new Map([
  [
    "routes/tools-color-view.tsx",
    new Map([
      ["input", "浏览器原生取色器（type=color），库无取色器组件；ColorPicker 进库后移除"],
    ]),
  ],
  [
    "routes/showcase.tsx",
    new Map([
      ["button", "法则演示砖：演示 motion-frame / press / focus 等 utility 法则的原始行为（component-first 教学豁免）"],
    ]),
  ],
  [
    "routes/appearance-view.tsx",
    new Map([
      [
        "button",
        "编辑器自绘的选择格与色槽行：格内要承载转角图形、色格、色点等子元素，库内无收子元素的格子选择件（SegmentGroup / ToggleGroup 只收文字标签）；选中语义由 aria-pressed 承担",
      ],
    ]),
  ],
  [
    "routes/flat-showcase.tsx",
    new Map([
      ["button", "法则演示砖：演示 utility 法则的原始行为（component-first 教学豁免）"],
    ]),
  ],
  [
    "routes/neon-showcase.tsx",
    new Map([
      ["button", "法则演示砖：演示 utility 法则的原始行为（component-first 教学豁免）"],
    ]),
  ],
  [
    "demos/card/button.tsx",
    new Map([
      ["button", "card-button 类配方正本：演示工具类在原生元素上的原始行为（component-first 教学豁免，.agents/docs/blueprints/app/ui/schemes/card.md）"],
    ]),
  ],
]);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (SCAN_EXT.has(name.slice(name.lastIndexOf(".")))) out.push(full);
  }
  return out;
}

const problems = [];

for (const dirName of SCAN_DIRS) {
  const dir = join(ROOT, dirName);
  for (const file of walk(dir)) {
    const relPath = relative(ROOT, file).replaceAll("\\", "/");
    const allowed = JUSTIFIED.get(relPath);
    const text = readFileSync(file, "utf8");
    const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(relPath, text, ts.ScriptTarget.Latest, true, kind);
    const lineAt = (node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
    const visit = (node) => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag = node.tagName;
        const isBanned =
          ts.isIdentifier(tag) && /^[a-z][\w-]*$/u.test(tag.text) && BANNED.has(tag.text);
        if (isBanned && !allowed?.has(tag.text)) {
          problems.push(`${relPath}:${lineAt(node)} 原生 <${tag.text}>：业务层交互件一律走组件库封装`);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
}

if (problems.length) {
  console.error(`✗ 原生交互件门禁：${problems.length} 处`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log("✓ 原生交互件门禁：业务层交互件全部走组件库封装");
