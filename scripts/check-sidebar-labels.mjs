import { readFileSync } from "node:fs";
import { join } from "node:path";

const HAN_RANGE = /^[\u3400-\u4DBF\u4E00-\u9FFF]+$/u;
const HAN_ANY = /\p{Script=Han}/u;
const SOURCE_PATH = join(process.cwd(), "app", "generated", "page-trees.ts");

const source = readFileSync(SOURCE_PATH, "utf8");
const treeMatch = source.match(/export const pageTrees = (\{[\s\S]*?\}) as const;/u);
if (!treeMatch) {
  console.error("✗ 侧栏标题门禁：未能从 app/generated/page-trees.ts 解析 pageTrees");
  process.exit(1);
}

const trees = JSON.parse(treeMatch[1]);
const failures = [];

function walk(nodes, locale, trail) {
  for (const node of nodes ?? []) {
    if (node.type !== "page" && node.type !== "folder") continue;
    const name = typeof node.name === "string" ? node.name : "";
    const path = node.url ?? trail.join(" / ");
    if (!name) {
      failures.push(`[${locale}] 侧栏标题为空：${path}`);
      continue;
    }
    if (locale === "zh" && !HAN_RANGE.test(name)) {
      failures.push(
        `[zh] 侧栏标题必须是纯汉字：${JSON.stringify(name)}（${path}）——displayName.zh 成对写全且 _meta.ts 条目缩进两格`,
      );
    }
    if (locale === "en" && HAN_ANY.test(name)) {
      failures.push(`[en] 侧栏标题不得含汉字：${JSON.stringify(name)}（${path}）——displayName.en 成对写全`);
    }
    if (node.type === "folder") walk(node.children, locale, [...trail, name]);
  }
}

for (const locale of ["en", "zh"]) {
  if (!trees[locale]?.data?.children) {
    failures.push(`[${locale}] pageTrees 缺少该语言的导航树`);
    continue;
  }
  walk(trees[locale].data.children, locale, []);
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n✗ 侧栏标题门禁：${failures.length} 处违规`);
  process.exit(1);
}
console.log("✓ 侧栏标题门禁：zh 全为汉字、en 无汉字");