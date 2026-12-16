import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "app";
const SKIP = new Set(["node_modules"]);
const ROLES = [
  "primary",
  "muted",
  "accent",
  "card",
  "popover",
  "destructive",
  "info",
  "success",
  "warning",
];
const NEEDLE = new RegExp(`text-(${ROLES.join("|")})-fg`, "gu");
const BARE_NEEDLE = /text-(primary|destructive|info|success|warning)(?![-\w])/u;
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
  if (INHERITED_SURFACE_FILES.has(file)) continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    if (BARE_NEEDLE.test(line)) {
      violations.push(
        `${file}:${index + 1}: role 色不能裸当文字（背景色档按浅底配对设计），改走同色 -independent 独立前景档 —— ${line.trim().slice(0, 100)}`,
      );
      return;
    }
    const hits = [...line.matchAll(NEEDLE)].map((m) => m[1]);
    if (hits.length === 0) return;
    const window = lines.slice(Math.max(0, index - LOOKBACK), index + 1).join("\n");
    const missing = [...new Set(hits)].filter(
      (role) => !new RegExp(`bg-${role}(?:-hover)?(?![\\w-])`, "u").test(window),
    );
    if (missing.length === 0) return;
    violations.push(
      `${file}:${index + 1}: ${missing.map((r) => `text-${r}-fg`).join(" / ")} 没有对应背景色 —— ${line.trim().slice(0, 100)}`,
    );
  });
}

if (violations.length > 0) {
  console.error("✗ 文字色配对门禁：以下位置写了配对前景色却没有同角色背景色（画布文字色走 foreground / typo-secondary，独立文字色走 -independent）");
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
console.log("✓ 文字色配对门禁：所有配对前景都落在同角色背景色上");
