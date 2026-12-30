# 站点日志

只记文档站自身的变更：页面、路由、壳层、导航、站点样式与构建接线。组件与方案源码归组件日志 `changelog/ui.md`，CLI 归 `changelog/cli.md`，施工前的目标态归 `.agents/blueprints/`。最新在最上，按日期小节，只写已经做完的事，不写计划与待办。跨年后把旧年小节原样移入 `changelog/site/<year>.md`，只迁不删；不按文件个数轮替。

## 2026-12-30

- 四套方案标题阶梯收编 `:root`、原子 `text-h*` 工具类退役（组件轨 0.22.0）后，站点消费同步切组合角色类：flat / neon showcase 页 HEADLINE 改 `typo-h2`，模板 demo 约定参考稿同步；新增 `combobox-virtual` demo（500 选项面板虚拟滚动）；table / listbox / combobox / conversation-item 文档页随组件能力更新（虚拟滚动、键入唤起面板、当前项竖条内收防贴边）。

## 2026-12-27

- 菜单示例补第二个二级菜单入口（用户定 2026-12-27）：`menu/basic` 的 Account 分组在 `Preferences` 后加 `Privacy` 子菜单（Blocked / Visibility），`promptbar/basic` 的模型菜单给 `Claude Opus 4` 也挂思考强度子菜单（Thinking off / Extended thinking），两处示例各有 2 个带子菜单的项，便于对照验证多子菜单悬停切换；新增 `tests/menu-submenu-switch.test.tsx` 回归测试，断言悬停另一个带子菜单的项时子面板内容随之切换。

## 2026-12-26

- 首页预设风格卡翻页控件换形（用户定 2026-12-26）：中间 `1 / 3` 页码计数改为居中一组指示点（当前页胶囊条 `bg-primary`、其余圆点 `bg-track-line`，点击直达、`aria-current` 标记当前，组带无障碍标签）；左右箭头按钮一并撤掉（原先把图标放在 children 里，骨架按「有文字、无图标」发射 `data-icon-reserve`，`pure-icon` 未命中导致 SVG 被压成 0 宽而不可见；指示点已覆盖翻页，不再保留）。翻页由指示点点击、触摸手势与 6s 自动播放承担。蓝图 `style-switch-card` 同步。
- neo-brutalist 展示页 hero / 页脚的次级文字改回继承 `muted-fg`（黑色），撤掉 `typo-secondary`：`typo-secondary` 是 `bg-background` 深色画布上的浅灰次级墨，而 hero 与页脚落在保持 lime-300 的 `bg-muted` 面上，夜间会被 `--typo-secondary-color-dark` 染成浅灰而看不清；仅改 neo 车道本页，不影响其他风格 hero。蓝图 `neo-showcase` 同步。
- 排版颜色统一跟随父容器（用户定 2026-12-26）：`typo-secondary` 改为 `color: inherit`，`typo-body` / `typo-quote` 不再强制前景色，四案 CSS 删除 `--typo-secondary-color*` 令牌；容器自己用 `text-foreground`（画布）或 `text-muted-fg`（实际 `muted` 面）定墨，不再为次级文字另设颜色。蓝图 `typography` / `elevation` / 四案 `design.md` 同步。
- 首页预设风格卡新野兽派描述同步夜间翡翠绿：文案改为「夜档画布反转深色、次级面换翡翠绿，亮色只留玫红 CTA 与亮黄悬停」。`style-templates.ts` 同步。
- 外观面板风格列表四格色卡改随当前主题显示日 / 夜档（`system` 跟系统），夜间不再误显白底青柠；预设车道的色卡值改由 `scripts/sync-scheme-identities.mjs` 从四案 `design.md` YAML 生成 `app/lib/scheme-identities.gen.ts`，`style-templates.ts` 不再手抄第二份色值（原先 neo 的日档 background 也与 `design.md` 漂移），`--check` 并入 `types:check`。

## 2026-12-20

- 外观面板 mono 字体选项补汉字回退（用户定 2026-12-20）：JetBrains Mono / Consolas 两档选项在 `monospace` 泛型前插入 `PingFang SC` / `Microsoft YaHei` / `Noto Sans SC`，自定义样式下 mono 声音控件里的中文不再落到宋体类默认等宽字体；neo / neon 展示页头部 More 触发钮的 `classNames.more` 去掉四个 `!`（`cn` 冲突登记后普通覆盖即生效），展示页标签文案回归原子组合。
- 幕布点击关闭修正（用户反馈 2026-12-20）：Dialog / Drawer / Image 缩放视图的幕布关闭改为「按下与松开都落在幕布」才触发——内容里按下（如选中文字）拖到幕布松开、幕布按下拖回面板松开都不再误关，幕布上完整点击仍即关；`backdrop-click.test.tsx` 锁定三类场景。
- 搜索口径收紧（用户定 2026-12-20）：不索引正文（路由索回 title + description + heading，体积回 2.4MB 档），`buildItems` 只保留 `page` 结果并截到前 8 条——每页一条页面级入口，不再列 heading / 正文碎片，搜「可选表格」首条即 Table 页面；查询阈值（zh `threshold: 0` + `tolerance: 0`、en `threshold: 0`）与「可选表格」小节名保留。
- 搜索修正（用户反馈 2026-12-20）：`component/table` 的「行选择」小节更名为「可选表格」，搜索该词时首条结果即 Table 页与同名小节；索引路由把每页正文并成单条文本记录参与匹配（正文里的 `selectable` 等词也能命中，仍旧只展示 page / heading 结果不列碎片），`docs-search` 静态客户端补传查询口径（zh `threshold: 0` + `tolerance: 0`，en `threshold: 0`），不再出现查「可选表格」满屏「选项」heading、点进 use-chart-palette 的情况；两份搜索蓝图同步。
- 表格补行选择示例与文档（用户定 2026-12-20）：新增 `app/demos/table/selectable.tsx`（`selectable` + 受控 `selectedKeys`，`rowKey` 取 title，表头全选与行原生复选框，表格下方回显已选数）；`component/table` 中文正本加「行选择」小节与 `selectable` / `selectedKeys` / `defaultSelectedKeys` / `onSelectionChange`、`classNames.selection`、`[data-selected]` 条目，`table` 移出 `sync.json` 待英文补齐；`demo-conventions.md` 与 CLI skill `references/data.md` 同步行选择口径。
- 校验示例补非法值说明（用户定 2026-12-20）：`input` / `password` / `textarea` / `select` / `multi-select` / `cascader` 的 `error.tsx` 通过 `description` 写明各自非法条件（邮箱格式不合法 / 少于 8 位 / 少于 20 字 / 选 Svelte / 超过 2 项 / 选 San Francisco），`demo-conventions.md` 同步要求。
- 字段校验示例改为交互式（用户定 2026-12-20）：`input` / `password` / `textarea` / `select` / `multi-select` / `cascader` 的 `error.tsx` 不再把 `invalid` 写死，初始给合法值显示正常态，输入不合法值（邮箱格式 / 少于 8 位 / 少于 20 字）或选择不可用项（Select 选 Svelte、MultiSelect 超过 2 项、Cascader 选 San Francisco）时才报错、改回合法值即清除；`demo-conventions.md` 的错误态口径同步改写。
- 字段控件补全扁平变体示例（用户定 2026-12-20）：为输入框 / 密码框 / 文本域 / 数字域 / 选择器 / 原生选择器 / 多选 / 级联 / 日期 / 日期时间 / 组合框 / 字段外壳补 `flat.tsx` 单实例 `variant="flat"` 示例，中英文档页在 basic 后挂「扁平 / Flat」小节（`*-flat`），`demo-conventions.md` 增补扁平变体条目与各组件当前口径。
- 文档与 AI 技能补扁平字段变体与触发钮类名口径（用户定 2026-12-20）：`component/field`、`component/select` 中英页新增 `variant` 行（`flat` 去圆角 / 描边 / 默认背景，其余字段控件同档），`component/select` 的 `className` 说明改为作用于触发钮、外壳宽度走 `classNames.field`；CLI skill `references/forms.md` 补所有字段控件的 `variant="flat"` 条目与 Select / DropdownSelect 的 `className` 落点说明，`appearance.md` 把 `variant` 列入允许的外观入口。
- DataTable 去掉内置工具栏（用户定 2026-12-20）：删除 `toolbar` / `toolbarExtra` 与列显隐面板（含 `columnsButton` / `columnsPanel` / `columnsRow` / `columnsRowLabel` / `columnsLabel` 槽位与文案、`TableGrid` 的 `toolbar` 槽）——表格只出表格，筛选条、列选择器与动作钮作为兄弟节点外置在表格上方，同表格页模板；`visibleColumns` / `columnOrder` 保留为纯配置 props，受控的 `default*` / `on*Change` 随面板一并移除；`data-table/filter` demo 把 FilterCombobox 挪到表格上方的外置换行筛选条，AI 技能 `references/data.md` 改为会外置自组筛选条的口径，密度相关说明同步去掉表格工具栏。

## 2026-12-19

- Density 文档示例改名以进总览（用户定 2026-12-19）：`app/demos/density/compare.tsx` 更名为 `basic.tsx`，`utility/density` 中英预览名同步改 `density-basic`——总览墙只收各 demo 目录的 `basic.tsx`，此前密度页没有默认示例，总览里缺这张卡片。
- 计量器 / 进度条文档改述语义图形填充档（用户定 2026-12-19）：`component/meter` 中文正本说明填充色取 `--<status>-fill`（日 400 / 夜 500，实色不走渐变）并把轨道改称 `bg-track`，`component/progress` 中文正本三态描述改为语义图形填充档；两 slug 移出 `content/docs/sync.json` 待英文补齐。
- `TreeList` 文档补示例与互链（用户定 2026-12-19）：新增 `tree-list/panel` 侧栏导航示例（`w-64` 次要底色面板 + 分组、子项与 `chip` 徽标），`TreeList` 双语页增「侧栏导航」小节，`Tree` 双语页补「不折叠」小节指向 `TreeList`。
- 模板库新增「浮动标签筛选表格」（filter-table-floating）并修折叠面板焦点环（用户定 2026-12-19）：筛选表格高级筛选面板加 `-mx-2` 与内容 `px-2 pb-2`，左右与底部各留 8px 防止焦点环被裁并补下间距；新增 `filter-table-floating` 同构模板，表单字段改用 `labelPlacement="floating"`、去掉输入占位，表单 `gap-2` 配面板 `px-2 py-2` 保持 16px 上下间距，数据 / 筛选 / 表格 / 分页与 filter-table 一致；`templates.ts`、`demo-templates.md`、CLI skill `templates.md` / `usage.md` 登记，冒烟测试增补浮动标签用例。
- 新增 `TreeList` 常显树列表组件并接入不折叠侧栏（用户定 2026-12-19）：无折叠状态的层级导航列表——分组标题为静态 `<div>`（`data-value` / `aria-disabled`）下方直接渲染常显子项，叶子支持 `href` 链接与 `onValueChange` 按钮两态、`value` 标记当前项（`data-active`，链接发 `aria-current="page"`）、`disabled` 走禁用行；皮肤复用 `Tree` 皮肤导出的行 / 叶子 / 禁用 / 标签 / 图标 / 列表类串，`Tree` 骨架保持不动；新增蓝图、双语文档（登记 `sync.json`）、`tree-list/basic` 与 `tree-list/disabled` 示例、`navigation.md` 技能条目与 `tree-list` 单测，`docked-sidebar` 模板的侧栏导航改用 `TreeList` 真正不折叠。
- 「筛选表格」常用筛选行改为四列网格（用户定 2026-12-19）：Patient / Status / Department 与面板内高级字段共用同一套 `grid-cols-4 gap-4` 轨道，上下列对齐；最后一格 `justify-end self-end` 放 Reset / Search 按钮。
- 「筛选表格」表单间距统一（用户定 2026-12-19）：折叠面板外的 Patient / Status / Department 与面板内高级字段共用 `gap-4` 间距与等宽弹性列，表单纵向间距不再叠加 `gap-3` + `pt-4`，展开后各字段上下间距一致。
- 模板分类重整（用户定 2026-12-19）：`TEMPLATE_CATEGORIES` 扩为九档（新增 `sidebar` 侧栏、`table` 表格）；布局类只留六个纯布局页（bento-grid / f-pattern / editorial / swiss-grid / hero-split / center-stage），app-shell 移入侧栏并更名「折叠侧栏」，filter-table 移入表格，admin 归设置；侧栏类补「会话条目侧栏」（conversation-sidebar：`Sidebar` + 时间分组 `ConversationItem` + New chat，右接 `Chat` 当前会话流）与「不折叠侧栏」（docked-sidebar：折叠侧栏同款应用壳侧栏保持展开——品牌块 + `TreeList` 常显导航 + 尾部用户块常驻内容旁，窄屏上下堆叠而不收起），篇目登记 `app/lib/templates.ts`、CLI registry，`demo-templates.md` / `write-docs/pages/templates.md` / CLI skill `templates.md` / `usage.md` 同步，`template-demos-smoke` 增补两案断言。
- 「筛选表格」反向折叠与表单连续（用户定 2026-12-19）：`Collapse reverse` 改为面板在触发器之前——收起时触发器紧跟常用筛选条，展开时面板在原位撑开、触发器落到面板底部；高级筛选块去掉顶部分隔线，Patient 搜索补 `Patient` 顶标签并保留 `Search patient` 占位，`demo-templates.md` / CLI skill `templates.md`、`usage.md` 同步，冒烟测试改验触发器位于面板之后与 Patient 标签。
- 「筛选表格」模板表格列与筛选项对齐（用户定 2026-12-19）：恢复 Sex 列并按 kit 表结构扩为 Accession / Patient / Sex / Type / Panel / Department / Specimen / Priority / Requested / Doctor / Reviewer / Status / Actions 多列表格（窄容器横向滚动），移除无对应列的 Category 筛选；首个输入框收窄为 Patient 搜索（仅按患者姓名过滤），卡片内边距统一 16px、表体 12px 字号，`demo-templates.md` 与 CLI skill 的 `templates.md` / `usage.md` 同步，冒烟测试改为按患者姓名查询。
- 「筛选表格」模板视觉与交互修订（用户定 2026-12-19）：表格区补上与卡片一致的左右内距（`px-4 md:px-6`）、单元格首尾列去内距对齐内容边、去掉静态行悬停底色，移除 Sex 列并重排列宽让六列留出横向呼吸；More filters 改用 `Collapse reverse` 反向折叠（箭头前置紧跟文案、无悬停染色），`demo-templates.md` 与 CLI skill 的 `templates.md` / `usage.md` 同步，`template-demos-smoke` 增补反向折叠与无 hover 断言。
- 「筛选表格」模板按临床工作台重做（用户定 2026-12-19）：参照 mytechfolio 的 LIS 工作站与组件库，demo 改为检验申请场景——单卡容器内顶部紧凑常用筛选条（带搜索图标的 Input + 顶标签 Status / Department + Reset / Search），More filters 折叠区展开为四列顶标签表单（Patient type / Sex / Specimen / Priority / Category / Requested after / Ordering doctor / Reviewer），下方检验单表格带状态语义 `chip`、View / Reprint 文字操作与底栏计数 + `Pagination` 分页（每页 5 条，14 条样例可翻 3 页，筛选 / 重置回到第一页）；模板简介与 parts 补 Pagination，`demo-templates.md`、CLI skill 的 `templates.md` / `usage.md` 同步，`template-demos-smoke` 改验首屏 5 行、折叠、查询与重置。
- 指南页图文改版（用户定 2026-12-19）：介绍 / 安装 / 图标库 / 智能体接入四页中文正本从连续长文改为 hero + 卡片栅格 + 步骤条 + 图示的版式；动画与系统设置内容不多，恢复原平铺正文（表格式偏好说明，不用指南版式件，`motion` 留在双语同步白名单）；新增 MDX 指南版式件 `GuideHero`、`GuideCards`、`GuideSteps`（复用皮肤 `Steps`）、`GuideQuickStart`（单列平铺，下方复用皮肤 `Steps`）、`GuideCommands`、`LayerDiagram`（`app/components/`，`PackageManagerCard` 补可选 `className`），蓝图与 `mdx.md` 同步；介绍页不放四套风格方案画廊，第二节标题为「为什么选择源码分发」（Litefy 本身是组件库，区别在分发方式）；图标库只留 hero + 预览；安装页「环境要求」放第一节且不写上游更新，「自定义风格」收为三步 `GuideSteps`（主题编辑器调整预览 → 复制预设码 / 导出 Prompt → `style --preset` 导入），去掉语义参数卡与命令行覆盖示例；智能体接入页文件清单改平铺地址列表（逐个可点击直达原文），设计语言文件改 `<DesignDocs />` 直出当前车道 design.md 完整地址链接（去按钮样式），删掉消费规则节；`write-docs` 的 `guide.md` 规范改写为图文版式口径，四个 slug（`agents` / `icons` / `index` / `installation`）移出 `content/docs/sync.json` 待英文补齐。
- 智能体接入页 design.md 不再页内预览（用户定 2026-12-19）：DesignDocs 改为新窗口打开当前车道 /r/app/ui/schemes/<方案目录>/design.md 原文的链接按钮（不随编辑热更、也省掉大文件分片）；source.tsx 删除失去消费方的 CodeSource 与 schemes/*/design.md 源码 glob，蓝图同步。
- 模板库新增「筛选表格」（filter-table，dashboard 类）：单卡容器把上方可折叠查询表单与下方结果表包成一体——常用字段按 4 列顶标签网格常显，非常用字段折进 `Collapse variant="borderless"` 的 More filters，底部 Reset / Search 动作，表格去自身边框、背景与阴影融入卡片；查询 / 重置真实过滤 10 条订单并带空态与结果计数。篇目登记进 `app/lib/templates.ts` 与 CLI registry，`ui-docs` 的 `demo-templates.md`、CLI skill 的 `templates.md` / `usage.md` 同步，`template-demos-smoke` 增补折叠、查询与重置断言。
- 代码块改构建期预高亮（用户定 2026-12-19）：新增 Vite 插件 `scripts/highlight-plugin.ts` 拦截 `?highlight` 查询，对 demo 源码与 `app/ui` 文件在构建期用 shiki 产出 `{ code, html, lang }` 分片；`docs-codeblock.tsx` 删去浏览器端 shiki 与三态切换（加载中 → 裸 pre → 高亮），改由 `CodeStage` 直接渲染预高亮 HTML、`LazyCodeStage` 空窗占 4:3 框取分片；component-preview / templates-detail / source 三处源码面板接入，`app/lib/highlight-code.ts` 管分片类型与装载缓存；客户端不再打进 shiki 及其语言包。
- Segment 纯文字只留等宽（用户定 2026-12-19）：删去按内容宽方案——`app/demos/segment/text-fit.tsx` 删除，`component/segment` 中文页撤「纯文字按内容宽」节、「纯文字等宽」节改名「纯文字」，`demo-conventions.md` segment 条目同步只留 `text-equal`。
- Density 文档页与示例（用户定 2026-12-19）：新增 `utility/density`（中英同步、登记 `sync.json`，`_meta.ts` 条目 Density 密度）挂 `density/density-compare`（两张 `card` 并排 Standard / Compact）与 `density/density-restore`（紧凑卡内嵌 `density-regular` 标准块）；`segment/text-compact` 迁出 segment（密度归容器不归 Segment），`component/segment` 中文页删去紧凑容器节、`demo-conventions.md` 改记 density 与 segment 两条。
- Segment 纯文字方案示例（用户定 2026-12-19）：`app/demos/segment/` 新增 `text-equal.tsx`（All / In progress / Completed 等宽）、`text-fit.tsx`（同组 `auto-cols-max` 按内容宽）、`text-compact.tsx`（Day / Week / Month 外套 `density-compact`）；`component/segment` 中文正本补三节预览与 API 表（`label` 可选、新增 `icon`、`data-pure-icon` 数据属性），并移出 `content/docs/sync.json` 待英文补齐；`write-ui-docs` 的 `demo-conventions.md` segment 条目与 CLI skill `references/actions.md` 的 Segment 用法同步三档与宽度口径。
- 文档标题去括号（用户定 2026-12-19）：`component/data-table-filter` 的 `### TableTexts（面板消费的键）` 与 `utils/use-floating-panel` 的「浮动定位（data-float-*）」中英标题改为纯名称，TOC 不再出现括号注释；`write-docs` 的 `doc-format.md` 补「标题不带括号」规则，`scripts/check-doc-format.mjs` 增加全量 mdx 标题括号门禁。
- 首页与文档页搜索首屏后后台预热（用户定 2026-12-19）：搜索对话框重件（Orama、中文分词器、fumadocs 客户端）从 `docs-search.tsx` 拆到 `docs-search-dialog.tsx` 并按动态分块加载，首屏包不再携带搜索运行时（`shell-header` 分块约 164 KB → 6 KB）；挂载后在首屏结束（`load` 后双 rAF + `requestIdleCallback`，2.5s / 1.5s 双重超时兜底）静默预载对话框块并预热搜索索引，打开对话框零加载、输入即出结果；预热前悬浮 / 聚焦入口或直接打开（含 Ctrl K）立即触发同一预热 Promise，失败清缓存可重试；蓝图补 `docs-search-dialog.md` 并更新 `docs-search.md`。

## 2026-12-18

- Chat 文档补时间戳槽（用户定 2026-12-18）：`ChatMessage.time` 在名字行次位渲染，`classNames` 新增 `header` / `time` 槽，`component/chat` 中英同步，用法说明 `references/data.md` 同步，`chat/basic` 示例补时间。
- Toast 示例精简为七钮两行（用户定 2026-12-18）：删去 `Long message`（与长串观感差异小），保留 `Long token` 演示长内容；按钮排成上行成功 / 错误 / 警告 / 信息四枚、下行可关闭 / 长串 / promise 三枚，`ui-docs` 的 toast 口径同步。
- Toast 示例补长内容（用户定 2026-12-18）：`toast/basic` 增加 `Long message` 与 `Long token` 两钮，分别演示长句静置单行省略 / 悬停展开或固定后换行全文，以及无空格长 URL 的断行；`ui-docs` 的 toast 口径同步为八钮。
- Toast 文档同步固定态与倒计时条（用户定 2026-12-18）：`component/toast` 中英同步更新 `content`、`classNames` / `styles`（新增 `progress` 槽）、键盘交互（卡片可聚焦，Enter / Space 切换固定）与数据属性（`data-tapped` 改为固定语义、新增 `data-progress`），`visibleToasts` 注明固定的不占名额。
- 用法说明补表格页宽度规则（用户定 2026-12-18）：含表格的页面均不限宽、不走 `max-w-[40em]` 阅读列（即使页面其余内容是正文），表格尽可能占满宽度避免滚动；`usage.md` `Page Width`、`SKILL.md`、`references/data.md` / `templates.md` 与 `references/feedback.md` 的 Toast 用法同步。

## 2026-12-17

- 字段控件补错误态示例（用户定 2026-12-17）：input / textarea / password / select / multi-select / cascader 各加一个 `error.tsx`（单实例 `invalid` + `error`，直接展示控件自带的错误行与标红），中英文档在「校验 / Validation」小节挂载；`demo-conventions.md` 新增 error demo 规则与口径；随 CLI 分发的技能 `SKILL.md` / `usage.md` / `references/forms.md` 明确控件自带 label、description 与错误行，不得外部另配标签或错误文案，除非开发者明确要求自定义排版。

- Segment 示例补标签（用户定 2026-12-17）：`basic` / `variants` / `disabled` 三个 demo 在分段控件上方加 `Font size` 标签，维持 44px 命中区高度与窄条目宽度，`ui-docs` 的 segment 口径同步。
- Segment 示例换场景（用户定 2026-12-17）：原先 List / Grid / Table 视图切换改为选择常用字号（12 / 14 / 16 / 18，`aria-label="Font size"`），`basic` / `variants` / `disabled` 三件同步换选项并补组级无障碍名；`ui-docs` 的 `demo-conventions.md` 补 segment 当前口径条目。
- flat-minimal 次要背景再提亮到 sky-50 `oklch(97.7% 0.013 236.62)`（用户定 2026-12-17）：模板卡色卡 identity 与设计语言 YAML 同步，hover 档保持 `oklch(89% 0.035 236)` 不变。

- flat-minimal 配色回归蓝色口径（用户定 2026-12-17）：展示页与模板卡文案恢复蓝白表面 / 深天蓝品牌表述，色卡 identity 同步为提亮后的次要背景 `oklch(96.8% 0.014 236)` 与收敛后的悬停档 `oklch(89% 0.035 236)`（配色改版详情归 `changelog/ui.md`）。

- flat-minimal 展示页与模板卡文案改医疗青配色口径：白画布、浅青表面、深医疗青品牌，暗档亮青配深字；`style-templates.ts` 的方案说明与色卡 identity 同步新令牌（配色改版归 `changelog/ui.md`）。

- 设计语言补全（用户定 2026-12-17）：四份方案 `app/ui/schemes/*/design.md` 改为英文自包含正文，统一骨架 `How to use this file` / `Overview` / `Colors` / `Typography` / `Layout` / `Elevation & Depth` / `Motion` / `Shapes` / `Decoration` / `Components` / `Do / Don't`；原转引内部蓝图的宽度六车道、命中区与无障碍下限、通用外观律、排版 / 动效 / 装饰律、轨道车道与三层色配对全部内联，删净 `.agents/` 等消费方不存在的路径，组件类串指向已装皮肤文件；`neon-gradient` 正文按同一骨架重排，其余三案正文由中文改英文。技能 `SKILL.md` / `usage.md` 与 `litefy prompt` 列出 `design.md` 节索引，自定义预设 `design.md` 附 minimal 语法正文；新增蓝图 `app/ui/schemes/design.md` 固定该契约，`new-scheme` 技能同步改写。同日将内部 `.agents/skills/` 与 `.agents/docs/blueprints/` 全部压缩一轮（示例与结论为主，删重复叙述与历史决策流水）。
- 文档站消费口径收为「只从皮肤层用成品」（用户定 2026-12-17）：介绍、安装、智能体接入三页中英同步改写——业务代码只从 `@/ui/litefy/skins` 导入组件，骨架只服务于皮肤、不直接从 `components` 或裸 barrel 导入，hooks 与 utils 走 `@/ui/litefy/utils`；安装页配置文件改记五层（含 `templates`）；介绍页主题编辑器失效指引改为「复制预设码 / 导出 Prompt + `litefy style --preset`」；`form` 中英去掉「无头版本」旧句；`packages/cli/readme.md` 与 `.agents/docs/cli-distribution.md` 的 CLI 选项、方案默认值与技能脚本清单同步更新。
- 用法说明补页面宽度口径（用户定 2026-12-17）：只有文档与文字阅读页限宽（正文走 `max-w-[40em]` 阅读列），看板 / 图表 / 表格页满宽且页面容器不挂 `max-w-*`，表格尽量免横向滚动（`span` 权重分宽、固定 `width` 有界、长文本走 `collapse` / `Ellipsis`）；`usage.md` 新增 `Page Width` 节，`SKILL.md` 核心默认与 `references/data.md` / `charts.md` / `templates.md` 同步；三个看板模板 demo 去掉内层 `max-w-5xl` / `max-w-6xl` 容器改满宽。
- `litefy-theme-tint` 收为站点业务代码（用户定 2026-12-17）：换色引擎只服务 minimal 自定义车道、其余三套预设不可运行期改色，不再作 npm 包发布；`packages/theme-tint/` 并入 `app/lib/`（`style-derive.ts`、`style-color.ts`、`style-boot.ts`、`use-theme-tint.ts` 与生成物 `factory-snapshot.gen.ts`），未在站点使用的 `ThemeTintProvider` 删除；删掉换色包日志轨与 `.agents/docs/theme-tint.md` 契约文档（日志四轨改三轨），README、架构、目录表、CLI 分发口径与蓝图引用同步改齐；`content/docs/index.zh.mdx` 去掉安装 `litefy-theme-tint` 的指引，`index` 移出双语同步白名单待英文补齐。
- Table 文档新增「工具栏筛选」demo（用户定 2026-12-16）：`app/demos/table/filter.tsx` 示范自行组装筛选表格——筛选条由消费方用 Input 搜索 + Select 分类 + Button 主操作拼装，筛好的行交给纯展示的 Table（无排序、无列头筛选），空态文案承接无结果，状态标签走 `chip` 类；中英 `component/table` 同步挂载在单元格折叠之后，`ui-docs` 的 demo 口径新增 `table/filter` 条目并清掉已删除的 `filter-bar` 旧描述，`table-demo-smoke` 增补搜索筛选断言。

## 2026-12-16

- 智能体接入页 prompt 改为命令引导（用户定 2026-12-16）：页面可复制块不再内嵌整段消费规则，只给一句让 AI 运行 `npx litefy@latest prompt --lang <zh|en>` 的引导（无终端时读 `llms.txt` 兜底）；完整接入指令搬到 CLI 正本 `packages/cli/src/prompt/text.ts`，新增 `litefy prompt` 子命令打印，随 npm 包版本发布；旧 prompt 里 `add -s` 的过时写法一并修正，容器选型 / 承载位置 / 范例等细则不再复写、指向随工程安装的技能；`docs-writing` 指南页规范同步记录。
- 介绍页右侧目录补显（用户定 2026-12-16）：`docs-view` 读取 TOC 的 store 键对根文档页多拼了一个尾斜杠（`/zh/docs/`），与 `docPageMeta` 写入的 `/zh/docs` 对不上，`/:lang/docs` 的「本页目录」恒为空；键改为与规范路径同形（首页不带尾斜杠），介绍页各节标题随目录列出，四车道同修。
- 介绍页重写为 shadcn 简介页同款结构（用户定 2026-12-16）：由四段短句扩写为定位段 +「这不是一个组件库」论点 + 六大原则（开放代码 / 骨架与皮肤分离 / 组合 / 分发 / 漂亮的默认值 / AI 就绪）+ 环境要求 + 上游更新问答，纯文字无交互、无代码块；`docs-writing` 指南页规范同步记录；`index` 移出双语同步白名单（英文发版前补齐）。
- 智能体接入页「新项目最短流程」改编号步骤（用户定 2026-12-16）：原先只摆 init / add、样式表、组件导入三段代码块加一句注脚；改为四步编号（初始化 → 添加组件 → 接入样式表 → 导入组件），每步一句说明 + 对应代码块，图标库与方案的一次性选定并入第一步，纯样式组件无 headless 版并入第四步；`docs-writing` 指南页规范同步记录。
- Button 删除解剖节（用户定 2026-12-16）：`Button` 是单组件、不由多个零件拼成，不满足解剖节前提，中英两版 `button.mdx` / `button.zh.mdx` 移除 `## 解剖` / `## Anatomy` 的 `<Button />` 单元素块。
- 解剖节去注释（用户定 2026-12-16）：全站 142 篇组件文档（中英各半）`## 解剖` / `## Anatomy` 代码块内联注释清零，只保留纯嵌套结构；`docs-writing` 的解剖规范同步改为块内禁写任何注释。
- 演示舞台 / 源码页 / 安装卡统一 4:3（用户定 2026-12-16）：ComponentPreview 展示舞台由桌面 16:9、窄屏自然高改为全断点 `aspect-[4/3]`，与源码页 CodeStage 的 4:3 定窗同尺寸（取两页签较大者），切换页签不再跳高；Installation 安装卡由移动 1:1 / 桌面 16:9 同步改为全断点 `aspect-[4/3]`，CLI 与预览页签同尺寸。
- 删除骨架（headless）与皮肤（styles）两篇指南页，新增「图标库」指南页（用户定 2026-12-16）：手动源码分发已取消、只支持 CLI 安装，源码展示不再作分发预览；导航 `_meta.ts` 与 `sync.json` 同步移除骨架 / 皮肤、登记 `icons`，安装 / 介绍页的预览链接与 agents 页皮肤链接清理。design.md 展示改挂智能体接入页（`DesignDocs` 直出当前车道），不再使用的 `StyleStylesheets` 组件及对应蓝图删除，首页步骤卡第二链改指智能体接入页；`IconAdapterPlayground` 迁至图标库指南页预览节并改为 app 图标瓦片形态（正方形 `span` 包图标、名称在下，禁横向 chip，三库切换与点击复制保留；标签与复制内容改为组件导出名 `ArrowDownIcon`，不再显示源库原名，桶新增生成字段 `exportNames`）；`docs-writing` 指南页规范同步改写。
- 包管理器命令卡换线式标签（用户定 2026-12-16）：`PackageManagerCard` 的 Tabs 由 `button` 变体改为 `line`，条上不再铺 `bg-muted` 圆角底，改由底部分隔线 + 激活项主色标示线表达选中；左侧终端图标与右侧复制钮位置不变。
- 文档正文列位置固定（用户定 2026-12-16）：`main` 右侧目录轨在 `xl` 以上恒占 `w-56`（无目录页保留空轨），正文在有/无目录时不再左右位移，对齐 Radix / HeroUI 的固定右列；`xl` 以下目录轨隐藏、正文居中。
- 文档站「人工智能接入」更名「智能体接入」（用户定 2026-12-16）：侧栏 `_meta.ts` 与 `agents.zh.mdx` 页题同步改写，英文版待发版批补齐，`agents` 移出双语同步白名单。文档代码块外壳 `CodeSurface` 补上下外边距 `my-5`（与正文段间距同档），代码块不再紧贴上方段落；mdx 代码块与 agents 页 prompt 块同时生效。
- DataTable「自组装筛选条」demo 改单行制（用户定 2026-12-16）：原先逐枚举字段摆 `+ 字段` 钮、条件 chips 随手换行，字段一多工具栏就破行且观感零散；改为枚举候选收进单个 `Filters` 钮（面板内分字段勾选，钮上带已选字段计数），已落条件以紧凑 chips 呈现、放不下横向滚动，整条永不换行；窄屏整条仍落到 View 下方左对齐，条内保持单行。
- 同条目补顺序约束（用户定 2026-12-16：筛选条件在前，列选择器和高级选项是一起落在右段）：条件区改挂 DataTable 新增的 `toolbarLead` 前置槽（透传节点槽，不发筛选逻辑——自组装不作为自带模式、不给统一规范，消费方按需自己组装或改用内置面板，demo 只示范可行性），列显隐钮与高级筛选 `FilterCombobox` 同归 `toolbarExtra` 右段；骨架随组件日志 0.16.0 同批改两段制。枚举列排序面板的升序 / 降序快捷钮改走 `sortButton` 槽（标准 44px 命中区），不再借列头 24px icon 钮串。
- 文档站表格文档补虚拟滚动尺寸口径（用户定 2026-12-16）：Table / DataTable API 表新增 `bodyHeight`（表体滚动视口高度，虚拟可见行数按它除以行高取）；枚举排序面板的升序 / 降序快捷钮改为只切方向、保留拖拽自定义顺序。双语同步白名单移出 `component/data-table` 与 `component/table`（英文发版前补齐）。
- 自组装筛选条 demo 整体删除（用户定 2026-12-16）：`app/demos/data-table/filter-bar.tsx` 与双语文档用法小节、冒烟测试引用一并移除，随批撤销骨架的 `toolbarLead` 槽——自组装筛选不作为自带能力、不给统一规范，消费方确需时用公开件自行拼装；保留 `sortButton` 槽（44px 命中区）、升序 / 降序保留拖拽顺序与 `bodyHeight` 三项修正。
- CLI 技能补表格工具栏用法（用户定 2026-12-16）：`references/data.md` DataTable 节写明工具栏筛选控件一行制、溢出横向滚动不换行（多行会吃掉表格内容高度），并去掉手拼筛选条的广告位。
- 枚举排序面板快捷钮语义改定（用户定 2026-12-16，替代同日早先「只切方向」口径）：升序 / 降序直接重排拖拽面板——序列列表按字典序排成正序 / 倒序并落为自定义序列，面板所见即所排。
- 双语同步清零（2026-12-16）：补齐 `component/select`、`component/dropdown-select`、`component/data-table`、`component/table`、`utility/paper` 五篇英文版（面板底部提示行与 `list` / `footer` 槽、`matchTriggerWidth`、`bodyHeight`、`paper-mono` 黑白口径）；`component/listbox`、`component/check-list-box` 中英同步落焦默认高亮与 `group/check` 指示器口径；五篇回归 `content/docs/sync.json` 白名单。

## 2026-12-15

- 站内图标面随组件 0.13.0 迁移（用户定 2026-12-15）：35 个字形从 `app/ui/components/` 迁到 `app/ui/icons/`，改为逐文件引入并删除旧桶 `icons.tsx`；全站组件的图标引入改为 `../icons/icon-*` 相对路径，三库（lucide / tabler / phosphor）对等，站点演示桶只住 `packages/cli/adapters/glyphs/<lib>/`。构建接线新增 `scripts/icon-map.json`（字形正本）与 `scripts/gen-icon-glyphs.mjs`（三库成品生成，prebuild 带 `--check` 门禁），`check-icon-adapters.mjs` 重写为清单 / 导出名 / 桶键序三重比对；`copy-registry.js` 把三库条目并入分发 registry。
- 图标适配器演练页（icon-adapter-playground）按新契约改写：字形网格改从 `app/ui/icons` 逐文件取，演示桶改用三库分目录。

- 部署链路换主源（用户定 2026-12-14）：GitHub 直推 + Cloudflare 自动部署接管——删除 `scripts/deploy-pages.mjs` 的 deploy hook 触发链路与 `deploy:pages` 脚本、`.github/workflows/main.yaml` 的每日 Gitee 同步（直推后同步会把 GitHub 重置回 Gitee 旧状态），本地移除 Gitee remote、远程改走 SSH 443。发布闸门落在 build：攒批未清零（如英文翻译欠账）时门禁报错拦下部署、半成品不上线，真正发布先清零攒批、`pnpm build` 通过再推；闸门说明同步进根 `AGENTS.md`「命令」节、`delivery` 技能与 `docs-writing` 验收细则。

- 模板库换血设置类篇目（用户定 2026-12-14 取消「弹窗不设页面模板」）：删除「风格与外观面板」（appearance-panel），新增「弹窗设置」（settings-dialog）——参考桌面应用设置弹窗的静态打开态，压暗遮罩叠在占位应用页上，面板内 Tabs `orientation="vertical"` 作左侧分节栏、右侧分组偏好行混排分段 / 下拉 / 开关，接 useTheme / useMotionPreference 真实读写；demo 只引 react / `@/ui*` / `@/components/icons`，恢复进 CLI 注册表。篇目登记进 `app/lib/templates.ts`，篇目行同步 `ui-docs/references/demo-templates.md`，CLI 技能 `usage.md` 弹窗位次条款与 `references/templates.md` 条目同步改写。
- 模板库新增「应用壳」（app-shell，layout 类）：常驻侧栏壳——`Sidebar` 皮肤作侧栏容器，品牌块 + `Tree` 纵向导航 + 尾部用户信息块（`Avatar` + 名称邮箱 + `DropdownMenu` 下拉，`data-variant="text"` 全宽触发），右接内容面板；窄屏侧栏整体收起，顶栏头像以 pure-icon 触发同款菜单。篇目登记进 `app/lib/templates.ts`，篇目行同步 `ui-docs/references/demo-templates.md`。
- 风格弹层的编辑入口移到行尾动作位（用户定 2026-12-14）：原先压在风格列表下方的整宽按钮会被读成风格区的通用操作、暗示预设也能编辑，现就近挂回「自定义」可编辑行的 trailing edge，仅可编辑行带图标；行是 `role="option"` 的可点项，入口挡住 click 与 Enter/Space 的冒泡，方向键导航不挡。

## 2026-12-13

- 组件与纯样式类页面去掉用法正文：`content/docs/component` 与 `content/docs/utility` 只剩安装、demo、参考表（API / 键盘 / 数据属性 / 类名）与指针说明，用法解释统一改由随 CLI 分发的技能 `references/` 承载；图表族的页首概述段一并删除，`chart-legend` 的色块形状与 `data-hidden` 说明并入 `references/charts.md`。agents 页补上通用安装器写法（`npx skills add …/tree/main/packages/cli/skill`），与 CLI 装法落到同一目录。
- 主题编辑器的圆角四档对齐 0 / 6 / 12 / 18px（写 `--radius-md`），出厂与「重置」落到「中」12px；此前 18px 出厂被读成「大」。
- minimal 方案阶梯随派生律收为 xs / sm / md / lg / xl = 4 / 8 / 12 / 16 / 24，工厂快照与首屏脚本回退同步重新生成。
- 文档站 agents 页的更新条目直链改指 `/r/changelog/ui.md`（组件日志），随日志分轨一起调整。
