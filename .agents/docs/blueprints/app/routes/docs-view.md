# 文档页主体（app/routes/docs-view.tsx）

做什么：四车道共用的文档页视图——fumadocs 客户端 loader 渲染 MDX 正文（DocsShell/DocsArticle 壳），总览页插入模板画廊，正文页挂悬浮导航、JSON-LD 面包屑与社交 meta，TOC 经外部 store 同步给壳。

## 组合

- [docs-shell](../components/docs-shell.md) — 使用其 `DocsArticle`、`DocsShell`、`TocHeading`
- [related-components](../components/related-components.md) — 使用其 `RELATED_LABELS`、`relatedComponentNames`
- [example-wall](../components/example-wall.md) — 使用其 `ExampleWall`
- [templates-detail](../components/templates-detail.md) — 使用其 `TemplatesDetail`
- [templates-gallery](../components/templates-gallery.md) — 使用其 `TemplatesGallery`
- [mdx](../components/mdx.md) — 使用其 `useMDXComponents`
- 生成页面树（`app/generated/page-trees.ts`，生成域豁免免蓝图）— 使用其 `pageTrees`
- [floating-nav](../components/floating-nav.md) — 使用其 `FloatingNav`
- [markdown-url](../lib/markdown-url.md) — 使用其 `buildMarkdownUrl`
- [seo](../lib/seo.md) — 使用其 `jsonLdScript`、`socialMetaTags`
- [style-templates](../lib/style-templates.md) — 使用其 `stripSchemePrefix`
- [shared](../lib/shared.md) — 使用其 `appName`、`siteUrl`
- [templates](../lib/templates.md) — 使用其 `TEMPLATE_ORDER`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 页 meta：`docPageMeta(path)` 由源文件名折算 locale（`.zh.mdx` 即中文）与规范 url——title 尾缀 appName、description 取 frontmatter、社交标签走 seo。
- 面包屑 JSON-LD：`collectCrumbs` 在生成页面树里递归找当前页祖先链，Schema.org BreadcrumbList 逐级给 url；首页为第 1 项。
- TOC 同步：模块级 `tocStore`（Map + 监听集）作外部 store，`setToc` 以 `docPageMeta` 的规范路径写入后通知订阅者——壳层 TOC 面板按 `/${locale}/docs${wildcard ? `/${wildcard}` : ""}` 读同一份（首页 `/${lang}/docs` 不带尾斜杠）；`frontmatter.toc === false` 清空。
- 相关组件锚：slug 剥前缀后 `relatedComponentNames` 非空时 TOC 追加「相关组件」项（锚 `#related-components`）；目录注册由本路由在 `frontmatter.toc !== false` 且长度 > 0 时追加（见 `related-components.md` 第 8 条）。
- 总览页：docs 索引页替换正文为模板画廊 + 双语介绍（`TEMPLATE_SLUGS` 定序）；正文页经 `browserCollections.docs.createClientLoader` 水合 MDX。