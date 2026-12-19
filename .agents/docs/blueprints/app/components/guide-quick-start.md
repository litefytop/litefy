# 指南快速开始块（app/components/guide-quick-start.tsx · GuideQuickStart）

做什么：安装页快速开始块——单列平铺，不把命令与步骤拆成左右两张卡并列：上方眉标 + 命令卡 + 可选片段与说明，下方直接是皮肤 `Steps` 竖向步骤条；根挂 `not-typography`。

## 组合

- [package-manager-card](./package-manager-card.md) — 使用其 `PackageManagerCard`（传 `className="my-0"` 压掉默认外边距）
- [steps](../ui/skins/steps.md) — 使用其 `Steps`（`orientation="vertical"`、`index` / `onChange`）
- [site-skin](./site-skin.md) — 使用 `cn`

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件）；MDX 注册见 [mdx](./mdx.md)。
- props：`command`（必填，传给 `PackageManagerCard`）、`eyebrow?`（默认 `QUICK START`）、`snippet?`、`note?`、`steps: { title, body? }[]`。
- 根：`not-typography my-6 flex flex-col gap-4`，单列纵向平铺，不套外层卡片、不上多列栅格。
- 上半：`typo-overline text-primary-independent` 眉标 → `PackageManagerCard`（`my-0`）→ 可选 `snippet` 等宽条（`block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground`）→ 可选 `note`（`text-sm leading-6 typo-secondary`）。
- 下半：皮肤 `Steps`（`orientation="vertical"`、受控 `useState(0)` 当前索引 + `onChange={setIndex}`）；`steps` 映射为 `{ title, description: body }`，`classNames` 槽位同 `GuideSteps`（`description: "block text-sm leading-6"`、当前步 `marker` 主色补丁）。
- 文案由 MDX 传入，组件不内置语言分支。