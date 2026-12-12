# 模板框（app/components/templates-detail.tsx）

- 职责：单模板的全宽详情视图——「像一个占据全页面的 tab」，不是文档正文里的 demo 框（用户定 2026-11-29）。
- 挂载：docs 路由特判 `/docs/templates/<slug>`（docs-view 内与 overview 特判同款，绕开正文 article 列宽），容器不设最大宽——有多少占多少（用户定 2026-11-29）；不进 llms。
- 结构：顶部返回画廊链接 + 标题 + 一句话 + CLI 拉取命令行；下方模板框 = 预览 / 源码 tab（站点 Tabs，默认预览，页签居中，样式对齐 ComponentPreview 惯例）。
- 返回链接：`← 返回模板` 回到画廊并透传卡片带来的 `?category=`（按 `TEMPLATE_CATEGORIES` 校验，只带合法值，缺省不带参），返回后画廊分类不变（用户定 2026-12-12：分类是 URL 状态，返回不重置）；链接经 `toSchemeHref` 保留风格车道前缀。
- CLI 拉取：标题区一行等宽命令 `npx litefy add templates/<slug>`，复制按钮是图标按钮（text 变体 + Copy / Check 图标 + aria-label，docs-codeblock 同款）——命令行 `whitespace-nowrap` + `min-w-0 truncate`（用户定 2026-12-02：窄屏省略不折行，禁止 `flex-wrap` 把复制按钮挤到独立行），复制即得全文；模板是整页成品，拉取即得全部，不展示组成组件清单（用户定 2026-11-29）。
- 延期项：playground 式实时调参预览（props 面板驱动 demo 状态，astryx playground 同款）暂不实施，另立任务。
- 预览态：整页 demo 挂响应式全宽画布（`w-full`，随容器铺满，窄屏为真移动端布局）；画布容器不加内边距（用户定 2026-12-02：页面横向间距由 demo 自己的页面壳 `px-4`（对齐 GitHub container）提供，画布禁止再叠一层 p-4）；`DemoFitBox fit="auto"` 兜底防意外溢出，不出滚动条。
- 源码态：`CodeStage` 渲染 raw 注入的 demo 全文（lang tsx），点开才加载。
- 双语（`site/shell/i18n.md` 第 8 条）：文案与卡序同源 `app/lib/templates.ts`，语言取路由归一成 `"zh" | "en"` 键后索引——页头标签住文件开头 `LABELS` 字典 `LABELS[lang]`，模板标题 / 一句话读 `copy.title[lang]` / `copy.desc[lang]`，不写 `zh ? x.zh : x.en` 语言三元；slug 不存在时整段不渲染（docs-view 兜底走未知路径逻辑）。
