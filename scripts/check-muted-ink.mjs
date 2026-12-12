// 次要墨门禁：muted-foreground 只配次要背景，没有 bg-muted 面的地方一律读 typo-secondary
// 规则正本：.agents/blueprints/ui/schemes/elevation.md「选色与配对律」第 8/9 条
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "app";
const SKIP = new Set(["node_modules"]);
const NEEDLE = /(?:text|fill|stroke)-muted-foreground/u;
/** 侧栏：bg-muted 由 app/ui/skins/sidebar.tsx 的根铺，本文件只发槽位串 */
const INHERITED_SURFACE_FILES = new Set(["app\\components\\docs-sidebar.tsx", "app/components/docs-sidebar.tsx"]);
const LOOKBACK = 30;

const files = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".tsx") || p.endsWith(".ts")) files.push(p);
  }
}
walk(ROOT);

const violations = [];
for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    if (!NEEDLE.test(line)) return;
    if (line.includes("bg-muted")) return;
    if (INHERITED_SURFACE_FILES.has(file)) return;
    const window = lines.slice(Math.max(0, index - LOOKBACK), index).join("\n");
    if (window.includes("bg-muted")) return;
    violations.push(`${file}:${index + 1}: ${line.trim().slice(0, 120)}`);
  });
}

if (violations.length > 0) {
  console.error("✗ 次要墨门禁：以下位置没有次要背景却读了 muted-foreground（改 typo-secondary）");
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
console.log("✓ 次要墨门禁：muted-foreground 全部落在 bg-muted 面上，画布次级文字走 typo-secondary");
