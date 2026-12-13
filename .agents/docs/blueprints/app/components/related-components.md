# RelatedComponents 相关组件模块（app/components/related-components.tsx）

做什么：RelatedComponents 相关组件模块——职责（用户定 2026-12-11）：文档正文末尾的「相关组件」块——heroui 同款独立模块，位于键盘交互节之后、页面底部；以文字导航列出与本条目有依赖关系的其他组件。

## 步骤

1. 职责（用户定 2026-12-11）：文档正文末尾的「相关组件」块——heroui 同款独立模块，位于键盘交互节之后、页面底部；以文字导航列出与本条目有依赖关系的其他组件。渲染在 `DocsArticle` 的 children 之后、`DocsPageNav` 之前，由 shell 自动注入，mdx 正文禁止手写同节。
2. 外观（用户定 2026-12-12）：标题挂 `typo-h2` 与正文 h2 同款（字号/字重随方案缩放，不手写 `text-lg`）；下方链接清单交给库件 `PageNav` 的 `text` 变体渲染（`variant="text"` + `items`，根补 `mt-3 text-sm`）——常驻下划线、行尾导航箭头、不内折行由 `typo-inline-link` 自答，模块本身不手写链接类串、不再经 `DocLink`；全站导航统一收口 `PageNav`。不渲染「依赖 / 被引用」分组标签、不复用总览的实时 demo 预览卡。
3. 数据源：`app/generated/component-relations.ts`（`scripts/copy-registry.js` 从 registry 生成的 `uses` / `usedBy` 正反表），两方向的组件名合并去重；只链当前语言有文档页（`pageTrees` 命中 `/{lang}/docs/component/{name}`）的条目，显示名取该页 frontmatter 的 `name`，href 经 `toSchemeHref` 保留当前皮肤前缀。页面表按语言缓存（`pageMaps`）。
4. 空态：无依赖条目或当前语言无对应文档页时整块不渲染（`return null`），不留空标题。
5. 文案：标题 `{ en: "Related components", zh: "相关组件" }`，导出 `RELATED_LABELS`；`aria-labelledby="related-components"` 与 `PageNav` 的 `aria-label` 共用同一句，链接自带可访问名（组件显示名）。标签集中在文件开头 `LABELS`，不在 JSX 写语言三元。
6. 判定单一源：导出 `relatedComponentNames(slug, locale)`——合并正反依赖、去重、按当前语言过滤有文档页的组件名。模块渲染与目录注册共用它，路由不另写判定。
7. 跳转：`PageNav` 的 `onNavigate` 接 `useNavigate()`，目标即传回的 href；左键拦截与修饰键放行归库件，模块不重复判断。
8. 目录纳入由路由注册（用户定 2026-12-11 二次定稿：撤回同日早间的 shell DOM 扫描方案——常驻 `MutationObserver` 监听整个 body 换来的通用性目前只有一个消费者，开销不抵收益）：`docs-view.tsx` 在 `frontmatter.toc !== false` 且 `relatedComponentNames(slug, locale).length > 0` 时，向复制后的 `pageToc` 末尾追加 `{ title: RELATED_LABELS[locale], url: "#related-components", depth: 2 }`；`toc: false` 时目录整列不出，模块仍随正文渲染。DOM 侧只需标题带 `id="related-components"`，锚点交给浏览器原生跳转。
9. 依赖纪律：本模块只读生成数据与页面树，不改 registry、不手改生成文件；新增依赖关系回 `scripts/copy-registry.js` 的扫描口径（`import type` 不算依赖）。
10. 写作模板见 `docs-writing` 技能 `references/doc-format.md`（相关组件节固定键盘交互之后、mdx 禁止手写）；目录开关见 `.agents/docs/blueprints/app/components/docs-shell.md`。
