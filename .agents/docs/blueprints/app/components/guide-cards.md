# 指南要点卡栅格（app/components/guide-cards.tsx · GuideCards）

做什么：指南页的静态要点卡栅格——把原则、文件说明、技术要点与性质并列的条目排成 2 / 3 列卡片；每卡可带等宽标签、标题、一句说明与可选命令条；根挂 `not-typography` 与 `.typography` 排版解耦。有先后顺序的流程用 `GuideSteps`，不用本组件。

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件）；MDX 注册见 [mdx](./mdx.md)。
- props：`items: { tag?, title, body?, command? }[]`、`columns?: 2 | 3`（默认 3）、`className?`；`className` 经 `@/ui` 的 `cn` 合并。
- 栅格：`my-6 grid gap-4`；2 列 `sm:grid-cols-2`，3 列 `sm:grid-cols-2 lg:grid-cols-3`。
- 每卡：`card flex min-w-0 flex-col gap-3 bg-card p-5 text-card-fg`；等高由栅格默认拉伸，命令条 `mt-auto` 贴底。
- 卡内顺序：可选标签（`self-start rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-medium text-muted-fg`）→ 标题 `<h3 class="m-0 typo-h4">` → 说明 `<p class="m-0 text-sm leading-6 typo-secondary">` → 可选命令条（`<code>`，`mt-auto block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground`）。
- 静态内容卡不挂 hover 动效，整卡不可点击。
- 文案由 MDX 传入，组件不内置语言分支。