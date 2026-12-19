# 模板章节（content/docs/templates/）

- 模板 = 常见场景的整页成品组合（shadcn blocks / astryx templates 同款）：画廊网格按场景分类，卡片点进全宽模板框（预览 / 源码 tab 占满内容区，不是正文 demo 框）。
- 侧栏单菜单：章节只有画廊一页，根 `_meta.ts` 的 `templates` folder 声明保留，但 page-trees 对单 index 目录降级为 page 节点——侧栏只出「模板」一项，直达画廊，无折叠。
- 一页对：`index.mdx`（英文）+ `index.zh.mdx`（中文正本），中英同发登记 `sync.json`（slug `templates/index`）；mdx 只服务 llms 收录；站点渲染走 docs-view 特判（宽度不受限），页头与画廊由 `TemplatesGallery` 自带（文案双语住组件）。
- 页面正文不写条款、不复述组件 API；源码正本是 demo 文件，经 raw 注入展示。
- 画廊收录（与 `TEMPLATE_COPY` 一一对应，篇目正本 `app/lib/templates.ts`，结构与分类律见 `ui-docs/references/demo-templates.md`）：
  - 布局六案：bento-grid 卡片拼贴整页 / f-pattern F 型扫读文章页 / editorial 杂志专题（衬线大标题 + 双栏正文 + 拉引）/ swiss-grid 品牌色块规格网格 / hero-split 左文右图落地页 / center-stage 居中单焦点页
  - 侧栏三案：app-shell 折叠侧栏（常驻应用壳：品牌块 + 树形导航 + 尾部用户下拉菜单，窄屏收起由顶栏头像菜单接管）/ conversation-sidebar 会话条目侧栏（时间分组的 ConversationItem 历史行 + 当前会话 Chat 消息流，侧栏在流内开合）/ docked-sidebar 不折叠侧栏（折叠侧栏同款应用壳侧栏保持展开：品牌块 + TreeList 常显导航 + 尾部用户块常驻内容旁，窄屏上下堆叠不收起）
  - 看板三案：dashboard 数据看板（stat 数字卡行 + 最近活动 List）/ dashboard-analytics 分析看板 / dashboard-finance 财务看板
  - 表格一案：filter-table 筛选表格（临床工作台式筛选条 + 可折叠 More filters + 多列检验申请 DataTable + Pagination）
  - 内容三案：article-list 文章列表（List 全富槽位 `media` / `meta` / `heading` / `description` / `footer` / `time`，AI 生成端可抄范例）/ download-list 发布资产（GitHub Releases 形态：`Disclosure variant="native"` 折叠 Assets + `List` 紧凑字段行——文件名链接靠左，sha256、复制、大小、时间同行，移动端三行结构）/ app-gallery 应用商店网格（每格 Card(size=sm) 上部色块放图，背景是 `useDominantColor` 从图片算出的主色——canvas 采样、跨域污染退中性灰；下载控件免费为 outline chip 包 text 按钮、付费为价格文本；网格层直接写 Tailwind class，不新增 Grid 组件）
  - 设置四案：admin 后台管理（顶栏 + 纵向分节 + 成员 DataTable / 角色矩阵 / 审计日志）/ settings 设置表单 / settings-panels 分节栏切面板 / settings-dialog 桌面设置弹窗（压暗遮罩 + 带图标分节栏 + 分组偏好行，接 useTheme 与 useMotionPreference 真实读写）
  - 营销：pricing 三档定价页（同构卡面，强调靠 Popular 徽标 + primary CTA）
  - auth：login 登录页
- 已删除的模板：confirm-delete、app-admin、data-table（表格筛选场景由 `table/filter-table` 模板承载）。
- 详情页不做 mdx：`/docs/templates/<slug>` 由 docs 路由特判渲染全宽模板框（`blueprints/app/components/templates-detail.md`），双语由 `lang` 路由自答。
- llms：画廊页随 page-trees 自动进 `llms.txt`；详情页不进 llms 集合。
- `check-doc-format` 不扫本目录，格式由本规范约束。