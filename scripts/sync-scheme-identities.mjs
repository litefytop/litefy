#!/usr/bin/env node

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const SCHEMES_DIR = join(ROOT, "app", "ui", "schemes");
const OUT_PATH = join(ROOT, "app", "lib", "scheme-identities.gen.ts");
const SCHEMES = ["minimal", "flat-minimal", "neo-brutalist", "neon-gradient"];
const SLOTS = ["primary", "accent", "background", "muted"];

function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(text);
  if (!match) throw new Error("design.md frontmatter missing");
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

function readIdentity(scheme) {
  const design = parseFrontmatter(readFileSync(join(SCHEMES_DIR, scheme, "design.md"), "utf8"));
  const colors = design.colors ?? {};
  const light = {};
  const dark = {};
  for (const slot of SLOTS) {
    const day = colors[slot];
    if (typeof day !== "string" || !day) {
      throw new Error(`${scheme}: design.md colors.${slot} missing`);
    }
    light[slot] = day;
    dark[slot] = colors[`dark-${slot}`] ?? day;
  }
  return { light, dark };
}

function render(identities) {
  return `/* eslint-disable */\nexport const SCHEME_IDENTITIES = ${JSON.stringify(identities, null, 2)} as const;\n`;
}

function main() {
  const identities = {};
  for (const scheme of SCHEMES) identities[scheme] = readIdentity(scheme);
  const next = render(identities);
  let prev = null;
  if (existsSync(OUT_PATH)) prev = readFileSync(OUT_PATH, "utf8");
  if (prev === next) {
    console.log("[scheme-identities] scheme-identities.gen.ts already up to date");
    return;
  }
  if (process.argv.includes("--check")) {
    console.error("✗ scheme-identities.gen.ts 已过期：运行 node scripts/sync-scheme-identities.mjs 重新生成（源：各案 design.md YAML）");
    process.exit(1);
  }
  writeFileSync(OUT_PATH, next);
  console.log("[scheme-identities] wrote app/lib/scheme-identities.gen.ts from four design.md files");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}