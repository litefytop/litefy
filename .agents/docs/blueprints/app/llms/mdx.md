# LLM 单页 Markdown（app/llms/mdx.ts）

做什么：`/llms.mdx/docs/*` 路由 loader——按语言与 slug 取单页生成 LLM markdown，`text/markdown` 直出；页缺失 404。与 markdown-url 的地址律互为镜像。

## 组合

- [source](../lib/source.md) — 使用其 `getLLMText`、`source`（动态 import）

## 步骤

1. slug 约定：`params.lang` 缺省 `en`；路径尾段 `content.md` 剥离后作页 slug（`a/b/content.md` → slug `[a, b]`）——与 `buildMarkdownUrl` 拼出的地址逐段对齐。
2. `source.getPage(slugs, locale)` 取页，`getLLMText` 转 markdown，带 charset 头直出；无页即 `404 not found`。