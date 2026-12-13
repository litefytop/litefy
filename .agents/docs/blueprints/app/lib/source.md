# 文档源装载（app/lib/source.ts）

做什么：fumadocs 文档源与 LLM 管线的装配点——`source`（docs 集合 + i18n loader）、demo 源码预载表、页面 markdown 地址换算，以及 `ComponentPreview` 占位替换成 demo 源码的正文改写。

## 组合

- [demo-table](./demo-table.md) — 使用其 `demoKeyOf`
- [i18n](./i18n.md) — 使用其 `i18n`
- [markdown-url](./markdown-url.md) — 使用其 `buildMarkdownUrl`
- [shared](./shared.md) — 使用其 `docsRoute`
- demo 域（`app/demos/**`，豁免免蓝图）— `import.meta.glob` eager 预载全部 `?raw` 源码

## 步骤

1. `source`：`loader({ source: docs.toFumadocsSource(), baseUrl: docsRoute, i18n })`——页面树、i18n 前缀与 slug 解析全归 fumadocs。
2. demo 源码表：eager glob 建 `demoCodes`（键同 demoKeyOf），供预览替换就地取文本，不另发请求。
3. `getPageMarkdownUrl(page)`：页 slug + locale 折算 markdown 地址（转引 markdown-url）。
4. 正文改写：`ComponentPreview name="…"` 自闭合标签替换为对应 demo 的源码块——匹配名经 `demoCodes` 取码，页面导出的 markdown 自带可跑代码。