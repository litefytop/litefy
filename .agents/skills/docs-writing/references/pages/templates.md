# 模板章节（content/docs/templates/）

- 范围：模板 = 常见场景的整页成品组合，shadcn blocks / astryx templates 同款呈现：画廊网格按场景分类，卡片点进全宽模板框（预览 / 源码 tab 占据整个内容区，不是文档正文里的 demo 框）。
- 侧栏单菜单（用户定 2026-11-29）：章节只有画廊一页，根 `_meta.ts` 的 `templates` folder 声明保留，但 page-trees 对单 index 页目录降级为 page 节点——侧栏只出「模板」一个菜单项，直达画廊，无折叠。
- 一页对：`index.mdx`（英文）+ `index.zh.mdx`（中文正本），中英同发登记 `sync.json`（slug `templates/index`）——mdx 文件只服务 llms 收录；站点渲染走 docs-view 特判（画廊页与详情页同款，绕开正文 article，宽度不受限——用户定 2026-11-29：模板页面宽度全放开），页头与画廊由 `TemplatesGallery` 自带（页头文案双语住组件）。
- 页面正文不写条款、不复述组件 API；源码真相源是 demo 文件，经 raw 注入展示，mdx 与组件都不复写代码。
- 画廊收录（与 `TEMPLATE_COPY` 一一对应，篇目正本 `app/lib/templates.ts`，结构与分类律见 `demo/templates.md`）：
  - 布局六案：bento-grid 卡片拼贴整页 / f-pattern F 型扫读文章页 / editorial 杂志专题（衬线大标题 + 双栏正文 + 拉引）/ swiss-grid 品牌色块规格网格 / hero-split 左文右图落地页 / center-stage 居中单焦点页
  - dashboard 数据看板：stat 数字卡行 + 最近活动 List
  - content 三案：article-list 文章列表（List 全套富槽位 `media` / `meta` / `heading` / `description` / `footer` / `time`，AI 生成端的可抄范例，整页场景而非组件变体展示位）/ download-list 发布资产（GitHub Releases 形态：`Disclosure variant="native"` 折叠 Assets 面板 + `List` 紧凑字段行——文件名链接靠左，sha256、复制、大小、时间同行，移动端卡片三行结构）/ app-gallery 应用商店网格（每格 Card(size=sm) 上部色块放图，背景是 `useDominantColor` 从图片算出的主色——canvas 采样、跨域污染退中性灰，hook 在 `@/ui/utils`，dependence 随模板自动解析；下载控件免费为 outline chip 包 text 按钮、付费为价格文本；网格层直接写 Tailwind class，不新增 Grid 组件）
  - settings 三案：settings 设置表单 / settings-panels 分节栏切面板 / appearance-panel 外观与动效面板（凹槽底顶栏条 + 打开态面板静态挂头像钮下方，主区占位衬托——面板内容接 useTheme / useMotionPreference / ColorSwatch 真实读写）
  - marketing：pricing 三档定价页（同构卡面，强调靠 Popular 徽标 + primary CTA）
  - auth：login 登录页
- 已删除的模板：confirm-delete、settings-dialog（弹窗交互态归 Dialog 组件 demo，不设页面模板）、app-admin（场景过窄且原分类错挂）；data-table 表格页模板已删（用户定 2026-12-01）——表格列表场景当前由筛选方案实验（`component/filter-lab`）承载，数据表格重建后再回组件 demo。
- 详情页不做 mdx：`/docs/templates/<slug>` 由 docs 路由特判渲染全宽模板框（蓝图见 `.agents/docs/blueprints/app/components/templates-detail.md`），双语由 `lang` 路由自答。
- llms：画廊页随 page-trees 自动进 `llms.txt`；详情页不进 llms 集合（site 特判视图），AI 源码面后续另补。
- check-doc-format 不扫本目录，格式由本规范约束。
