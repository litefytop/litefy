import { readFileSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";


const failures = [];

function fail(message) {
  failures.push(message);
}

const UI_FILES = ["ui/components", "ui/icons", "ui/skins", "ui/utils"].map((dir) => join("app", dir));

for (const dir of UI_FILES) {
  for (const file of readdirSync(dir).filter((f) => /\.(ts|tsx)$/u.test(f) && !f.startsWith("index."))) {
    const path = join(dir, file);
    const source = readFileSync(path, "utf8");
    if (/from "@\/ui"/u.test(source)) {
      fail(`${path}: 单文件不得用 "@/ui"（分发后指向消费方 ui 根），改用相对路径`);
    }
  }
}

const iconDir = join("app", "ui", "icons");
for (const file of readdirSync(iconDir).filter((f) => /^icon-[a-z0-9-]+\.tsx$/u.test(f))) {
  const source = readFileSync(join(iconDir, file), "utf8");
  for (const match of source.matchAll(/export const ([A-Z][A-Za-z0-9]+) =/gu)) {
    if (!match[1].endsWith("Icon")) {
      fail(`${join(iconDir, file)}: 字形导出 ${match[1]} 缺 Icon 后缀——会与同名组件在消费方桶里撞车`);
    }
  }
}

const registryPath = join("packages", "cli", "registry.json");
const registry = JSON.parse(readFileSync(registryPath, "utf8"));
for (const [name, entry] of Object.entries(registry)) {
  if (/^icon-(?!base$)[a-z0-9-]+$/u.test(name) && entry.barrel !== false) {
    fail(`${registryPath}: ${name} 缺 "barrel": false`);
  }
}

const names = new Set(Object.keys(registry));
const urls = new Map();
for (const [name, entry] of Object.entries(registry)) {
  if (!entry.url?.startsWith("https://litefy.top/r/")) {
    fail(`${registryPath}: ${name} 的 url 不在分发基址下（${entry.url}）`);
  }
  if (name.startsWith("icons/")) {
    if (urls.has(entry.url)) {
      fail(`${registryPath}: ${name} 与 ${urls.get(entry.url)} 指向同一 url（孪生条目）`);
    }
    urls.set(entry.url, name);
  }
  const LIBRARIES = ["lucide", "tabler", "phosphor"];
  for (const dep of entry.dependence ?? []) {
    if (dep === "icons") {
      fail(`${registryPath}: ${name} 仍依赖已废弃的 icons 桶，改为逐字形 icon-* 依赖`);
    }
    const contractIcon = dep.startsWith("icon-") && dep !== "icon-base";
    if (!contractIcon) {
      if (!names.has(dep)) fail(`${registryPath}: ${name} 的 dependence 悬空 -> ${dep}`);
      continue;
    }
    for (const lib of LIBRARIES) {
      const resolved = `icons/${lib}/${dep}`;
      if (!names.has(resolved)) {
        fail(`${registryPath}: ${name} 的图标依赖 ${dep} 在 ${lib} 面缺失（${resolved}）`);
      }
    }
  }
  if (!name.startsWith("icons/")) continue;
  if (entry.barrel !== false) fail(`${registryPath}: ${name} 是图标面，必须 "barrel": false`);
  if (/^icons\/[^/]+$/u.test(name)) {
    fail(`${registryPath}: ${name} 是桶条目——图标不打包成桶，只按字形分发`);
  }
  if (!entry.installAs?.startsWith("../icons/icon-")) {
    fail(`${registryPath}: ${name} 的 installAs 应落在 ../icons/ 下，实为 ${entry.installAs}`);
  }
  const deps = entry.dependencies ?? [];
  const selfContained =
    entry.url.includes("/lucide/") || entry.url.endsWith("/phosphor/icon-list-filter.tsx");
  if (selfContained ? deps.length !== 0 : deps.length !== 1) {
    fail(
      `${registryPath}: ${name} ${selfContained ? "是内联面应零 npm 依赖" : "应恰有 1 个 npm 依赖"}，实为 [${deps}]`,
    );
  }
}

if (failures.length) {
  console.error("✗ distribution shape gate:\n" + failures.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}
console.log(
  `✓ distribution shape gate: ${basename(join("app", "ui"))} 单文件无 @/ui、字形带 Icon 后缀、registry 字形不进桶、icons 条目单依赖无孪生`,
);
