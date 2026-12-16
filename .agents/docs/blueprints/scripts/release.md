# scripts/release.mjs

CLI 发布脚本：`node scripts/release.mjs <x.y.z> [--changelog]`，给 `packages/cli/package.json` 抬版本号、开 `changelog/cli.md` 新章节并重建 `registry.json`。

- 入参校验：版本必须匹配 `/^\d+\.\d+\.\d+$/u`，缺失或不合法即打印用法并退出
- 版本抬升：`packages/cli/package.json` 的 `version` 写成入参版本（两空格缩进 + 尾换行）；已是该版本则报错退出
- `--changelog`：在 `changelog/cli.md` 最前（现有第一个 `## x.y.z` 章节之前）插入 `## <版本>` 空章节；重复章节用逐行比对检测（`trimEnd()` 后等于 `## <版本>`），不动态拼正则；已有该章节则报错退出
- 收尾：执行 `scripts/copy-registry.js` 重建 `registry.json`，打印后续手工步骤（review diff → types:check → cli:publish → commit & push）
- 零依赖，只用 node 内置模块（fs / path / child_process / url）
