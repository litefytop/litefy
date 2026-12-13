# 组件 demo（app/demos/**）

demo 只放规矩：本文是 demo 的标准模板与各组件的当前口径。新组件的 demo 按模板选配；改旧 demo 时同步本文对应条目——这里不记决策流水、不写历史沿革与撤销记录，只保留此刻有效的口径。

## 总则

1. 目录即正本：`app/demos/<name>/`，文档页经 `ComponentPreview name="<name>-<file>"` 挂载，示例墙按目录名匹配追加变体名（消费端归 `.agents/docs/blueprints/app/components/` 蓝图）。
2. 示例墙只消费各目录 `basic.tsx`（`.agents/docs/blueprints/app/components/example-wall.md`），注册表组件条目只有 url + skin（`distribution/cli.md`）——basic 之外的 demo 只进文档页，示例墙与注册表不受影响。
3. demo 选项数按 `usage.md` 第 17 条按场景选型，不设项数硬规则（tablist 场景用 Segment / Toggle，不限项数）。
4. 一个属性一个 demo（参考 shadcn）：同一属性的多个值可在同一 demo 内枚举（button/variants 的三个非缺省变体、meter/basic 的 3 档阈值、lattice-loader 三态均合规）；二元结构属性（direction、orientation、indicator 一类「同一实例拨一个开关」）与变体同律——单实例只演示目标值，缺省形态归 basic，不在 demo 里重复出现（用户定 2026-12-10，一页 2 格左右对照取消）；以属性命名 demo（`direction.tsx` / `orientation.tsx`）；禁止在同一 demo 里枚举跨属性组合（type×leading、variant×orientation 一类），多属性各挂各的 demo；较大的容器（表单、模板级场景）必须拆分。
5. 变体 demo 只放非缺省变体（用户定 2026-12-09）：缺省形态已由 basic 承载，不在变体 demo 里重复同一个实例；同一属性可在该 demo 内枚举多个非缺省值。

## 标准模板

每个组件按下列档位选配：basic 必有；field 看组件是否接受 `label`；disabled 看禁用态实现；variants / orientation 看组件能力；compact 看是否支持 `size="compact"`。触发按钮、表单协作、命令式 API 等场景件与被演示机制归同一 demo。

### basic —— 基础 demo（必有）

- 只写一个该组件的 demo：单实例、默认形态。
- 组件具有 group（CheckboxGroup / ToggleGroup 等组形态）时，basic 直接用 group——group 是单件的父集，一屏载全组条 API。
- radio、segment 没有 group 概念：它们单个无法使用，组件本体就是多个排列，basic 即本体排列（RadioGroup / SegmentGroup 本身）；「有 group 用 group」不适用于它们。
- 宽度消费组件自带的语义宽度：字段不超过 320px，Form / ListBox / Chat / Transfer 使用各自默认档位，Banner / Callout / Accordion / Collapse / Disclosure native 变体与结构组件保持全宽；不重复给组件补默认最大宽度，也不添加桌面 75% 限制。只有展示内容宽度、固定形态或多实例排布时才在业务层显式给尺寸；优先直接渲染组件，必要时使用 `mx-auto min-w-0`，浮层触发组与固定形态控件按内容尺寸展示。
  - 例外：watermark basic 的 `Watermark` 根不挂 `w-full`，改 `max-w-[28rem]` 贴合卡片宽度——`w-full` 让 canvas 取预览井整幅尺寸，水印越过内容卡片印到空白区；卡片保持默认宽度档。

### field —— 标签 demo（接受 label 的表单控件必有）

- 接受 `label` 的表单控件各配一个 `field.tsx`：单实例、带 `label`，演示标签与控件同体；Input / Textarea / Password / NumberField 走 Field 组装，标签悬浮在控件内左上角；Select / MultiSelect 的标签沉在触发钮内当占位，展开或已有选中值上浮。
- 选择控件里只有 Select / MultiSelect 有 `label`（字段机制）；Combobox / Cascader / DatePicker 没有字段标签，不配 field demo。
- 标签的存在形态由控件自身呈现，不配「Selected: …」一类回显段落；控件已有选中值时让标签处于上浮态，未选中时沉底即可，不另加两种状态对比。
- 字段机制里的 `description` / `validate` 归 API 表与「禁用」「字段」小节文字承载，只有需要与标签同屏说明时才在 demo 内传，不另设第二个字段 demo。

### disabled —— 禁用 demo（实现了禁用态的交互组件必有）

- 只放一个禁用态实例，不与可用态对比（可用态归 basic）。
- 条目级禁用的组件（无单控件形态或以列表为语义单元的：collapse-group、radio、segment、menu、tabs、tree、transfer、color-swatch、swipe-actions）在实例里整组禁用——组内所有条目全部禁用，禁止只禁其中一部分：有组级 disabled 的组件传组级 prop（CollapseGroup 传组级 `disabled`，不逐项标注），其余逐条目标注 disabled。
- Calendar 通过 `isDateDisabled` 限制可选日期，限制之外的日期保留显示并禁用，不传整组件 `disabled`，日期格与正常态保持相同盒模型。
- 禁用观感由组件各自的禁用变体与禁用状态自答，禁止用 `dim`、`inert` 或禁用用途的 `pointer-events: none` 包裹层兜底，禁用光标必须可见；包裹层只承担 basic 所需的宽度形态。
- 原生控件传原生 `disabled`，组合控件传组级禁用；自定义可点击、可键盘激活或可导航条目由骨架或皮肤在 JavaScript 中阻断动作。
- 清单（34）：collapse-group、button、calendar、cascader、card-select、check-list-box、checkbox、collapse、color-swatch、combobox、command、date-picker、disclosure、dropdown-select、filter-combobox、input、input-otp、menu、multi-select、number-field、number-range-input、number-stepper、password、radio、segment、select、slider、swipe-actions、switch、tabs、textarea、toggle、transfer、upload、tree；未实现禁用态的组件不配。
- check-list-box：`basic` 单实例清单（`CheckListBox` 本身即组形态）、`disabled` 整组禁用（组级 `disabled`）。

### variants —— 变体 demo（按组件尺度分档）

- 控件型组件（button、badge、segment 一类单屏即全貌的）：所有外观变体共用一个 `variants.tsx` 枚举，在一个 demo 里直接展示。
- 容器型组件（tabs、collapse、disclosure 一类占满舞台的）：不同的变体用不同的 demo 展示——每个变体单独 demo、单实例、文档逐变体挂载（tabs/primary、collapse / disclosure 的 borderless），默认形态归用法节 basic。

### compact —— 紧凑档 demo（`size` 支持 `compact` 的控件必有）

- 单实例、只放紧凑档：文件固定 `compact.tsx`，缺省形态归 basic，不在一页里做 regular / compact 对照——结构属性（`direction` / `orientation` / `indicator`）与尺寸档同律，demo 只演示目标档。
- 形态随组件本体走：CheckboxGroup / RadioGroup 用组形态、ListBox / CheckListBox 用自身容器形态、Button 单枚；条目内容与 basic 同源，只加 `size="compact"`。
- 覆盖面（7）：button、checkbox、radio、listbox、check-list-box、filter-combobox、dropdown-select；后者另含 trigger 宽度与文案行为，见「组件当前口径」。
- 档位新增或撤销时同步本清单与组件口径条目。

### orientation —— 方向 demo（同一组件有水平 / 垂直两种布局）

- 单独配一个方向 demo：以属性命名（`orientation.tsx`），单实例只放非缺省方向（纵向），横向归 basic（slider、tabs 即此口径）。

## 文档挂载

- zh.mdx 用法节末尾加 `### 禁用` 小节——一行概括 + `<ComponentPreview name="<name>-disabled" />`（docs-writing 技能 references/doc-format.md「额外能力自成小节」）。
- 带 `label` 的表单控件在 basic 之后挂 `### 标签` / `### 字段` 小节——一行概括 + `<ComponentPreview name="<name>-field" />`（docs-writing 技能 references/doc-format.md「额外能力自成小节」）。
- 支持紧凑档的组件在 basic 之后挂 `### 紧凑档` 小节——一行概括 + `<ComponentPreview name="<name>-compact" />`。
- 有 group 的组件（checkbox、toggle）不设组条小节——basic 即组条；`common.lineThrough` 一类特有属性自成小节挂对应 demo。
- 变体 / 方向 demo 在文档页各自小节挂载。
- 翻译欠账由 `content/docs/sync.json` 白名单记账：结构改动当批同步英文则 slug 留在白名单；仅 zh 变更而英文未跟时把 slug 移出白名单，发布前一次性补齐并登记。

## 组件当前口径

按组件列出已定规格；改 demo 时同步对应条目。

- button：`basic` 单枚 primary、`status` 网格状态、`variants` 四个外观、`disabled`、`compact` 紧凑档单枚（`size="compact"`）。
- card（用户定 2026-12-11 去组件化为纯样式类）：`basic` 静态卡配方（`card` + `bg-card text-card-foreground` 配色 + md 档内层排布）、`button` 可点卡配方（叠 `card-button` 的原生按钮）；两者直接返回原生元素、根带 `mx-auto` 居中令牌；文档页迁 `utility/card`。
- card-select：`basic` 单卡（checkbox 语义）、`group` 单选组（mode 默认 single）、`multiple` 多选组（`mode="multiple"`）、`disabled` 禁单卡；`indicator.tsx` 单实例 `indicator={false}`，不进示例墙与注册表。
- checkbox：`basic` 用 `CheckboxGroup`（模板：有 group 用 group）、`line-through` 经 `common.lineThrough` 统一开启删除线（不堆裸多实例）、`disabled` 禁单控件、`compact` 组形态紧凑档（`size="compact"`）；组条条目级禁用不单独配 demo（API 表已载 `option.disabled`）。
- check-list-box：`basic` 单实例清单（受控，`CheckListBox` 本身即组形态）、`disabled` 整组禁用、`compact` 紧凑档（`size="compact"`，14px 方框、28px 行、行内距 px-2）。
- chip：`basic` 单行枚举全部七档配色（surface / primary / outline / success / warning / destructive / info 各一枚，`chip` 类 + 该档配对串，标签直书档名），验证行内贴排、`text-xs` 档与七档观感；无注册表条目（类随方案样式层自带）。
- chip-group：basic 的折叠触发钮（more 槽里的 Popover）用「text 按钮套 chip」组合——触发钮传 `data-variant="text"`，`trigger` 内容为 `<span className="chip bg-background text-foreground">+{hidden.length}</span>`，`mode="hover"`（悬停即开、移出延迟 200ms 关、聚焦同样可开、悬停面板期间不关）：按钮帧管高度与交互，chip 保持自身尺寸，与文档「可点击的标签」写法一致。
- date-picker 四件：`basic` 单日、`range` 区间、`presets` 快捷区间（今天 / 昨天 / 最近 7 天 / 最近 30 天 / 本月 / 上月 / 今年七个快捷项，date-math 现算，压出「快捷项多」的排布——桌面竖列继续变高不换行，窄屏单行横滚；日历旁挂 list 同显 + 紧凑档 33px；用户定 2026-12-07 三次定稿）、`disabled` 禁用观感；均单实例直返组件（免居中容器豁免）。
- dialog：`basic` 触发钮 + 正文段落 + Continue 确认钮，Continue 传 `mx-auto w-full` 水平居中，尺寸档不变（宽度上限由皮肤 20rem 自答），不压缩按钮尺寸；`command` 四类命令式枚举。
- dropdown-select（用户定 2026-12-13 独立组件）：`basic` 单实例默认档（顶栏 / 侧栏语言切换，值常驻钮上，选项 English / Chinese / Japanese）、`compact` 紧凑档、`narrow` 窄格（紧凑档 + 触发钮 `w-16`，值读全，选项 High / Mid / Low）；三者直接返回组件，只进文档页、不进示例墙。demo 归 `dropdown-select/`，不留在 `select/`。
- disclosure 六件：`basic` 默认形态、`borderless` 变体单实例、`direction` 单实例 `direction="up"`、`disabled`、`group` 原生 `name` 同名互斥组、`group-accordion` accordion 互斥模式。
- drawer：`basic` 默认形态（不传 `drag`）、`expandable` 内置拖拽档（`drag` 布尔，bottom placement，拖拽调高度，骨架自管尺寸）；定制拖拽语义不进 demo，归原子件 `DrawerDrag` + `useDrag` 自组。
- form 三件：`basic` 单 Form 实例（浮动标签正本）、`fields` 多控件同挂（Input + Select + MultiSelect + FormSubmit，演示「字段串联」——多控件同挂是多控件跟随机制的组成部分，不算多实例违规）、`columns={2}` 让 body 网格出两列 20rem 列轨（随窄容器收缩），标题说明放 `header`、跨列全宽 FormSubmit 放 `footer`——按钮不进字段网格，避免被单列轨挤压；FormSubmit 与操作行放 `footer` 槽。
- group：`basic` 三枚 outline 按钮拼胶囊 chip（用户定 2026-12-09：group 就是 group——按钮簇 demo 恢复，字段框拆出为 Field 组件；group 页只讲胶囊容器，字段机制不再挂 group 名下）。
- field：`basic` 无前缀单实例 Input 带 label（label 沉值线当占位、聚焦或有值浮进上边线豁口）+ `prefix` 带 leading/trailing 各一页（用户定 2026-12-09：无前缀与前缀各配一个 demo——前缀在场标签常浮嵌进豁口，插槽落进值区文字带；均直接返回组件，免居中容器豁免）。
- input 三件：`basic` 前后置插槽、`field` 单实例带 label（浮动标签正本）、`disabled` 带种子值展示禁用观感；三者直接返回组件（免居中容器豁免）。
- line-chart：`basic` 四系列时序线、`area` 双系列面积、`card` 双系列叠卡面；取色由组件按系列数自答——`basic` 走 `fixed` 分类色板，`area` / `card` 走 `mono` 同族阶梯，demo 不传 `stroke`、不设 `--chart-palette-mode`（判据见 ui/components/line-chart.md）。
- list：`basic` + `vertical` 两个 demo；竖排只放 2 条短标题条目（媒体通栏 + 独立卡面，不带 description），避免 16:9 舞台装不下；`List` 的真实用法以整页模板 `templates/article-list`（富槽位）承载——模板不进示例墙，不占组件 demo 名额。
- listbox：`basic` 分组任务清单（`ListBox` + 组头）、`compact` 紧凑档（`size="compact"`，28px 行、去行分隔线、组头同步收紧）。
- masonry：basic 是图片墙——Masonry 挂 Image（skins）条目，高度内联 `aspectRatio` 按图片比例错落、不依赖图片加载；每张传 `previewSrc`（同 seed 低清小图）渐进加载、`fullSrc`（大图）点击放大；图源 picsum.photos，seed 固定。load-more 是懒加载图片墙——照片池 seed 固定 15 张，初始 6 条、哨兵触底每次追加 3 张，池子耗尽 `hasMore` 自动停观察；`root` 指向哨兵最近的滚动容器（预览舞台内滚动按容器相交触发，与浏览器视口无关）；条目内联 `aspectRatio` 预留尺寸（替身后端下发的图片元数据）；滚动加载属数据层编排，API 归 utils/use-load-more 文档。
- number-field 三件：`basic` 前后置插槽裸用、`field` 双实例（Quantity 带 description 与 validate、Price 带 prefix 与 blur 校验）、`disabled` 带种子值展示禁用观感；行内步进器场景归 `number-stepper/`（用户定 2026-12-11 拆分）。
- number-stepper 两件（用户定 2026-12-11 拆分自 number-field）：`basic` 行内步进器——Card 内购物清单多实例步进（qty 受控 Map + 小计汇总，展示 list 行内批量场景，不进示例墙）、`disabled` 带种子值展示禁用观感。
- number-range-input 两件：`basic` 受控区间（useState 正本、`startPlaceholder="Min"` / `endPlaceholder="Max"`、`maxLength={5}`）、`disabled` 带种子值展示禁用观感；两者直接返回组件（免居中容器豁免）。
- page-nav（用户定 2026-12-12）：`basic` 页尾按钮型（`variant="button"`，缺省）——透明底、悬停换 accent 背景色与配对前景色，方向图标走 `previousIcon` / `nextIcon`（缺省内置左右箭头）；`inline` 页内文字型（`variant="text"` + `items`）——同一组件渲染常驻下划线的链接清单（`justify-center` 居中），文档「文字型」节挂载，不进示例墙。
- password 三件：`basic` 无标签的密码输入框、`field` 单实例带 label（多行域的标签正本）、`disabled` 原生禁用观感；三者直接返回组件（免居中容器豁免）。
- popover：basic 是自定义内容面板，不是菜单——设置卡式面板（面板标题 + 分节分段控件与开关的通用偏好内容），形态呼应外观与动效面板（`.agents/docs/blueprints/app/components/appearance-panel.md`）但不读写全局主题/动效状态，只演示「内容完全自定义」；`alignX` start/center/end 三实例枚举保留（对齐是 Popover 本体属性，同属性枚举合规），内容面板给固定宽度档，避免塌成菜单宽。
- progress：basic 根带 `w-full` 通栏承载——示例墙缩放内层列向 `items-center` 只居中不撑宽，无定宽根缩成 fit-content，根内 `w-full` 子件循环解析塌缩成内容宽（轨道空盒贡献 0）；按钮按阶段出：idle 只 `Start`；running 出 `Pause` / `Abort` / `Reset`；paused 首钮换 `Resume`、`Abort` / `Reset` 留守；complete / aborted 只余 `Reset`——终止后 Pause / Abort 无意义，回 idle 须经 Reset。
- radar：`basic` 双系列（Litefy / Baseline）不传 `color`——首档吃 `anchored` 的 `--chart` 图表锚定色（各案彩色，不随品牌），次档吃首档邻域（40° 外最近的分类色），与图例、悬停高亮同源。
- radio：`basic` 用 `RadioGroup`（单件不可独立使用，basic 即本体排列）、`disabled` 整组禁用、`compact` 组形态紧凑档（`size="compact"`，14px 圆环、28px 行、无外环光环）。
- select / multi-select：`basic`（未选中态，默认形态）、`field`（单实例带 label，已选值让标签上浮）、`disabled`；field 只演示标签与触发器同体，不配回显段落。按钮触发形态归 `dropdown-select/`（用户定 2026-12-13 独立组件），`select/` 不再配 `dropdown`。
- slider：`variant.tsx` 单实例 cell、`orientation.tsx` 单实例纵向，以属性命名；文档 zh 变体节挂 `slider-variant`、垂直方向节挂 `slider-orientation`，只进文档页。
- sparkline：`basic` 三张 stat 卡（area / line / bar）走默认 `tone="chart"` 图表色板；`trend` 同结构、`tone="trend"` 演示涨跌语义色——折线用语义前景档、面积与柱用语义背景档、变动文字用语义前景档；`tone="current"` 归 API 表。
- steps：额外配 `vertical.tsx`——纵向步骤内联每步 `content`，页脚导航按钮由使用方组合，终结态同 basic（走完 Next 隐去、Back 留守）；向导场景归 Steps 自答，不设独立向导组件。
- table（用户定 2026-12-08 拆分：`Table` 普通表格纯展示 / `DataTable` 数据表格，demo 按组件归属分挂）：`Table`——`basic`（默认形态）、`zebra`、`collapse`（折叠列）、`virtual` 各一页；数据表格 demo 归 `data-table/`。
- tabs（用户定 2026-12-11 复刻 Semi 形态）：`basic` 默认 line、`button` / `card` 变体各一页（容器型逐变体单实例、文档逐变体挂载）、`orientation` 纵向、`disabled` 整组禁用；browser / muted 变体撤、`slash` 斜线式撤（三者 demo 均已删）。
- multi-combobox（用户定 2026-12-10）：`basic` 静态候选（6 个姓名，预选 1 个，居中容器内定宽 16rem）——演示「输入常驻 → 候选 → 已选」三段版式与行尾删除；不做浮层与确认，宿主（DataTable 筛选面板）自备 Reset / Apply。
- data-table（用户定 2026-12-10 重建，筛选方案 A 定稿；方案 B 退场、方案 C 降级为自组装示例）：`filter`（确认式列面板，Ant Design / Element Plus 口径；挂 `DataTableFilterFull` 全量成品——日期 / 文字子能力全注入）——列头漏斗开「搜索 + 值清单」，`ValueRow` 整行 checkbox、草稿态，底部 `Reset` 只清草稿 / `Apply` 才落规则；文字列（Task / Owner）值区换 `MultiCombobox`（Owner 列演示 `filterFetcher` 服务端检索，Task 列用数据去重值），枚举 / 数字列仍是搜索 + 勾选；日期列换 `DatePicker mode="range"` + 今天 / 未来 7 天 / 本月快捷项，两端落 `between`、单端落 `before` / `after`（`applyFilters` 的 `between` 必须两端齐备，日期不走数值比较）；工具栏内置「View」列显隐钮，`toolbarExtra` 外挂 FilterCombobox 高级筛选（紧凑 trigger，与列显隐钮同高 h-7），高级筛选规则先在 demo 侧筛成数据再交给表格叠加列头筛选；`filter-bar`（自组装示例，用户定 2026-12-10：这是消费方组合、不是组件能力）——列 `filterable: false`，`toolbarExtra` 里自己拼「紧凑 Input 搜索（contains 即输即筛）+ 枚举 `+ 字段` 弹层（CheckListBox 即点即筛）+ 条件 chip 可单条移除 / 全清」，列显隐与高级筛选复用；窄屏（`max-sm`）工具栏换行——`classNames.toolbar` 补 `flex-wrap items-start` 并把外挂条 `ms-0 w-full`，条件条整行落到 View 下方左对齐，搜索框整行，宽屏仍右贴；数据（任务清单、列配置、`ADVANCED_FIELDS` 字段契约）归 `data-table/data.ts`，`toQueryRules` 把 FilterCombobox 的单值 is / isNot 对齐执行器的字符串数组契约；文档页 `component/data-table` 挂载。
- data-table-filter（用户定 2026-12-11 二次拆分子能力）：`lite` 核心面板——不绑 date / text 子能力，表格只收敛枚举与数字列 filterable（title / owner / dueDate 关筛选），演示「只用勾选与数字条件时不必注入子能力」的瘦身用法；列配置取 `data-table/data.ts` 的 `taskColumns` 派生；文档页 `component/data-table-filter` 的「子能力按需注入」节挂载。
- filter-combobox：`basic`（组合筛选器，即紧凑 trigger——组件唯一档，用户定 2026-12-10 砍 loose：表格专用件只留紧凑）、`i18n` 语言切换、`disabled` 禁用；`compact` 变体 demo 已撤（紧凑即唯一档，无 size prop，不再单独配页）。
- textarea 三件：`basic` 单实例带 label（多行域的标签正本）、`field` 单实例演示浮动标签字段形态、`disabled` 原生禁用；三者直接返回组件（免居中容器豁免）。
- toast：`basic` 命令式六钮——成功 / 错误（唯一长句，演示单行省略）/ 警告 / 信息 / 可关闭 / promise，均只给 `content` 一句话；组件本身就是堆叠形态，连点即叠成一摞，不另设 stack 钮。
- toggle：条目一律图标钮（Bold / Italic / Underline，`attrs` 传 `aria-label`，用户定 2026-12-09：文字留给 Radio / Checkbox 与 Segment）。`basic` 用 `ToggleGroup`（模板：有 group 用 group，受控三态）、`variants` 只演示 `borderless`（缺省 `capsule` 由 basic 承载）、`disabled` 整组禁用并带种子值。
- upload 两件（用户定 2026-12-09 增补多选）：`basic` 默认单选——只传 `accept` / `maxSize`，一份文件、再传直接替换，列表逐条进度与移除；`multiple` 多选——`multiple` + `maxCount={5}`，一次多文件累积、超出才提示，文档「多选」小节挂 `upload-multiple`，不进示例墙；两个 demo 共用的进度假体归 `app/demos/upload/mock-upload-xhr.ts`（非 demo 文件，统一实现 hook 需要的 `addEventListener` 接口）。

## 多实例边界

示例出现多个实例，只在下列形态合法：

- 组条 / group 本体：CheckboxGroup、ToggleGroup、RadioGroup、SegmentGroup 等组形态组件。
- 场景件与被演示机制同 demo：Dialog / Drawer / Toast / Steps / Progress / Form / Upload 的触发按钮、表单协作、命令式 API。
- 组形 / 场景语义：`disclosure/native-group` 同名互斥组、`swipe-actions` 多行列表、`number-stepper/basic` 购物清单步进。

## 相连堆叠的同族条目

demo（disclosure native 组、collapse 组等消费端自行成组的形态）条目不各自带阴影：整组投影只归外根容器（skin-rules 18），条目串剥阴影（`shadow-none`）、间以分隔线。

## 模板 demo（templates/）

- 页面壳统一用 div，禁用 `<main>`——站点详情页已有 main landmark，demo 内不得再包一层 main。
- demo 内边距逐层对齐参考稿。`templates/download-list` 按 GitHub Releases 终稿：页面壳 div `px-4 py-4 md:px-6 md:py-8`（GitHub container px-4）；release 区不包框（section 去 bg-background/border/边框分隔线）；header 行 py-1、描述 mt-2、Disclosure mt-3、List mt-3、reactions mt-3；Assets 标题 text-h3 font-strong + Counter 徽标；List 的 content/body/field 槽位骨架零内边距。
- `templates/download-list` 是 GitHub Releases 式发布资产：`Disclosure variant="native"`（原生 details + summary）折叠 Assets 面板 + `List` 紧凑字段行（Package 图标 + 加粗无下划线文件名链接 + sha256/复制 + 大小 / 时间，底部表情反应行）；List 传 `orientation="auto"` 按容器实测宽度（640px 断点）在 row/card 间切换——row（桌面）：name 字段靠左，body（sha256+复制+大小+时间）`data-[layout=row]:ml-auto data-[layout=row]:justify-end` 整体右贴行尾，间隔走皮肤 gap-x-3，超宽省略（文件名链接 truncate、sha256 连写 `sha256:<hash>` 整串 `max-w-[250px]` 可收缩（复制值同含前缀）、大小/时间 shrink-0 且 muted），放不下自动折行且折行后整行 start 对齐（flex-wrap 即满足，不引入 grid）；card（窄容器）：item 行内距 `p-2 px-4`、卡片间 gap-2，body 转 `flex-row flex-wrap items-center justify-end gap-x-2.5 gap-y-1`——name 与 sha256 字段 `min-w-full` 各占一行，sha256 连写整串 `max-w-[250px]` 截断 + 复制钮（size-4 图标）紧跟文本，大小/时间同行右对齐紧挨；field 空 label 与值之间 gap 全归零、去字段间发丝线、fieldValue 左对齐；文件名行单行省略（加粗无下划线，图标 muted）。
- `templates/app-gallery` 是应用商店网格范例：card 卡面 + 主色背景色块居中放图（共享 hook `useDominantColor`，@/ui/utils）+ 应用名 + 末行末尾 outline chip 包 text 下载按钮 / 价格，不用 Avatar 不用 Button，不新增 Grid 组件。
- 列表富槽位场景归 `templates/article-list`；发布资产与应用商店两类场景并存，各有模板。
