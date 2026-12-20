# 文档搜索（app/components/docs-search.tsx）

做什么：文档搜索——侧栏搜索入口、顶栏搜索入口、搜索对话框与 Ctrl K 快捷键；搜索索引路由归 `app/routes/`，对话框外观由皮肤 Command 承担。

## 组合

- [cn](../ui/utils/cn.md) — 使用其 `cn`
- [command](../ui/components/command.md) — 使用其 `CommandItemConfig`
- [use-spin](../ui/utils/use-spin.md) — 使用其 `useSpin`

## 步骤

- 层：界面域·壳层。
- `DocsSearchTrigger` 三槽恒排：搜索图标、文字标签、键帽（`kbd` 工具类）。键帽挂 `pointer-coarse:hidden`；文字标签默认任何断点显示。
- `compactOnMobile`：仅顶栏调用传入——文字标签与键帽 <sm 隐藏，按钮由调用方类收成 44×44 图标态（`max-sm:aspect-square max-sm:justify-center max-sm:px-0 sm:w-64`）；侧栏与抽屉不传。
- 文案随 `locale` 双语（aria-label 与 title 同步）；`useSearchHotkey` 全局监听 Ctrl/Cmd+K，输入件聚焦时不拦截。
- 结果行文案：标题与面包屑只按字号分主次（`text-sm` / `text-xs`），不写文字色——继承行色。行在 hover / 键盘高亮时整行转 `accent` 对（`bg-accent` + `text-accent-fg`），行内不写死 `text-foreground`。
- 性能约束：搜索索引进程内缓存——索引路由 `app/routes/search.ts`（`/:lang/api/search`），fumadocs `createFromSource` 禁止每请求现建，模块级缓存一次 JSON 串；改文档后 dev 需重启。生产 `ssr: false` 且 `/:lang/api/search` 进 prerender，线上为构建期静态 JSON 走 CDN。
- 查询口径：`createSearchClient` 给 `oramaStaticClient` 传 `search`——zh 用 `threshold: 0` + `tolerance: 0`，en 用 `threshold: 0`（按全词匹配，避免 OR 松散匹配把「选项」之类的短 heading 顶到「可选表格」前面）；`buildItems` 只保留 `page` 类型结果（每页一条页面级入口，heading / text 记录只参与匹配与分组、不进结果列表），按页面 url 去重并截到前 8 条。zh 索引的路由侧 `localeMap` search 口径只在服务端查询生效，静态客户端须自带同一口径。
- 性能约束：客户端首搜预热——`DocsSearchDialog` 恒挂载于两个壳层，挂载即后台用同 `from` / `initOrama` / `locale` 的 client 调一次空查询 `search("")`，命中 fumadocs 模块级缓存；结果丢弃、失败静默（`.catch` 吞掉）；`requestIdleCallback` 兜底 setTimeout 触发。
- 初始内容 = 页面树导航：`DocsSearchDialog` 收可选 `tree?: Root`，`navItemsFromTree` 把树转分组配置——树顶散页归「页面 / Pages」组，顶层文件夹各自成组收直属页面（嵌套文件夹降一级展开，index 页挂组首），行 `value` 即页面 url。docs-shell 传 `navTree`；home-shell 不传，初始态是空的固定高度视口。
- 初始态与空态：无关键词展示页面树导航；有关键词无结果给「没有匹配的结果 / No results found」；加载中或索引未就绪不给空态文案——视口恒渲染，面板高度由皮肤固定。