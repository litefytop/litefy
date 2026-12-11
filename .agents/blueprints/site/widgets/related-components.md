# RelatedComponents 相关组件模块（app/components/related-components.tsx）

1. 职责（用户定 2026-12-11）：文档正文末尾的「相关组件」块——列出与本条目有依赖关系的其他组件：`依赖`（本组件用到的）与 `被引用`（用到本组件的）。渲染在 `DocsArticle` 的 children 之后、`DocsPageNav` 之前。
2. 数据源：`app/generated/component-relations.ts`（由 `scripts/copy-registry.js` 生成，勿手改）。它是 registry 的组件依赖正反表：`{ uses: string[], usedBy: string[] }`，只收 `type: "component"` 且排除 `icon-*` 字形与 `icon-base`（内部原语，不是要读者跳转的组件页）。
3. slug 口径：`docs-view.tsx` 把 MDX 路径去掉 `.zh.mdx` / `.mdx` 与 `component/` 前缀后传给 `DocsArticle`；slug 命中关系表才渲染，命中不到（父组件、工具、模板页）整块不出。
4. 链接门槛：只链**当前语言有文档页**的条目——从 `pageTrees[locale]` 收集 `/docs/component/<name>` 的既有 url，没有页就不出现；显示名取页面树里的 name（即 `_meta.ts` 的 `displayName`），不再维护第二份名字表。
5. 路由：`toSchemeHref(pathname, ...)` 保留皮肤前缀（/neo、/flat、/neon），跨页跳转不丢观感。
6. 文案：`{ zh: 相关组件 / 依赖 / 被引用, en: Related components / Built on / Used by }`；标题挂 `aria-labelledby="related-components"`，两组各自一句小字说明 + 胶囊链接。
7. 依赖纪律：本模块只读生成数据与页面树，不改 registry；新增依赖关系一律回到 `scripts/copy-registry.js` 的扫描口径（`import type` 不算依赖）。
8. 专属令牌：无。
