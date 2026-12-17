---
name: write-ui-docs

description: 写或改组件 demo 与文档页。用户要加示例、改示例，或让源码改动落到文档站时使用。
---

# demo 与文档页

1. 结构查 `content/docs/**/_meta.ts`：导航即目录，直接读，不猜。
2. 文档正文（mdx）归 `write-docs`，模板见其 `references/doc-format.md`；本技能只管 demo 与交付链。
3. demo 格式读 `references/demo-format.md`：文件名即 `<ComponentPreview name>` 取值，一组件一 `basic`，禁用态固定 `disabled.tsx`。
4. 双语读写 `references/i18n-gate.md`：中文是唯一正本，改中文把 slug 移出 `content/docs/sync.json`，英文发版前一次补齐。
5. demo 口径读 `references/demo-conventions.md`（标准模板、变体与字段 demo 规则）与 `references/demo-templates.md`（场景模板 demo 的组合律与落位）。

# 维护链

改上游就逐环查下游，不许只改一环：

源码（`write-ui`）→ demo（行为变了改 `basic`，外观变体变了改 `variants`）→ 用法说明（只写 `packages/cli/skill/references/`，随 CLI 分发；文档页不扩写用法）→ 文档正本（API / 行为 / 键盘 / 数据属性变了改中文，英文攒批）→ 格式门禁（`node scripts/check-doc-format.mjs`）→ 侧栏门禁（`node scripts/check-sidebar-labels.mjs`）→ 双语门禁（`node scripts/check-i18n-sync.mjs`；交付不跑 `pnpm build`）

# 门禁

1. `check-doc-format.mjs`、`check-sidebar-labels.mjs`、`check-i18n-sync.mjs` 均须通过；三条都挂 `types:check` 与 prebuild。
2. 文档页只经 `<ComponentPreview>` / `<Installation>` 引用 demo，不复写代码。