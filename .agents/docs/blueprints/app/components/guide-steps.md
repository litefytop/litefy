# 指南步骤条（app/components/guide-steps.tsx · GuideSteps）

做什么：指南页里的有序步骤展示——复用皮肤 `Steps`（`@/ui/skins`，竖向步骤条）承载序号标记、连接线、当前 / 已完成状态与点击切换；外层套 `card` 容器，根挂 `not-typography`；步骤每项可带一句说明与命令条。

## 组合

- [steps](../ui/skins/steps.md) — 使用其 `Steps`（`orientation="vertical"`、`index` / `onChange`）

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件）；MDX 注册见 [mdx](./mdx.md)。
- props：`items: { title, body?, command? }[]`。
- 外框：`not-typography card my-6 bg-card p-5 text-card-fg md:p-6`。
- 状态：组件内 `useState(0)` 持有当前步骤索引，`Steps` 受控 `index` + `onChange={setIndex}`；已完成步显示对勾，当前步主色标记，点击任一步切换当前，不设 `maxIndex` 上限。
- 数据：`Steps` 的 `items` 映射为 `{ title, description }`；`description` 槽内渲染 `<span className="flex flex-col gap-2">`：可选说明 `text-sm leading-6 typo-secondary`，可选命令条 `<code>`（`block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground`）。
- 标记、连接线、标题字号与状态色全部交给 `Steps` 皮肤；仅用 `classNames` 槽位补两点：`description: "block text-sm leading-6"` 把说明提到正文级字号，`marker` 加 `data-[state=current]:bg-primary data-[state=current]:text-primary-fg` 让当前步标记保持主色（不透出禁用的灰底）。
- 只用于有先后顺序的流程（快速开始、新项目流程、分发、更新闭环、偏好合并链路）；并列要点用 `GuideCards`。
- 文案由 MDX 传入，组件不内置语言分支。