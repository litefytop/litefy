# 文档搜索对话框（app/components/docs-search-dialog.tsx）

做什么：文档搜索的重件核心——Orama 搜索客户端、结果行整形、页面树导航与索引预热；不直接被壳层引用，由 `docs-search.md` 的懒包装按需加载。

## 组合

- [command](../ui/components/command.md) — 使用其 `Command`、`CommandConfig`、`CommandItemConfig`
- [use-spin](../ui/utils/use-spin.md) — 使用其 `useSpin`
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`

## 步骤

- 层：界面域·壳层（随 `docs-search.tsx` 懒加载的搜索核心块）。
- `DocsSearchDialogCore`：接收 `DocsSearchDialogProps`（`open` / `onOpenChange` / `locale` / `tree?`），用 `useDocsSearch` 绑同一 `from`（`/${locale}/api/search`）与 `initOrama` 的 client；中文走 mandarin tokenizer，英文走 english。
- 预热入口 `warmDocsSearch(locale)`：模块级 `Map` 按 locale 去重，调 `createSearchClient(locale).search("")` 触发索引 JSON 拉取与内存库 `load`；结果丢弃、异常吞掉并从缓存移除以便重试。
- 结果行文案：标题与面包屑只按字号分主次（`text-sm` / `text-xs`），不写文字色——继承行色。行在 hover / 键盘高亮时整行转 `accent` 对（`bg-accent` + `text-accent-fg`），行内不写死 `text-foreground`。
- 性能约束：搜索索引进程内缓存——索引路由 `app/routes/search.ts`（`/:lang/api/search`），fumadocs `createFromSource` 禁止每请求现建，模块级缓存一次 JSON 串；改文档后 dev 需重启。生产 `ssr: false` 且 `/:lang/api/search` 进 prerender，线上为构建期静态 JSON 走 CDN。
- 查询口径：`createSearchClient` 给 `oramaStaticClient` 传 `search`——zh 用 `threshold: 0` + `tolerance: 0`，en 用 `threshold: 0`（按全词匹配，避免 OR 松散匹配把「选项」之类的短 heading 顶到「可选表格」前面）；`buildItems` 只保留 `page` 类型结果（每页一条页面级入口，heading / text 记录只参与匹配与分组、不进结果列表），按页面 url 去重并截到前 8 条。zh 索引的路由侧 `localeMap` search 口径只在服务端查询生效，静态客户端须自带同一口径。
- 初始内容 = 页面树导航：`DocsSearchDialogCore` 收可选 `tree?: Root`，`navItemsFromTree` 把树转分组配置——树顶散页归「页面 / Pages」组，顶层文件夹各自成组收直属页面（嵌套文件夹降一级展开，index 页挂组首），行 `value` 即页面 url。docs-shell 传 `navTree`；home-shell 不传，初始态是空的固定高度视口。
- 初始态与空态：无关键词展示页面树导航；有关键词无结果给「没有匹配的结果 / No results found」；加载中或索引未就绪不给空态文案——视口恒渲染，面板高度由皮肤固定。