# 源码分层示意（app/components/layer-diagram.tsx · LayerDiagram）

做什么：介绍页 Hero 右栏的分层视觉——一个小窗口面板，列出 `src/ui/litefy` 下 `components/`、`skins/`、`schemes/` 三层与 `styles/index.css` 入口；纯静态展示，不含交互。

## 组合

- [icons](./icons.md) — 使用其 `Folder`
- [style-templates](../lib/style-templates.md) — 使用其 `stripSchemePrefix`

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件）；MDX 注册见 [mdx](./mdx.md)。
- 根：`not-typography flex flex-col gap-3 rounded-xl border border-border bg-background p-4 text-foreground`。
- 顶栏：`Folder` 图标 + `font-mono text-xs` 路径 `src/ui/litefy`，右侧 `rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-fg` 小签；底边 `border-b border-border pb-3`。
- 三行分层（`components/` 骨架、`skins/` 皮肤、`schemes/` 方案）：每行 `flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-card-fg`；左侧两行（等宽路径 + `text-xs typo-secondary` 说明），右侧 `bg-muted text-muted-fg` 角色签。
- 底部入口行 `styles/index.css`：`flex items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2 text-muted-fg`。
- 文案随路由语言（内置 `LABELS` 中英两份），无动效、无 hover。