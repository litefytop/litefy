# RelatedComponents 相关组件模块（app/components/related-components.tsx）

做什么：文档正文末尾的「相关组件」块——heroui 同款独立模块，位于键盘交互节之后、页面底部；以文字导航列出与本条目有依赖关系的其他组件。渲染在 `DocsArticle` 的 children 之后、`DocsPageNav` 之前，由 shell 自动注入，mdx 正文禁止手写同节。

## 步骤

1. 职责：同「做什么」。
2. 外观：标题挂 `typo-h2`（不手写 `text-lg`）；下方原生 `<nav>`（根 `flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm`）与手写 `<a>` 清单，链接类串 `typo-inline-link focus-visible:focus-ring text-foreground hover:text-primary-hover hover:[text-underline-offset:calc(var(--spacing)*1)] [&::after]:bg-current`——常驻下划线、行尾箭头、不内折行；不渲染「依赖 / 被引用」分组标签、不复用总览的实时 demo 预览卡。
3. 数据源：`app/generated/component-relations.ts`（`scripts/copy-registry.js` 从 registry 生成的 `uses` / `usedBy` 正反表），两方向合并去重；只链当前语言有文档页（`pageTrees` 命中 `/{lang}/docs/component/{name}`）的条目，显示名取该页 frontmatter 的 `name`，href 经 `toSchemeHref` 保留当前皮肤前缀。页面表按语言缓存（`pageMaps`）。
4. 空态：无依赖条目或当前语言无对应文档页时整块不渲染，不留空标题。
5. 文案：标题 `{ en: "Related components", zh: "相关组件" }`，导出 `RELATED_LABELS`；`aria-labelledby="related-components"` 与 `<nav>` 的 `aria-label` 共用同一句；标签集中在文件开头 `LABELS`，不写语言三元。
6. 判定单一源：导出 `relatedComponentNames(slug, locale)`——合并正反依赖、去重、按当前语言过滤有文档页的组件名；模块渲染与目录注册共用它。
7. 跳转：手写 `<a>` 原生左键点击经 `useNavigate()` 跳转，修饰键与非主键放行默认行为。
8. 目录纳入由路由注册：`docs-view.tsx` 在 `frontmatter.toc !== false` 且 `relatedComponentNames(slug, locale).length > 0` 时，向复制后的 `pageToc` 末尾追加 `{ title: RELATED_LABELS[locale], url: "#related-components", depth: 2 }`；`toc: false` 时目录整列不出，模块仍随正文渲染。DOM 侧标题带 `id="related-components"`。
9. 依赖纪律：本模块只读生成数据与页面树，不改 registry、不手改生成文件；新增依赖关系回 `scripts/copy-registry.js` 的扫描口径（`import type` 不算依赖）。
10. 写作模板见 `write-docs` 技能 `references/doc-format.md`；目录开关见 `docs-shell.md`。