import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
const failures = [];
const report = [];

const styleSource = read("app/lib/style-templates.ts");
const routesSource = read("app/routes.ts");
const configSource = read("react-router.config.ts");

const templates = [];
for (const match of styleSource.matchAll(/slug:\s*"([^"]+)",[\s\S]*?pathPrefix:\s*"([^"]*)"/gu)) {
  templates.push({ slug: match[1], prefix: match[2] });
}
if (templates.length === 0) failures.push("style-templates.ts 未解析到任何风格模板");

const routeModules = new Map();
for (const match of routesSource.matchAll(/route\("([^"]+)",\s*"([^"]+)"\)/gu)) {
  routeModules.set(match[1], match[2]);
}

const families = [
  { name: "首页", suffix: "" },
  { name: "文档", suffix: "/docs/*" },
  { name: "展示页", suffix: "/showcase/:slug" },
  { name: "颜色工具", suffix: "/tools/color" },
  { name: "独立配色页", suffix: "/tools/appearance" },
];

for (const { prefix } of templates) {
  const lane = prefix.replace(/^\//u, "");
  const laneLabel = lane || "minimal";
  for (const { name, suffix } of families) {
    const pattern = `${lane ? `${lane}/` : ""}:lang${suffix}`;
    const module = routeModules.get(pattern);
    if (!module) {
      failures.push(`${laneLabel} ${name}缺少路由 ${pattern}`);
      continue;
    }
    if (!existsSync(join(root, "app", module))) {
      failures.push(`${laneLabel} ${name}路由模块不存在: app/${module}`);
      continue;
    }
    report.push(`${laneLabel} ${name}: ${pattern} → ${module}`);
  }
}

const expectedPrefixes = templates.map(({ prefix }) => prefix.replace(/^\//u, "").replace(/\/$/u, ""));
const lanePrefixesMatch = configSource.match(/const lanePrefixes = \[([^\]]*)\]/u);
if (!lanePrefixesMatch) {
  failures.push("react-router.config.ts 未找到 lanePrefixes");
} else {
  const configPrefixes = new Set(
    [...lanePrefixesMatch[1].matchAll(/"([^"]*)"/gu)].map((match) => match[1].replace(/\/$/u, "")),
  );
  const missing = expectedPrefixes.filter((prefix) => !configPrefixes.has(prefix));
  if (missing.length) failures.push(`预渲染车道缺少: ${missing.join(", ")}`);
}

const homePush = "paths.push(`/${prefix}${lang}`);";
const docsPush = "paths.push(`/${prefix}${lang}/docs`);";
if (!configSource.includes(homePush)) failures.push(`预渲染首页未按车道循环: ${homePush}`);
if (!configSource.includes(docsPush)) failures.push(`预渲染文档未按车道循环: ${docsPush}`);
const globAt = configSource.indexOf("for await (const entry of glob");
if (configSource.indexOf(homePush) > globAt) failures.push("预渲染首页循环落在文档 glob 之后");

const laneHrefMatch = styleSource.match(/const LANE_HREF = (\/.*\/u);/u);
if (!laneHrefMatch) {
  failures.push("style-templates.ts 未找到 LANE_HREF");
} else {
  const laneHref = new Function(`return ${laneHrefMatch[1]}`)();
  for (const path of ["/zh", "/en/docs/button", "/zh/tools/color", "/en/tools/color", "/zh/tools/appearance", "/en/tools/appearance"]) {
    if (!laneHref.test(path)) failures.push(`LANE_HREF 未放行车道内路径: ${path}`);
  }
}

console.log(report.join("\n"));
if (failures.length) {
  console.error("\n✗ 车道页面族不完整:\n" + failures.map((item) => `  - ${item}`).join("\n"));
  process.exit(1);
}
console.log(`✓ 四条车道 × 五类页面完整（${templates.length} 套方案）`);
