import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";


const DIRS = [
  ["app/ui/components", ".agents/docs/blueprints/app/ui/components"],
  ["app/ui/icons", ".agents/docs/blueprints/app/ui/icons"],
];

const PAIRS = [
  ["app/ui/components", ".agents/docs/blueprints/app/ui/components"],
  ["app/ui/skins", ".agents/docs/blueprints/app/ui/skins"],
  ["app/ui/utils", ".agents/docs/blueprints/app/ui/utils"],
  ["app/ui/icons", ".agents/docs/blueprints/app/ui/icons"],
];

const failures = [];
const report = [];

for (const [sourceRel, blueprintRel] of DIRS) {
  const componentDir = join(process.cwd(), sourceRel);
  const blueprintDir = join(process.cwd(), blueprintRel);
  if (!existsSync(componentDir)) continue;
  for (const file of readdirSync(componentDir).filter((f) => f.endsWith(".tsx"))) {
    const name = file.replace(/\.tsx$/u, "");
    const blueprintPath = join(blueprintDir, `${name}.md`);
    if (!existsSync(blueprintPath)) continue;
    const source = readFileSync(join(componentDir, file), "utf8");
    const blueprint = readFileSync(blueprintPath, "utf8");

    const names = new Set();
    for (const match of source.matchAll(/export (?:function|const) ([A-Z][A-Za-z0-9]+)/gu)) {
      names.add(match[1]);
    }
    for (const match of source.matchAll(/export \{ ([^}]+) \}/gu)) {
      for (const raw of match[1].split(",")) {
        const exportName = raw.trim().split(/\s+as\s+/u)[0];
        if (/^[A-Z]/u.test(exportName)) names.add(exportName);
      }
    }

    const missing = [...names].filter((n) => !blueprint.includes(n));
    report.push(`${name}: 导出 ${names.size} 项,蓝图点名 ${names.size - missing.length} 项`);
    if (missing.length) failures.push(`${name}.tsx 的蓝图缺少: ${missing.join(", ")}`);
  }
}

for (const [sourceRel, blueprintRel] of PAIRS) {
  const sourceDir = join(process.cwd(), sourceRel);
  const blueprintDir = join(process.cwd(), blueprintRel);
  if (!existsSync(sourceDir) || !existsSync(blueprintDir)) continue;
  const sources = new Set(
    readdirSync(sourceDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.tsx?$/u.test(entry.name))
      .map((entry) => entry.name.replace(/\.tsx?$/u, "")),
  );
  for (const file of readdirSync(blueprintDir).filter((f) => f.endsWith(".md"))) {
    const name = file.replace(/\.md$/u, "");
    if (name === "index" || sources.has(name)) continue;
    failures.push(`孤儿蓝图: ${blueprintRel}/${file} 没有对应的 ${sourceRel}/${name}.ts(x)`);
  }
}

console.log(report.join("\n"));
if (failures.length) {
  console.error("\n✗ 蓝图与源码不同步:\n" + failures.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}
console.log("✓ 蓝图与源码同步");
