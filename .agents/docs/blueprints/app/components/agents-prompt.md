# AI 接入提示（app/components/agents-prompt.tsx · AgentPrompt）

做什么：AI 接入提示——页面提供中英双语的 Litefy 消费 prompt，可复制；文案随路由语言切换。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeSurface`

## 步骤

- 页面提供中英双语的 Litefy 消费 prompt，可复制；文案随路由语言切换。
- prompt 说明结构文档与 design.md 的分工、headless 与皮肤项目的差异，以及成品组件和低层零件二选一的规则。
- prompt 给出 `litefy@latest` 的新项目流程：React 19+、TypeScript、Tailwind CSS 4、`init`、`add`、样式表导入与皮肤组件导入路径；固定版本仅用于临时冒烟测试。
- prompt 指明 UI 用法以随 CLI 装进工程的技能为准：跨组件默认用法读 `.agents/skills/litefy/usage.md`（在线 `https://litefy.top/r/packages/cli/skill/usage.md`），逐组件用法读同目录 `references/` 下对应族的文件（actions / forms / navigation / data / feedback / overlays / charts，另有 utilities 与 templates）；默认用法细则随链接在线取，不在 prompt 里复述全文；措辞标明开发者明确指定时以开发者为准（用户定 2026-11-29：用法参考页删除，改指技能；用户定 2026-12-13：UI 用法只住技能、不写文档站）。
- 机器可读文档与 design.md 链接一律取最新（`@main`），不固定提交（用户定 2026-11-27，与 content/guide.md 同答）。
- prompt 含一条承载位置判据：默认文档流——设置页是平面分组页面，不套模态也不套装饰卡片；模态（Dialog / Drawer）只在打断当前任务、必须完成或放弃才能返回时用（危险确认、登录/结算、命令面板），选项多不是理由；Popover 只用于常驻紧凑位置（顶栏/侧栏/工具条）且即时全局生效的控件（主题、动效、色板），不放导航、不做多步、不嵌浮层；外观与动效面板就是这种浮层的内容，不是设置页。中英同答。
- 复制只留块内右上角角标按钮一个入口：可访问名「复制 prompt / Copy prompt」（经 `CodeSurface` 的 `label` 下传），成功换对勾；不设下方整行大按钮与独立状态文本，失败静默（与全站代码块一致）。
- prompt 块是纯文本 `pre`：Tailwind 工具类自带描边、圆角、内边距与等宽排版（观感对齐文档站代码块），不经 Shiki 着色——语言切换零重载、无溢出闪动；长行横向滚动，`CodeSurface` 复制按钮与右上角清除区照旧。
- 代码块复制按钮仅显示图标，无背景色，不遮挡代码内容。
