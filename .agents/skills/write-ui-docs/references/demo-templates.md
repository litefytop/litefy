# 场景模板 demo（app/demos/templates/）

- 落位：`app/demos/templates/<slug>/demo.tsx`，一模板一目录一文件，默认导出 `Demo`；demo-table 目录机制自动注册，机器零改动。
- 分类律：按用途单一维度，`TEMPLATE_CATEGORIES` 六类——`layout` 布局骨架、`dashboard` 数据看板、`content` 内容与目录、`settings` 设置与偏好、`marketing` 营销落地、`auth` 登录认证；不按交互形态设类。
- 篇目（文案正本在 `app/lib/templates.ts`）：
  - 布局七案：bento-grid（changelog 主题卡片拼贴整页）、f-pattern（通栏页头 + 左 8 列内容主列 + 右 4 列目录 / 相关阅读）、editorial（大字号衬线标题 + 不对称页头 + 双栏正文 + 无框拉引）、swiss-grid（品牌色 hero 块 + 编号等宽数字规格格 + 发丝分隔）、hero-split（左文右图 + primary / outline 双 CTA）、center-stage（居中单焦点卡 + 唯一 CTA）、app-shell（常驻侧栏壳：`Sidebar` 皮肤作侧栏容器，品牌块 + `Tree` 纵向导航 + 尾部用户块 = `Avatar` + 名称邮箱 + `DropdownMenu`（`data-variant="text"` 全宽触发，Account / Preferences / Sign out），右接内容面板；窄屏侧栏收起，顶栏换头像 pure-icon 触发同款菜单；category `layout`）
  - 看板四案：dashboard（stat 数字卡行 + 最近活动 List）、dashboard-analytics（时间范围分段 + 带迷你图的 stat 卡行 + DualAxes 主图 + Treemap 渠道构成）、dashboard-finance（三项财务 stat + Waterfall 收入桥 + 堆叠 Bar 月度构成）、admin（顶栏品牌 + 搜索 + 邀请钮，Tabs `orientation="vertical"` 作侧栏分节，成员页 = 筛选工具栏 + DataTable + Pagination，另有角色表与审计 List；category `dashboard`）
  - 内容：article-list、download-list、app-gallery（canvas 主色背景商品网格）
  - 设置：settings（纵向滚动分组偏好）、settings-panels（Tabs `orientation="vertical"`：line 纵向 tablist 作常驻分节栏、TabsContent 作右侧工作面板）、settings-dialog（桌面设置弹窗静态打开态：压暗遮罩叠占位应用页，顶栏标题随节切换，面板内 Tabs `orientation="vertical"` `variant="button"` 作左侧带图标分节栏，每节两三个分组块（组头 + 发丝线行容器），行带图标混排分段 / 下拉 / 开关 / kbd，接 useTheme 与 useMotionPreference 真实读写，其余挂本地状态；不放搜索框与个人段；category `settings`、thumb `page`）
  - 营销：pricing（三档价格卡、中档强调）；登录：login
- 布局资产化律：布局资产 = 场景模板的 `layout` 分类，无组件层、无注册表、无文档页义务——页面级结构不抽组件，章法由审定成品承担：AI 生成页面从模板库（`TEMPLATE_COPY` 为清单）选取参照或整体复制改内容，禁自创页面结构；新布局先按本蓝图与整页律建模板（施工前补篇目登记）。布局模板内部用 token 角色类（`bg-background` / `text-foreground` / `border-frame` / `border-border` / `shadow-block`）与语义标签（header / section / aside / footer），与 scheme 正交；七案各占一种结构原型（bento 横向拼贴、f-pattern 纵向阅读纵深、editorial 不对称杂志流、swiss-grid 色块规格网格、hero-split 左文右图、center-stage 居中单焦点、app-shell 左栏壳），新布局逐案增设。
- 不进示例墙：example-wall 只收 `basic.tsx`；模板 demo 固定 `demo.tsx`，总览页保持组件示例墙。
- 整页律：demo 是「页」不是片段——根为响应式全宽画布（`w-full`、`min-h-[36rem]`），宽屏占满、窄档呈真移动端布局，只做大小适配不改布局方向；页内不放站点级导航条（品牌 + NavBar），页面感由场景自身标题与分区承担。
- 内容律：状态内聚——假数据与真实接线内置（主题段控直挂 useTheme 真实读写），不配受控回显文字；设置类场景不放输入框（个人段整段删除），控件按语义混排（分段、下拉、滑块、开关各归其位），不整页只用开关；无实际行为的元素不做可交互伪装——展示性 chip 用 `span` + `chip` 类（配色串自答），不套 button；demo 文案英文，`demo-format` 其余条款照用。
- 涨跌色律：有涨跌语义的图元一律走语义色、不跟主题主色——stat 迷你图不标文字，用 `tone="trend"`：折线按全部点最小二乘斜率取 `success-independent` / `destructive-independent`，面积与柱取 `success` / `destructive`，柱逐根对比前一柱；差额文字用可读前景档（上行 `success-independent`、下行 `destructive-independent`）；瀑布图首段按变化 0 记成功，末段按相对首段涨跌，增量按正负，柱色由皮肤答（`success` / `destructive`），图上只标变动值、合计柱不标，悬停读数显示当前值；「下降是利好」的指标（延迟、净烧钱）不进按方向着色的看板。
- 组合律：只组合已发布组件与 utils，遵守 `usage.md`（组件优先、成品与零件二选一、语义 token、44px 命中区、纯图标 aria-label）；交互件零原生——`button` / `input` / `select` / `textarea` 一律走 `app/ui/skins` 封装或导出类串（`buttonVariants`、共享 `chip` 类），禁手写交互件、手贴 hover / press / 选中态类；可点击标签用「text 按钮帧 + `chip` 槽位 span」；不引入模板专有新组件或新样式件，缺口另立组件任务。
- 交互件正解律：分节导航 / 面板切换用 Tabs `orientation="vertical"`（禁手写按钮列叠选中态）；行内复制钮用 Button `data-variant="text"` 承图标；展示性标签用 `span` + `chip` + 配色串；门禁 `scripts/check-native-interactive.mjs` 扫业务层强制，命中即 `types:check` 失败，改动后必须跑、报错当场清零。
- 画布根豁免：整页 demo 的模拟视口根是模板形态的一部分，不受组件 demo「内容居中」「根容器强制居中令牌」约束（demo-format 容器节扫描面是组件 demo 两级目录，模板三级落位不在其内）。