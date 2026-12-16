#!/usr/bin/env node

import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkTextBackground } from "../packages/cli/skill/scripts/check-text-background.mjs";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");

const { violations } = checkTextBackground({
  projectRoot: ROOT,
  scanDirs: [join(ROOT, "app")],
  locale: "zh",
  inheritedSurfaceFiles: ["app/components/docs-sidebar.tsx"],
});

if (violations.length > 0) {
  console.error("✗ 文字色配对门禁：以下位置写了配对前景色却没有同角色背景色（画布文字色走 foreground / typo-secondary，独立文字色走 -independent）");
  for (const violation of violations) console.error(`  ${violation}`);
  process.exit(1);
}
console.log("✓ 文字色配对门禁：所有配对前景都落在同角色背景色上");