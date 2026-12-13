// 文字色配对门禁：`<角色>-foreground` 文字色必须落在同角色的背景色上（同串或近处表面容器）
// 规则正本：.agents/docs/blueprints/app/ui/schemes/elevation.md「选色与配对律」第 8 条
// 不核三档：画布墨 `foreground` 与 `-independent` 单用语义墨不是配对前景；
// `disabled-foreground` 是语义弱化色，允许单独压任何面；
// `fill-` / `stroke-` 属图形填充（图表按色板填色，角色配对不成立），需要时另立门禁。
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
const NEEDLE = new RegExp(`text-(${ROLES.join("|")})-foreground`, "gu");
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
  if (INHERITED_SURFACE_FILES.has(file)) continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    const hits = [...line.matchAll(NEEDLE)].map((m) => m[1]);
    if (hits.length === 0) return;
    const window = lines.slice(Math.max(0, index - LOOKBACK), index + 1).join("\n");
    const missing = [...new Set(hits)].filter(
      // -hover 档是同一角色的深化背景，共用本族 -foreground
      (role) => !new RegExp(`bg-${role}(?:-hover)?(?![\\w-])`, "u").test(window),
    );
    if (missing.length === 0) return;
    violations.push(
      `${file}:${index + 1}: ${missing.map((r) => `text-${r}-foreground`).join(" / ")} 没有对应背景色 —— ${line.trim().slice(0, 100)}`,
    );
  });
}

if (violations.length > 0) {
  console.error("✗ 文字色配对门禁：以下位置写了配对前景却没有同角色背景色（画布墨走 foreground / typo-secondary，单用语义墨走 -independent）");
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
console.log("✓ 文字色配对门禁：所有配对前景都落在同角色背景色上");
