# 文档搜索（app/components/docs-search.tsx）

做什么：文档搜索——侧栏搜索入口、顶栏搜索入口、搜索对话框与 Ctrl K 快捷键；搜索索引路由归 `app/routes/`，对话框外观由皮肤 Command 承担。

## 组合

- [cn](../ui/utils/cn.md) — 使用其 `cn`
- [command](../ui/components/command.md) — 使用其 `CommandItemConfig`
- [use-spin](../ui/utils/use-spin.md) — 使用其 `useSpin`

## 步骤

- 层：界面域·壳层——侧栏搜索入口、顶栏搜索入口、搜索对话框与 Ctrl K 快捷键；搜索索引路由归 `app/routes/`，对话框外观由皮肤 Command 承担。
- `DocsSearchTrigger` 三槽恒排：搜索图标、文字标签、键帽（`kbd` 工具类）。键帽挂 `pointer-coarse:hidden`（触屏无快捷键，恒隐）；文字标签默认任何断点显示。
- `compactOnMobile` prop：仅顶栏调用传入——文字标签与键帽 <sm 隐藏，按钮由调用方类收成 44×44 图标态（`max-sm:aspect-square max-sm:justify-center max-sm:px-0 sm:w-64`）；侧栏与抽屉不传，任何断点图标+文字完整。压缩态是消费方决策，不进键帽与触发器默认态。
- 文案随 `locale` 双语（aria-label 与 title 同步）；`useSearchHotkey` 全局监听 Ctrl/Cmd+K，输入件聚焦时不拦截（与浮导航同一约定）。
- 结果行文案：标题与面包屑只按字号分主次（`text-sm` / `text-xs`），**不写文字色**——一律继承行色。行在 hover / 键盘高亮时整行转 `accent` 对（`bg-accent` + `text-accent-fg`），行内写死 `text-foreground` 就不跟随，neon 夜档会变成白字压粉底（用户定 2026-12-11）。
- 性能约束：搜索索引进程内缓存——索引路由 `app/routes/search.ts`（`/:lang/api/search`）：fumadocs `createFromSource` 对全部文档跑分词（zh 的 mandarin 最重），**禁止每请求现建**——索引进程内缓存一次（模块级存 JSON 串），每个请求直接回包（用户定 2026-12-10：首搜秒级延迟的根因是 dev 下每请求现建索引；客户端 oramaStaticClient 自带内存缓存，二次搜索本来就快）。改文档后 dev 需重启才见新索引——缓存是进程级，不感知内容变化。生产 `ssr: false` 且 `/:lang/api/search` 进 prerender——线上是构建期产出的静态 JSON 走 CDN，不存在服务端预热一说（用户定 2026-12-11）。
- 性能约束：客户端首搜预热（用户定 2026-12-11）：客户端首搜等待 = 拉索引 JSON + `load()` 建内存库（zh 还要初始化 mandarin 分词器）；fumadocs 缓存 key 只看 `from`。`DocsSearchDialog` 恒挂载于两个壳层，挂载即后台预热——用与 hook 相同 `from`/`initOrama`/`locale` 的 client 调一次空查询 `search("")`，命中 fumadocs 模块级缓存把 fetch+load 填上，结果丢弃、失败静默（`.catch` 吞掉，不弹 UI）。预热不抢首屏：`requestIdleCallback` 兜底 setTimeout 触发。
- 初始内容 = 页面树导航（用户定 2026-12-16，shadcn 同款：初始态是导航不是搜索结果）：`DocsSearchDialog` 收可选 `tree?: Root`，`navItemsFromTree` 把树转分组配置——树顶散页归「页面 / Pages」组，顶层文件夹各自成组收直属页面（嵌套文件夹降一级展开，index 页挂组首），行 `value` 即页面 url（选中导航跳转）。docs-shell 传 `navTree`（含车道换算与颜色工具页）；home-shell 无树不传，初始态是空的固定高度视口。
- 初始态与空态（用户定 2026-12-16）：无关键词展示页面树导航；有关键词无结果时给「没有匹配的结果 / No results found」；加载中或索引未就绪时不给空态文案——视口恒渲染，面板高度由皮肤固定，不坍塌不跳变。
