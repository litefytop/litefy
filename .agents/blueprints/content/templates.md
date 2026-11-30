# 模板章节（content/docs/templates/）

- 域：内容域。模板 = 常见场景的整页成品组合，shadcn blocks / astryx templates 同款呈现：画廊网格按场景分类，卡片点进全宽模板框（预览 / 源码 tab 占据整个内容区，不是文档正文里的 demo 框）。
- 侧栏单菜单（用户定 2026-11-29）：章节只有画廊一页，根 `_meta.ts` 的 `templates` folder 声明保留，但 page-trees 对单 index 页目录降级为 page 节点——侧栏只出「模板」一个菜单项，直达画廊，无折叠。
- 一页对：`index.mdx`（英文）+ `index.zh.mdx`（中文正本），中英同发登记 `sync.json`（slug `templates/index`）——mdx 文件只服务 llms 收录；站点渲染走 docs-view 特判（画廊页与详情页同款，绕开正文 article，宽度不受限——用户定 2026-11-29：模板页面宽度全放开），页头与画廊由 `TemplatesGallery` 自带（页头文案双语住组件）。
- 页面正文不写条款、不复述组件 API；源码真相源是 demo 文件，经 raw 注入展示，mdx 与组件都不复写代码。
- 画廊收录（与 demo 一一对应，用户定 2026-11-29：暂不新增模板 demo；appearance-panel 改为外观与动效面板、归类工具——用户定 2026-11-29）：appearance-panel 外观与动效面板（工具）/ data-table 表格页（表格）/ settings 设置页（设置）/ confirm-delete 危险确认（弹窗）/ login 登录页（登录）；后续模板按需求追加。
- 详情页不做 mdx：`/docs/templates/<slug>` 由 docs 路由特判渲染全宽模板框（蓝图见 `site/widgets/templates-detail.md`），双语由 `lang` 路由自答。
- llms：画廊页随 page-trees 自动进 `llms.txt`；详情页不进 llms 集合（site 特判视图），AI 源码面后续另补。
- check-doc-format 不扫本目录，格式由本蓝图约束。
