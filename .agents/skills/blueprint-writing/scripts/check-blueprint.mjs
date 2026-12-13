#!/usr/bin/env node
/** check-blueprint：校验源代码文件的蓝图已存在。blueprint-writing 技能的开工门禁。

    node check-blueprint.mjs <源文件路径...> [--root <项目根>]

    蓝图路径按固定规则拼凑：docs/blueprints/<源文件父文件夹名>/<源文件名去扩展名>.md。
    所有项目统一、零参数规则，与创建侧 new-blueprint.mjs 同源，互为闭环。
    只做存在性校验，不做任何语义判断；支持一次传多个源文件，
    任一蓝图缺失即退出码 1，并列出全部缺失项（不逐个停）。
    转正进项目 scripts/ 后可在 CI 或 prebuild 的门禁链里调用。

    零第三方依赖，需要 Node.js 18+。
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
let root = process.cwd();
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--root") root = path.resolve(args[++i]);
  else files.push(args[i]);
}

const fail = (msg) => {
  console.error("错误：" + msg);
  process.exit(2);
};

if (!files.length) fail("用法：node check-blueprint.mjs <源文件路径...> [--root <项目根>]");

const missing = [];
for (const f of files) {
  const abs = path.resolve(root, f);
  const moduleName = path.basename(abs, path.extname(abs));
  const domain = path.basename(path.dirname(abs));
  const rel = path.relative(root, path.join(root, "docs", "blueprints", domain, `${moduleName}.md`))
    .split(path.sep).join("/");
  if (fs.existsSync(path.join(root, rel))) console.log(`ok    ${f} → ${rel}`);
  else missing.push(`${f} → ${rel}`);
}

if (missing.length) {
  console.error(`缺失 ${missing.length} 份蓝图（蓝图先行：开工前蓝图必须已定稿）：`);
  for (const m of missing) console.error(`  缺  ${m}`);
  console.error("补蓝图：node <技能目录>/scripts/new-blueprint.mjs <目标代码文件路径>");
  process.exit(1);
}
