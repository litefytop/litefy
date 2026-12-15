#!/usr/bin/env node
/* 字形面代码生成器。真源 = scripts/icon-map.json，产出两样东西：

   1. packages/cli/adapters/glyphs/<lib>/icon-<kebab>.tsx —— 每库 35 个成品字形文件，
      内容是该库的薄包装（默认 16px）；该库缺的字形（fallback）生成自包含的
      SVG 组件，内联与 lucide 同源的路径。
   2. packages/cli/adapters/glyphs/<lib>/index.tsx —— 该库的桶（契约面）：
      自带工厂/类型，从 35 个字形文件再导出 + IconName / icons / sourceNames。

   三库全部走同一条路径（lucide 不是特例，只是它的成品是内联 SVG、零 npm 依赖）。
   分发时统一落进消费方的 ui/icons/：桶 = ui/icons/index.tsx，字形 =
   ui/icons/icon-<kebab>.tsx，`..` 由 registry 的 installAs 决定。
   消费方 `litefy init -i <lib>` 挑一套成品拉走，拿到就是最终代码，不再跑生成。

   用法：pnpm icons:gen（写盘） | node scripts/gen-icon-glyphs.mjs --check（只校验漂移）
*/

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const map = JSON.parse(readFileSync(join(root, "scripts/icon-map.json"), "utf8"));
const LIBS = ["lucide", "tabler", "phosphor"];
const GLYPHS_DIR = join(root, "packages/cli/adapters/glyphs");
const FACE_DIR = join(root, "app/ui/icons");
const CHECK = process.argv.includes("--check");

/* lucide 没有 npm 依赖：它的字形数据就在 FACE_DIR，生成的是内联 SVG 副本。 */
const pkgOf = { tabler: "@tabler/icons-react", phosphor: "@phosphor-icons/react" };

/* 每库导入名：tabler 的导出形如 IconChevronDown，phosphor 直接用原导出名。 */
const importNameOf = (lib, glyph) =>
  lib === "tabler" ? `Icon${glyph.sources[lib]}` : glyph.sources[lib];

/* lucide 面全部走内联；其他库只有缺项才回退。 */
const isFallback = (lib, glyph) => lib === "lucide" || glyph.fallback.includes(lib);

const glyphHeader = (lib, glyph, kind) =>
  `/* 字形文件：${glyph.file}（${lib} 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   ${kind} */`;

/* 薄包装：默认 16px（三库同尺寸），size/className/children/aria 全透传。
   刻意不写 `X.displayName = "X"`——那是顶层赋值副作用，会让整份字形文件不可摇，
   桶一被引用就 35 个全量（实测单字形 1.5KB → 16.7KB）。函数声明自带名字，
   React DevTools 读 function.name 即显示 CheckIcon，无需赋值。门禁
   scripts/check-icon-adapters.mjs 会拦住回填。 */
function wrapperSource(lib, glyph) {
  const importName = importNameOf(lib, glyph);
  return [
    glyphHeader(
      lib,
      glyph,
      `来源：${pkgOf[lib]} 的 ${importName}。默认 16px（三库同尺寸），调用方传 size 即覆盖。`,
    ),
    `import { ${importName} } from "${pkgOf[lib]}";`,
    `import type { ComponentProps } from "react";`,
    "",
    `export function ${glyph.export}({ children, ...rest }: ComponentProps<typeof ${importName}>) {`,
    `  const a11y = "aria-label" in rest || "aria-labelledby" in rest;`,
    "  return (",
    `    <${importName}`,
    "      size={16}",
    `      aria-hidden={!children && !a11y ? "true" : undefined}`,
    "      {...rest}",
    "    >",
    "      {children}",
    `    </${importName}>`,
    "  );",
    "}",
    "",
  ].join("\n");
}

/* 字形来源：lucide 是内联 SVG（数据在 app/ui/icons/icon-*.tsx，零 npm 依赖），
   tabler / phosphor 是薄包装该库导出；该库缺的字形一律回退内联 lucide 路径。
   三条线产出的文件形状完全一致：35 个 icon-<kebab>.tsx + 1 个 index.tsx 桶。 */
function fallbackSource(lib, glyph) {
  const face = readFileSync(join(FACE_DIR, `${glyph.file}.tsx`), "utf8");
  const filled = face.match(/createFilledIcon\("[^"]+", "([^"]+)"\)/u);
  const call = filled ? null : face.match(/createIcon\("[^"]+", (\[[\s\S]*\])\);/u);
  if (!filled && !call) throw new Error(`${glyph.file}.tsx: neither factory call parsed`);
  const child = filled
    ? [`      <path d="${filled[1]}" />`]
    : JSON.parse(call[1]).map(([tag, attrs]) => {
        const { key: _key, ...rest } = attrs;
        const attrsSource = Object.entries(rest)
          .map(([k, v]) => `${k}="${String(v)}"`)
          .join(" ");
        return `      <${tag} ${attrsSource} />`;
      });

  const kind =
    lib === "lucide"
      ? "lucide 面：内联 SVG（零 npm 依赖），数据与站点自用字形同源。"
      : `${lib} 无对应字形，按契约回退内联 lucide 定义（与 lucide 面同源）。`;

  return [
    glyphHeader(lib, glyph, kind),
    `import type { ComponentProps } from "react";`,
    "",
    `export function ${glyph.export}({ className, children, ...rest }: ComponentProps<"svg">) {`,
    `  const a11y = "aria-label" in rest || "aria-labelledby" in rest;`,
    "  return (",
    "    <svg",
    '      xmlns="http://www.w3.org/2000/svg"',
    '      viewBox="0 0 24 24"',
    '      width="16"',
    '      height="16"',
    filled
      ? '      fill="currentColor"'
      : ['      fill="none"', '      stroke="currentColor"', '      strokeWidth="2"'].join("\n"),
    filled ? '      stroke="none"' : '      strokeLinecap="round"\n      strokeLinejoin="round"',
    `      aria-hidden={!children && !a11y ? "true" : undefined}`,
    "      className={className}",
    "      {...rest}",
    "    >",
    ...child,
    "      {children}",
    "    </svg>",
    "  );",
    "}",
    "",
  ].join("\n");
}

/* 桶：自带工厂与类型，字形全部来自同目录 icon-*.tsx。自包含的意义是它零本地依赖——
   落盘为 ui/icons/index.tsx 时不会去拽 icon-base，仓库内 tsc 也能直接解析。 */
function bucketSource(lib) {
  const glyphs = map.order.map((name) => map.glyphs.find((g) => g.name === name));
  const imports = glyphs.map((g) => `import { ${g.export} } from "./${g.file}";`);
  const reexports = glyphs.map((g) => `  ${g.export},`);
  const iconNameUnion = glyphs.map((g) => `  | "${g.name}"`);
  const iconEntries = glyphs.map((g) => `  ${g.name}: ${g.export},`);
  const sourceEntries = glyphs.map((g) => `  ${g.name}: "${g.sources[lib]}",`);

  return [
    `/* icons 桶（${lib} 面）——由 scripts/gen-icon-glyphs.mjs 依据 scripts/icon-map.json 生成，`,
    "   请勿手改；改映射请改表后跑 pnpm icons:gen。",
    "",
    `   落盘为 ui/icons/index.tsx（litefy init --icon-library ${lib}）。字形数据全在同目录的`,
    `   icon-*.tsx 成品文件里，本文件只做契约面：工厂 / 类型 / 字形再导出 + IconName、`,
    "   icons、sourceNames 两张名字表。三库导出面逐项一致，且零本地依赖。 */",
    'import * as React from "react";',
    "",
    "export type IconNode = [tag: string, attrs: Record<string, string | number>];",
    "",
    'export type IconProps = React.ComponentProps<"svg">;',
    "",
    "export function createIcon(displayName: string, iconNode: IconNode[]) {",
    "  function Icon({ className, children, ...rest }: IconProps) {",
    '    const a11y = "aria-label" in rest || "aria-labelledby" in rest;',
    "    return (",
    "      <svg",
    '        xmlns="http://www.w3.org/2000/svg"',
    '        viewBox="0 0 24 24"',
    '        width="16"',
    '        height="16"',
    '        fill="none"',
    '        stroke="currentColor"',
    '        strokeWidth="2"',
    '        strokeLinecap="round"',
    '        strokeLinejoin="round"',
    '        aria-hidden={!children && !a11y ? "true" : undefined}',
    "        className={className}",
    "        {...rest}",
    "      >",
    "        {iconNode.map(([tag, attrs], i) => {",
    "          const { key, ...svgAttrs } = attrs;",
    "          return React.createElement(tag, { key: (key as string) ?? i, ...svgAttrs });",
    "        })}",
    "        {children}",
    "      </svg>",
    "    );",
    "  }",
    "  Icon.displayName = displayName;",
    "  return Icon;",
    "}",
    "",
    "export function createFilledIcon(displayName: string, d: string) {",
    "  function Icon({ className, children, ...rest }: IconProps) {",
    '    const a11y = "aria-label" in rest || "aria-labelledby" in rest;',
    "    return (",
    "      <svg",
    '        xmlns="http://www.w3.org/2000/svg"',
    '        viewBox="0 0 24 24"',
    '        width="16"',
    '        height="16"',
    '        fill="currentColor"',
    '        stroke="none"',
    '        aria-hidden={!children && !a11y ? "true" : undefined}',
    "        className={className}",
    "        {...rest}",
    "      >",
    "        <path d={d} />",
    "        {children}",
    "      </svg>",
    "    );",
    "  }",
    "  Icon.displayName = displayName;",
    "  return Icon;",
    "}",
    "",
    ...imports,
    "",
    "export {",
    ...reexports,
    "};",
    "",
    "export type IconName =",
    ...iconNameUnion,
    "  ;",
    "",
    "export const icons = {",
    ...iconEntries,
    "};",
    "",
    "export const sourceNames: Record<IconName, string> = {",
    ...sourceEntries,
    "};",
    "",
  ].join("\n");
}

const writes = new Map();
for (const lib of LIBS) {
  for (const name of map.order) {
    const glyph = map.glyphs.find((g) => g.name === name);
    if (!glyph) throw new Error(`icon-map: no glyph entry for ${name}`);
    const source = isFallback(lib, glyph) ? fallbackSource(lib, glyph) : wrapperSource(lib, glyph);
    writes.set(join(GLYPHS_DIR, lib, `${glyph.file}.tsx`), source);
  }
  writes.set(join(GLYPHS_DIR, lib, "index.tsx"), bucketSource(lib));
}

/* 旧布局的桶（adapters/icons-<lib>.tsx）已废弃，生成时清掉。 */
const LEGACY = LIBS.map((lib) => join(root, `packages/cli/adapters/icons-${lib}.tsx`));

if (CHECK) {
  const drifted = [];
  for (const [path, expected] of writes) {
    if (!existsSync(path) || readFileSync(path, "utf8") !== expected) drifted.push(path);
  }
  for (const lib of LIBS) {
    const dir = join(GLYPHS_DIR, lib);
    const expectedNames = new Set([
      ...map.order.map((n) => `${map.glyphs.find((g) => g.name === n).file}.tsx`),
      "index.tsx",
    ]);
    const onDisk = existsSync(dir) ? readdirSync(dir) : [];
    for (const file of onDisk) if (!expectedNames.has(file)) drifted.push(join(dir, file));
  }
  for (const legacy of LEGACY) if (existsSync(legacy)) drifted.push(legacy);
  if (drifted.length) {
    console.error(
      `✗ icon glyphs out of date (${drifted.length}):\n${drifted.map((p) => `  - ${p.replace(root, ".")}`).join("\n")}\n  run: pnpm icons:gen`,
    );
    process.exit(1);
  }
  console.log(`✓ icon glyphs in sync: ${map.order.length} glyphs × ${LIBS.length} libs + ${LIBS.length} buckets`);
  process.exit(0);
}

for (const lib of LIBS) rmSync(join(GLYPHS_DIR, lib), { recursive: true, force: true });
for (const legacy of LEGACY) rmSync(legacy, { force: true });
for (const [path, source] of writes) {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, source, "utf8");
}
console.log(
  `icons:gen — ${writes.size} files (${map.order.length} glyphs × ${LIBS.length} libs + ${LIBS.length} buckets), fallbacks: ${
    map.glyphs.filter((g) => g.fallback.length).map((g) => `${g.name}[${g.fallback.join(",")}]`).join(" ") || "none"
  }`,
);