# 文档页底部跳转块（app/components/docs-page-nav.tsx）

做什么：文档页底部跳转块——文档正文列末尾的上一页 / 下一页跳转块。

## 步骤

- 层：界面域·交互件——文档正文列末尾的上一页 / 下一页跳转块。壳与滚动模型归 `.agents/docs/blueprints/app/components/docs-shell.md`，正文归 `content/guide.md`，示例墙页归 `.agents/docs/blueprints/content/docs/overview.md`。
- 结构、点击拦截、图标与槽位全归库件 `PageNav`（`.agents/docs/blueprints/app/ui/components/page-nav.md`），本件取 `variant="button"`（页尾按钮型），观感全归皮肤（`.agents/docs/blueprints/app/ui/skins/page-nav.md`）；本件只做四件事：取邻页、拼车道内 href、给双语可访问名、交出跳转回调。
- 数据：只读 `pageTrees` 与 `findNeighbour(tree, url)`，`url` 取 `stripSchemePrefix(pathname)` 去尾斜杠；不复制标题、不另建顺序表。两侧都缺时整块不渲染。
- 车道：两侧 href 一律经 `toSchemeHref(pathname, item.url)`，留在当前方案车道，不回落到默认方案。
- 双语（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：方向词住文件开头 `labels` 字典（`nav` / `prev` / `next`），语言由 `current.startsWith("/zh")` 归一成键后索引 `labels[lang]`，不写 `labels.zh : labels.en` 三元。
- 可访问名：`ariaLabel` 传 `${t.prev}：${页名}` / `${t.next}：${页名}`，页名为非字符串（fumadocs 的 ReactNode 标题）时回落到纯方向词；视觉内不出现方向文字，方向由图标承担。
- 跳转：`onNavigate` 接 `useNavigate()`，目标即传回的 href；左键拦截与修饰键放行由库件负责，本件不重复判断。
- 排布：`className` 传 `not-typography mt-8 sm:mt-12`——本块在 `article.typography` 域内退出正文排版，外距归站点、不进库件；列宽随所在正文列（`article.typography` 的 `max-w-160`）同宽，不重复挂阅读列宽档。
- 键盘通路：`Ctrl+↑↓←→` 四键只在浮导航一处绑定（`.agents/docs/blueprints/app/components/docs-shell.md`），本件不重复监听——两处绑定会双触发。
