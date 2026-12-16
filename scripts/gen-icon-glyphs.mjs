#!/usr/bin/env node

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const map = JSON.parse(readFileSync(join(root, "scripts/icon-map.json"), "utf8"));
const LIBS = ["lucide", "tabler", "phosphor"];
const GLYPHS_DIR = join(root, "packages/cli/adapters/glyphs");
const FACE_DIR = join(root, "app/ui/icons");
const CHECK = process.argv.includes("--check");

const pkgOf = { tabler: "@tabler/icons-react", phosphor: "@phosphor-icons/react" };

const importNameOf = (lib, glyph) =>
  lib === "tabler" ? `Icon${glyph.sources[lib]}` : glyph.sources[lib];

const isFallback = (lib, glyph) => lib === "lucide" || glyph.fallback.includes(lib);

function wrapperSource(lib, glyph) {
  const importName = importNameOf(lib, glyph);
  return [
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

  return [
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

function bucketSource(lib) {
  const glyphs = map.order.map((name) => map.glyphs.find((g) => g.name === name));
  const imports = glyphs.map((g) => `import { ${g.export} } from "./${g.file}";`);
  const reexports = glyphs.map((g) => `  ${g.export},`);
  const iconNameUnion = glyphs.map((g) => `  | "${g.name}"`);
  const iconEntries = glyphs.map((g) => `  ${g.name}: ${g.export},`);
  const sourceEntries = glyphs.map((g) => `  ${g.name}: "${g.sources[lib]}",`);
  const exportEntries = glyphs.map((g) => `  ${g.name}: "${g.export}",`);

  return [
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
    "export const exportNames: Record<IconName, string> = {",
    ...exportEntries,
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