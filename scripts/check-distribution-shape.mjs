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

const UI_FILES = ["ui/components", "ui/skins", "ui/utils"].map((dir) => join("app", dir));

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
const iconDir = join("app", "ui", "components");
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

if (failures.length) {
  console.error("✗ distribution shape gate:\n" + failures.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}
console.log(`✓ distribution shape gate: ${basename(join("app", "ui"))} 单文件无 @/ui、字形带 Icon 后缀、registry 字形不进桶`);
