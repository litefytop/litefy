# Markdown 源地址拼装（app/lib/markdown-url.ts）

做什么：`buildMarkdownUrl(locale, slugs)` 拼某页 LLM 可读的 markdown 源地址（`/{lang}/llms.mdx/docs/…/content.md`）——页面「查看 Markdown」与 llms 管线的共用地址律。

## 组合

- [i18n](./i18n.md) — 使用其 `i18n`（缺省语言回退）

## 步骤

1. 语言缺省：locale 空串回 `i18n.defaultLanguage`；`segments = [lang, ...slugs]`，`tail` 由 `slugs + "content.md"` 组成，最终 url 固定走 `llms.mdx/docs/` 管线——与 llms/mdx loader 的 slug 约定互为镜像。