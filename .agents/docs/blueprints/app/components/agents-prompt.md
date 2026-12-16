# AI 接入提示（app/components/agents-prompt.tsx · AgentPrompt）

做什么：AI 接入提示——页面提供中英双语的 Litefy 接入引导句，可复制；文案随路由语言切换。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeSurface`

## 步骤

- 页面提供中英双语的 Litefy 接入引导句，可复制；文案随路由语言切换，正文经 `bootstrapPrompt` 取自 CLI 的正本 `packages/cli/src/prompt/text.ts`，站点与 `litefy prompt` 共用一份，不再在组件里手写全文。
- 引导句只让 AI 运行 `npx litefy@latest prompt --lang <zh|en>` 取回完整接入指令，并附无法执行命令时读对应语言 `llms.txt` 的兜底；消费规则、新项目流程、容器选型与技能细则归命令输出的完整指令（随 CLI 版本发布），页面不复述。
- 机器可读文档与 design.md 链接一律取最新（`@main`），不固定提交（用户定 2026-11-27，与 content/guide.md 同答）。
- 复制只留块内右上角角标按钮一个入口：可访问名「复制 prompt / Copy prompt」（经 `CodeSurface` 的 `label` 下传），成功换对勾；不设下方整行大按钮与独立状态文本，失败静默（与全站代码块一致）。
- prompt 块是纯文本 `pre`：Tailwind 工具类自带描边、圆角、内边距与等宽排版（观感对齐文档站代码块），不经 Shiki 着色——语言切换零重载、无溢出闪动；长行横向滚动，`CodeSurface` 复制按钮与右上角清除区照旧。
- 代码块复制按钮仅显示图标，无背景色，不遮挡代码内容。