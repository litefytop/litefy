#!/usr/bin/env node

import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkColorPairing } from "../packages/cli/skill/scripts/check-color-pairing.mjs";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const APP = join(ROOT, "app");
const schemesDir = join(APP, "ui", "schemes");
const cssFiles = [
  join(schemesDir, "base.css"),
  ...readdirSync(schemesDir)
    .filter((name) => existsSync(join(schemesDir, name, "index.css")))
    .map((name) => join(schemesDir, name, "index.css")),
];

const { problems, exemptions } = checkColorPairing({
  projectRoot: ROOT,
  scanDirs: [APP],
  cssFiles,
  locale: "zh",
});

if (problems.length) {
  console.error(`✗ 配色套用门禁：${problems.length} 处`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
if (exemptions.length) {
  console.log(
    `✓ 配色套用门禁：同状态无撞色、背景与文字色成套、状态背景补齐配对前景、utility 不藏配色（${exemptions.length} 条非文字件豁免）`,
  );
} else {
  console.log("✓ 配色套用门禁：同状态无撞色、背景与文字色成套、状态背景补齐配对前景、utility 不藏配色");
}