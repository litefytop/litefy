import { readFileSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";

/* 分发形态门禁：仓库里 `pnpm types:check` 只看仓库自身形态，三条硬错误却只在
   装进消费方项目后才成立——这里按「分发后的样子」判一遍：
   1. ui/components、ui/skins、ui/utils 的单文件原样复制到消费方，别名 `@/ui` 在
      那边指向消费方自己的 ui 根，所以单文件里禁止出现 `from "@/ui"`；
   2. 消费方的 components 桶由 CLI 逐个 `export *` 生成，字形导出必须带 Icon 后缀，
      否则与真实组件名（Calendar）撞车；
   3. registry 里每个字形条目都必须是 barrel: false。 */

const failures = [];

function fail(message) {
  failures.push(message);
}

const UI_FILES = ["ui/components", "ui/icons", "ui/skins", "ui/utils"].map((dir) => join("app", dir));

/* 1. 单文件不得用 `@/ui` */
for (const dir of UI_FILES) {
  for (const file of readdirSync(dir).filter((f) => /\.(ts|tsx)$/u.test(f) && !f.startsWith("index."))) {
    const path = join(dir, file);
    const source = readFileSync(path, "utf8");
    if (/from "@\/ui"/u.test(source)) {
      fail(`${path}: 单文件不得用 "@/ui"（分发后指向消费方 ui 根），改用相对路径`);
    }
  }
}

/* 2. 字形导出名带 Icon 后缀 */
const iconDir = join("app", "ui", "icons");
for (const file of readdirSync(iconDir).filter((f) => /^icon-[a-z0-9-]+\.tsx$/u.test(f))) {
  const source = readFileSync(join(iconDir, file), "utf8");
  for (const match of source.matchAll(/export const ([A-Z][A-Za-z0-9]+) =/gu)) {
    if (!match[1].endsWith("Icon")) {
      fail(`${join(iconDir, file)}: 字形导出 ${match[1]} 缺 Icon 后缀——会与同名组件在消费方桶里撞车`);
    }
  }
}

/* 3. registry 的字形条目不进桶 */
const registryPath = join("packages", "cli", "registry.json");
const registry = JSON.parse(readFileSync(registryPath, "utf8"));
for (const [name, entry] of Object.entries(registry)) {
  if (/^icon-(?!base$)[a-z0-9-]+$/u.test(name) && entry.barrel !== false) {
    fail(`${registryPath}: ${name} 缺 "barrel": false`);
  }
}

/* 4. icons/* 分发口径：一个字形一个条目，没有桶；条目之间不留悬空与孪生 */
const names = new Set(Object.keys(registry));
const urls = new Map();
for (const [name, entry] of Object.entries(registry)) {
  if (!entry.url?.startsWith("https://litefy.top/r/")) {
    fail(`${registryPath}: ${name} 的 url 不在分发基址下（${entry.url}）`);
  }
  /* 同一 url 的孪生条目只在 icons/ 里算问题：style/* 的 preset 与 base 是同一文件的
     两个名字，属有意别名 */
  if (name.startsWith("icons/")) {
    if (urls.has(entry.url)) {
      fail(`${registryPath}: ${name} 与 ${urls.get(entry.url)} 指向同一 url（孪生条目）`);
    }
    urls.set(entry.url, name);
  }
  /* 骨架依赖里的 `icon-*` 是契约名，不是 registry 键——安装时由
     resolveIconDependency 换成所选库的那个字形条目。这里逐个验证三个库都解析得到，
     缺一个就是某个库的成品集漏了文件。`icons`（旧的桶依赖）已废弃，出现即红。 */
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
  /* 字形：该库薄包装（1 个 npm 依赖）；lucide 面与库缺项是自包含内联（0 依赖） */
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
