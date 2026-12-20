# 组件 demo（app/demos/**）

demo 只放规矩：本文是 demo 的标准模板与各组件的当前口径。新组件按模板选配；改旧 demo 时同步本文条目——只保留此刻有效的口径，不记决策流水。

## 总则

1. 目录即正本：`app/demos/<name>/`，文档页经 `ComponentPreview name="<name>-<file>"` 挂载，示例墙按目录名匹配追加变体名（消费端归 `blueprints/app/components/`）。
2. 示例墙只消费各目录 `basic.tsx`（`blueprints/app/components/example-wall.md`），注册表组件条目只有 url + skin——basic 之外的 demo 只进文档页，示例墙与注册表不受影响。
3. demo 选项数按 `usage.md` 第 17 条按场景选型，不设项数硬规则（tablist 用 Segment / Toggle，不限项数）。
4. 一个属性一个 demo（参考 shadcn）：同一属性的多个值可在同一 demo 内枚举（`button/variants` 三个非缺省变体、`meter/basic` 3 档阈值、`lattice-loader` 三态均合规）；二元结构属性（direction、orientation、indicator 等同一实例一个开关）单实例只演示目标值，缺省归 basic，不做 2 格左右对照；以属性命名 demo（`direction.tsx` / `orientation.tsx`）；禁在同一 demo 枚举跨属性组合（type×leading、variant×orientation），多属性各挂各的 demo；较大容器（表单、模板级场景）必须拆分。
5. 变体 demo 只放非缺省变体：缺省形态已由 basic 承载，不重复同一实例；同一属性可在该 demo 内枚举多个非缺省值。

## 标准模板

按档位选配：basic 必有；field 看是否接受 `label`；disabled 看禁用态实现；variants / orientation 看组件能力；compact 看是否支持 `size="compact"`。触发按钮、表单协作、命令式 API 等场景件与被演示机制归同一 demo。

### basic — 基础 demo（必有）

- 只写一个该组件的 demo：单实例、默认形态。
- 有 group（CheckboxGroup / ToggleGroup 等）时，basic 直接用 group——group 是单件父集，一屏载全组条 API。
- radio、segment 没有 group 概念：单个无法使用，组件本体即多个排列，basic 即本体排列（RadioGroup / SegmentGroup 本身）。
- 宽度消费组件自带的语义宽度：字段 ≤ 320px，Form / ListBox / Chat / Transfer 用各自默认档，Banner / Callout / Accordion / Collapse / Disclosure native 与结构组件全宽；不重复给组件补默认最大宽度，也不加桌面 75% 限制。只有展示内容宽度、固定形态或多实例排布时才显式给尺寸；优先直接渲染组件，必要时 `mx-auto min-w-0`，浮层触发组与固定形态控件按内容尺寸展示。
  - 例外：`watermark` basic 的 `Watermark` 根不挂 `w-full`，改 `max-w-[28rem]` 贴合卡片宽度（`w-full` 让 canvas 取预览井整幅尺寸，水印越过卡片印到空白区）。

### field — 标签 demo（接受 label 的表单控件必有）

- 接受 `label` 的表单控件各配一个 `field.tsx`：单实例、带 `label`，标签与控件同体；Input / Textarea / Password / NumberField 走 Field 组装，标签悬浮在控件内左上角；Select / MultiSelect 的标签沉在触发钮内当占位，展开或已有选中值上浮。
- 只有 Select / MultiSelect 有 `label`；Combobox / Cascader / DatePicker 没有字段标签，不配 field demo。
- 标签存在形态由控件自身呈现，不配「Selected: …」回显段落；已有选中值时标签上浮，未选中沉底，不另加两态对比。
- 接受 `labelPlacement` 的字段控件各配一个 `label-top.tsx`：单实例、带 `label` 且 `labelPlacement="top"`（只演示非缺省值 `top`，缺省的 floating 归 basic / field），带 `placeholder` 的控件同时给出占位；文档在字段 / 标签小节后挂 `### 顶部标签` 小节。
- `description` / `error` 归 API 表与「校验」小节：接受 `error` 的字段控件各配一个 `error.tsx`。

### error — 错误态 demo（带 `error` / `invalid` 的字段控件必有）

- 固定 `error.tsx`：单实例、带 `label`，初始为合法值（正常态），配 `description` 写明哪些值非法（如少于 8 位 / 选中不可用项），输入非法值或选择不可用项时才传 `invalid` + `error` 显示控件自带的错误行与标红边框，改回合法值即清除；不把 `invalid` 写死成持续错误态，不另包外部标签或错误文案，不通过 `Form` 提交触发。
- 文档在「校验」小节挂载——`<ComponentPreview name="<name>-error" />`。
- 覆盖面（6）：input、textarea、password、select、multi-select、cascader；number-field 的 `field.tsx` 已含 `FormField` 校验演示，不另配。

### disabled — 禁用 demo（实现了禁用态的交互组件必有）

- 只放一个禁用态实例，不与可用态对比（可用态归 basic）。
- 条目级禁用组件（无单控件形态或以列表为语义单元：collapse-group、radio、segment、menu、tabs、tree、transfer、color-swatch、swipe-actions）整组禁用——有组级 disabled 传组级 prop（CollapseGroup 传组级 `disabled`），其余逐条标注 disabled。
- Calendar 用 `isDateDisabled` 限制可选日期，限制之外保留显示并禁用，不传整组件 `disabled`，日期格与正常态同盒模型。
- 禁用观感由组件禁用变体与状态自答，禁 `dim` / `inert` / 禁用用途 `pointer-events: none` 包裹层兜底，禁用光标必须可见；包裹层只承担 basic 所需宽度形态。
- 原生控件传原生 `disabled`，组合控件传组级禁用；自定义可点 / 可键盘 / 可导航条目由骨架或皮肤在 JS 阻断动作。
- 清单（35）：collapse-group、button、calendar、cascader、card-select、check-list-box、checkbox、collapse、color-swatch、combobox、command、date-picker、disclosure、dropdown-select、filter-combobox、input、input-otp、menu、multi-select、number-field、number-range-input、number-stepper、password、radio、segment、select、slider、swipe-actions、switch、tabs、textarea、toggle、transfer、upload、tree；未实现禁用态的不配。
- check-list-box：`basic` 单实例清单（`CheckListBox` 本身即组形态）、`disabled` 整组禁用（组级 `disabled`）。

### variants — 变体 demo（按组件尺度分档）

- 控件型（button、badge、segment 等单屏即全貌）：所有外观变体共用一个 `variants.tsx` 枚举。
- 容器型（tabs、collapse、disclosure 等占满舞台）：每个变体单独 demo、单实例、文档逐变体挂载（`tabs/primary`、collapse / disclosure 的 borderless），默认形态归用法节 basic。
- 字段控件的扁平变体（`variant="flat"`）：每个带该 prop 的组件单独配 `flat.tsx`，单实例、只演示 flat，缺省的描边外壳归 basic；文档在 basic 后挂 `### 扁平` 小节。

### compact — 紧凑档 demo（`size` 支持 `compact` 的控件必有）

- 单实例、只放紧凑档：固定 `compact.tsx`，缺省形态归 basic，不做 regular / compact 对照——结构属性（direction / orientation / indicator）与尺寸档同律，只演示目标档。
- 形态随组件本体：CheckboxGroup / RadioGroup 用组形态、ListBox / CheckListBox 用自身容器、Button 单枚；条目内容与 basic 同源，只加 `size="compact"`。
- 覆盖面（7）：button、checkbox、radio、listbox、check-list-box、filter-combobox、dropdown-select；后者另含 trigger 宽度与文案行为。
- 档位增删同步本清单与组件口径条目。

### orientation — 方向 demo（有水平 / 垂直两种布局）

- 单独配方向 demo，以属性命名（`orientation.tsx`），单实例只放非缺省方向（纵向），横向归 basic（slider、tabs 即此口径）。

## 文档挂载

- zh.mdx 用法节末尾加 `### 禁用` 小节——一行概括 + `<ComponentPreview name="<name>-disabled" />`。
- 带 `label` 的表单控件在 basic 后挂 `### 标签` / `### 字段` 小节——一行概括 + `<ComponentPreview name="<name>-field" />`。
- 支持紧凑档的组件在 basic 后挂 `### 紧凑档` 小节——一行概括 + `<ComponentPreview name="<name>-compact" />`。
- 有 group 的组件（checkbox、toggle）不设组条小节——basic 即组条；`common.lineThrough` 一类特有属性自成小节挂对应 demo。
- 变体 / 方向 demo 在文档页各自小节挂载。
- 翻译欠账由 `content/docs/sync.json` 记账：结构改动当批同步英文则 slug 留白名单；仅 zh 改而英文未跟时移出白名单，发布前补齐并登记。

## 组件当前口径

改 demo 时同步对应条目。

- button：`basic` 单枚 primary、`status` 网格状态、`variants` 四个外观、`disabled`、`compact` 紧凑档单枚（`size="compact"`）。
- card：`basic` 静态卡配方（`card` + `bg-card text-card-fg` + md 档内层排布）、`button` 可点卡配方（叠 `card-button` 的原生按钮）；直接返回原生元素、根 `mx-auto` 居中令牌；文档页迁 `utility/card`。
- card-select：`basic` 单卡（checkbox 语义）、`group` 单选组、`multiple` 多选组（`mode="multiple"`）、`disabled` 禁单卡；`indicator.tsx` 单实例 `indicator={false}`，不进示例墙与注册表。
- checkbox：`basic` 用 `CheckboxGroup`、`line-through` 经 `common.lineThrough`（不堆裸多实例）、`disabled` 禁单控件、`compact` 组形态紧凑档；组条条目级禁用不单独配 demo。
- check-list-box：`basic` 单实例清单（受控）、`disabled` 整组禁用、`compact` 紧凑档（14px 方框、28px 行、行内距 px-2）。
- chip：`basic` 单行枚举七档配色（surface / primary / outline / success / warning / destructive / info 各一枚，`chip` + 该档配对串，标签直书档名）；无注册表条目。
- chip-group：basic 折叠触发钮（more 槽里的 Popover）用「text 按钮套 chip」——`data-variant="text"`，`trigger` 为 `<span className="chip bg-background text-foreground">+{hidden.length}</span>`，`mode="hover"`（悬停即开、移出延迟 200ms 关、聚焦可开、悬停面板期间不关）。
- date-picker 五件：`basic` 单日、`flat` 扁平外壳单实例、`range` 区间、`presets` 快捷区间（今天 / 昨天 / 最近 7 天 / 最近 30 天 / 本月 / 上月 / 今年七项，date-math 现算；快捷项多时桌面竖列变高不换行，窄屏单行横滚；日历旁挂 list 同显 + 紧凑档 33px）、`disabled`；均单实例直返组件（免居中容器豁免）。
- date-time-picker 三件：`basic` 单实例带 label（`firstDayOfWeek={1}`）、`flat` 扁平外壳单实例、`disabled`；均单实例直返组件。
- dialog：`basic` 触发钮 + 正文段落 + Continue 确认钮（`mx-auto w-full` 居中，尺寸档不变，宽度上限皮肤 20rem 自答）、`command` 四类命令式枚举。
- dropdown-select：`basic` 默认档（顶栏 / 侧栏语言切换，值常驻钮上，English / Chinese / Japanese）、`compact` 紧凑档、`narrow` 窄格（紧凑档 + 触发钮 `w-16`，值读全，选项 High / Mid / Low）；直接返回组件，只进文档页、不进示例墙；demo 归 `dropdown-select/`。
- disclosure 六件：`basic`、`borderless` 单实例、`direction` 单实例 `direction="up"`、`disabled`、`group` 原生 `name` 同名互斥组、`group-accordion` accordion 模式。
- ellipsis：`basic` 单实例长句（容器 `max-w-sm` 触发单行省略，触发钮默认 `View full text`）；只进文档页。
- drawer：`basic` 默认形态（不传 `drag`）、`expandable` 内置拖拽档（`drag` 布尔，bottom placement，拖拽调高度，骨架自管尺寸）；定制拖拽用 `DrawerDrag` + `useDrag` 自组，不进 demo。
- form 三件：`basic` 单 Form（浮动标签正本）、`fields` 多控件同挂（Input + Select + MultiSelect + FormSubmit，演示字段串联）、`columns={2}` 让 body 网格出两列 20rem 列轨，标题说明放 `header`、跨列全宽 FormSubmit 放 `footer`（按钮不进字段网格）。
- group：`basic` 三枚 outline 按钮拼胶囊 chip——group 页只讲胶囊容器，字段机制归 Field。
- cascader 五件：`basic` 带 label 单实例、`flat` 扁平外壳单实例、`label-top` 顶部标签单实例、`error` 选择不可用地区时 `invalid` + `error`（正常值不报错）、`disabled`；直接返回组件。
- field 四件：`basic` 无前缀单实例 Input 带 label（label 沉值线当占位，聚焦或有值浮进上边线豁口）+ `flat` 扁平外壳单实例 + `prefix` 带 leading / trailing 各一页（前缀在场标签常浮嵌进豁口，插槽落值区文字带）+ `label-top` 顶部标签单实例；直接返回组件。
- input 六件：`basic` 前后置插槽、`flat` 扁平外壳单实例带种子值、`field` 单实例带 label、`label-top` 顶部标签单实例、`error` 输入不合法邮箱时 `invalid` + `error`（正常值不报错）、`disabled` 带种子值；直接返回组件。
- line-chart：`basic` 四系列时序线叠卡面（`card bg-card p-4 text-card-fg`）、`area` 双系列面积；取色由组件按系列数自答——≤5 系列走 `mono` 同族阶梯、≥6 走 `fixed` 分类色板；demo 不传 `stroke`、不设 `--chart-palette-mode`（判据见 `ui/components/line-chart.md`）。
- list：`basic` + `vertical` 两个 demo；竖排只放 2 条短标题（媒体通栏 + 独立卡面，不带 description），避免 4:3 舞台装不下；真实用法以 `templates/article-list` 承载，模板不进示例墙。
- listbox：`basic` 分组任务清单（`ListBox` + 组头）、`compact` 紧凑档（28px 行、去行分隔线、组头收紧）。
- masonry：基本是图片墙——Masonry 挂 Image（skins）条目，高度内联 `aspectRatio` 按图片比例错落、不依赖图片加载；每张 `previewSrc`（同 seed 低清小图）渐进加载、`fullSrc` 点击放大；图源 picsum.photos，seed 固定。`load-more` 是懒加载图片墙——照片池 seed 固定 15 张，初始 6 条、哨兵触底每次追加 3 张，池尽 `hasMore` 停观察；`root` 指向哨兵最近滚动容器；条目内联 `aspectRatio` 预留尺寸；滚动加载 API 归 `utils/use-load-more` 文档。
- number-field 五件：`basic` 前后置插槽裸用、`flat` 扁平外壳单实例带种子值、`field` 双实例（Quantity 裸用带 description、Price 由 `FormField` 包住做 blur 校验且带 prefix）、`label-top` 顶部标签单实例、`disabled` 带种子值；行内步进器归 `number-stepper/`。
- number-stepper 两件：`basic` 行内步进器——Card 内购物清单多实例步进（qty 受控 Map + 小计汇总，不进示例墙）、`disabled` 带种子值。
- number-range-input 两件：`basic` 受控区间（useState 正本、`startPlaceholder="Min"` / `endPlaceholder="Max"`、`maxLength={5}`）、`disabled` 带种子值；直接返回组件。
- password 六件：`basic` 无标签密码框、`flat` 扁平外壳单实例带种子值、`field` 单实例带 label（多行域标签正本）、`label-top` 顶部标签单实例、`error` 少于 8 位时 `invalid` + `error`（正常值不报错）、`disabled` 原生禁用；直接返回组件。
- popover：basic 是自定义内容面板不是菜单——设置卡式面板（面板标题 + 分节分段控件与开关，形态呼应 `appearance-panel.md` 但不读写全局状态），只演示「内容完全自定义」；`alignX` start / center / end 三实例枚举保留，内容面板给固定宽度档。
- progress：basic 根带 `w-full` 通栏（示例墙缩放内层列向 `items-center` 只居中不撑宽，无定宽根缩成 fit-content）；按钮按阶段出：idle 只 `Start`；running 出 `Pause` / `Abort` / `Reset`；paused 首钮换 `Resume`、`Abort` / `Reset` 留守；complete / aborted 只余 `Reset`。
- radar：`basic` 双系列（Litefy / Baseline）不传 `color`——首档吃 `anchored` 的 `--chart` 锚定色，次档吃首档邻域（40° 外最近分类色），与图例、悬停高亮同源。
- radio：`basic` 用 `RadioGroup`、`disabled` 整组禁用、`compact` 组形态紧凑档（14px 圆环、28px 行、无外环光环）。
- density：两张 `card` 并排对照（Standard / Compact，同套 `Input` + `SegmentGroup` + 按钮）——`compare` 仅右卡挂 `density-compact`；`restore` 是一张 `density-compact` 卡内嵌 `density-regular` 块（紧凑面板里的标准控件块）；文档页迁 `utility/density`。
- segment：场景为选常用字号（12 / 14 / 16 / 18），组上方带 `Font size` 标签（`text-sm font-label tracking-label case-label`）——`basic` 受控默认 14、`variants` 只演示 borderless 默认 16、`disabled` 整组禁用；纯文字方案另设一例：`text-equal`（长短混合标签 `Status`：All / In progress / Completed，等宽分栏，无按内容宽档）。
- select / multi-select：`basic`（未选中态）、`flat`（扁平外壳单实例带默认选中值）、`field`（单实例带 label，已选值让标签上浮）、`label-top`（顶部标签，带默认选中值）、`error`（select 选中不支持项 / multi-select 超过 2 项时 `invalid` + `error`，正常值不报错）、`disabled`；field 只演示标签与触发同体，不配回显段；按钮触发形态归 `dropdown-select/`，`select/` 不再配 `dropdown`。
- native-select 两件：`basic` 分组选项受控单实例、`flat` 扁平外壳单实例带默认选中值；直接返回组件。
- combobox 四件：`basic` 静态候选带 label 单实例、`flat` 扁平外壳单实例、`async` 异步分页检索、`disabled`；直接返回组件。
- slider：`variant.tsx` 单实例 cell、`orientation.tsx` 单实例纵向，以属性命名；文档 zh 变体节挂 `slider-variant`、垂直方向节挂 `slider-orientation`，只进文档页。
- sparkline：`basic` 三张 stat 卡（area / line / bar）走默认 `tone="chart"`；`trend` 同结构、`tone="trend"` 演示涨跌语义色——折线用语义前景档、面积与柱用语义背景档、变动文字用语义前景档；`tone="current"` 归 API 表。
- steps：额外 `vertical.tsx`——纵向步骤内联每步 `content`，页脚导航按钮由使用方组合，终结态同 basic（走完 Next 隐去、Back 留守）；向导场景归 Steps，不设独立向导组件。
- table：`basic`、`selectable`（`selectable` + 受控 `selectedKeys` / `onSelectionChange`，`rowKey` 取 title，表头全选与行原生复选框，表格下方回显已选数）、`zebra`、`collapse`（折叠列）、`virtual` 各一页；`filter`（整页查询组合，文档页以 `stage="page"` 挂载）——头行标题 + 一行说明，查询条用 `labelPlacement="top"` 的 Input / Select 摆常用条件，不常用条件折进 `Popover` 面板（草稿态 + Reset / Apply，触发钮带已启用计数），另有主操作钮；筛好的行交给纯展示 Table（带行操作 text 钮与空态），底部左侧计数 + 右侧 Pagination（页容量切换）；数据与选项归 `table/data.ts`；文档页 `component/table` 挂载。
- tabs：`basic` 默认 line、`button` / `card` 变体各一页（容器型逐变体单实例）、`orientation` 纵向、`disabled` 整组禁用；browser / muted / slash 变体已撤。
- multi-combobox：`basic` 静态候选（6 个姓名，预选 1 个，居中容器内定宽 16rem）——演示「输入常驻 → 候选 → 已选」三段版式与行尾删除；不做浮层与确认，宿主（DataTable 筛选面板）自备 Reset / Apply。
- data-table：`filter`（确认式列面板，挂 `DataTableFilter` 单一成品，四列型一次接齐）——列头漏斗开「搜索 + 值清单」，`ValueRow` 整行 checkbox、草稿态，底部 `Reset` 只清草稿 / `Apply` 才落规则；文字列（Task / Owner）值区换 `MultiCombobox`（Owner 演示 `filterFetcher` 服务端检索，Task 用数据去重值），枚举 / 数字列仍是搜索 + 勾选；日期列换 `DatePicker mode="range"` + 今天 / 未来 7 天 / 本月快捷项，两端落 `between`、单端落 `before` / `after`（`between` 必须两端齐备）；高级筛选用 FilterCombobox，作为兄弟节点外置在表格上方（`flex flex-wrap items-end gap-2` 筛选条 + `flex-col gap-3` 容器，表格本身不出工具栏），高级筛选规则先在 demo 侧筛成数据再交给表格叠加列头筛选；数据（任务清单、列配置、`ADVANCED_FIELDS`）归 `data-table/data.ts`，`toQueryRules` 把 FilterCombobox 单值 is / isNot 对齐执行器字符串数组契约；文档页 `component/data-table` 以 `stage="page"` 挂载。
- data-table-filter：文档页 `component/data-table-filter` 用法节以 `stage="page"` 直接挂 `data-table/filter`（无瘦身变体 demo）。
- filter-combobox：`basic`（组合筛选器，标准控件高度 trigger，唯一档）、`i18n` 语言切换、`disabled`；无 `size` prop，不配 `compact`。
- textarea 六件：`basic` 单实例带 label（多行域标签正本）、`flat` 扁平外壳单实例带种子值、`field` 浮动标签字段形态、`label-top` 顶部标签单实例、`error` 少于 20 字时 `invalid` + `error`（正常值不报错）、`disabled` 原生禁用；直接返回组件。
- toast：`basic` 命令式七钮分两行（上 4：成功 / 错误 / 警告 / 信息；下 3：可关闭 / 长串 / promise）——长串为无空格长 URL，演示静置单行省略、悬停展开或固定后 `wrap-anywhere` 断行全文；均只给 `content` 一句话；组件本身即堆叠形态，连点成摞，不设 stack 钮。
- toggle：条目一律图标钮（Bold / Italic / Underline，`attrs` 传 `aria-label`）。`basic` 用 `ToggleGroup`（受控三态）、`variants` 只演示 `borderless`、`disabled` 整组禁用并带种子值。
- upload 两件：`basic` 默认单选——只传 `accept` / `maxSize`，一份文件、再传直接替换，列表逐条进度与移除；`multiple` 多选——`multiple` + `maxCount={5}`，一次多文件累积、超出才提示，文档「多选」小节挂 `upload-multiple`，不进示例墙；共用进度假体归 `app/demos/upload/mock-upload-xhr.ts`（非 demo 文件，统一实现 hook 所需 `addEventListener`）。

## 多实例边界

多实例只在下列形态合法：

- 组条 / group 本体：CheckboxGroup、ToggleGroup、RadioGroup、SegmentGroup 等。
- 场景件与被演示机制同 demo：Dialog / Drawer / Toast / Steps / Progress / Form / Upload 的触发按钮、表单协作、命令式 API。
- 组形 / 场景语义：`disclosure/native-group` 同名互斥组、`swipe-actions` 多行列表、`number-stepper/basic` 购物清单步进。

## 相连堆叠的同族条目

demo（disclosure native 组、collapse 组等消费端成组的形态）条目不各自带阴影：整组投影归外根容器（skin-rules 18），条目串剥阴影（`shadow-none`）、间以分隔线。

## 模板 demo（templates/）

- 页面壳统一用 div，禁用 `<main>`——站点详情页已有 main landmark，demo 内不得再包一层 main。
- demo 内边距逐层对齐参考稿。`templates/download-list` 按 GitHub Releases：页面壳 `px-4 py-4 md:px-6 md:py-8`（GitHub container px-4）；release 区不包框（section 去 bg-background / border / 边框分隔线）；header 行 py-1、描述 mt-2、Disclosure mt-3、List mt-3、reactions mt-3；Assets 标题 `text-h3 font-strong` + Counter 徽标；List 的 content / body / field 槽位骨架零内边距。
- `templates/download-list`：`Disclosure variant="native"`（原生 details + summary）折叠 Assets + `List` 紧凑字段行（Package 图标 + 加粗无下划线文件名链接 + sha256 / 复制 + 大小 / 时间，底部表情反应行）；List 传 `orientation="auto"` 按容器实测宽（640px 断点）在 row / card 间切换——row（桌面）：name 靠左，body（sha256 + 复制 + 大小 + 时间）`data-[layout=row]:ml-auto data-[layout=row]:justify-end` 右贴行尾，间隔走皮肤 gap-x-3，超宽省略（文件名链接 truncate、sha256 连写 `sha256:<hash>` 整串 `max-w-[250px]` 可收缩（复制值同含前缀）、大小 / 时间 shrink-0 且 muted），放不下自动折行且折行后整行 start 对齐（flex-wrap，不引入 grid）；card（窄容器）：item 行内距 `p-2 px-4`、卡间 gap-2，body 转 `flex-row flex-wrap items-center justify-end gap-x-2.5 gap-y-1`——name 与 sha256 字段 `min-w-full` 各占一行，sha256 整串 `max-w-[250px]` 截断 + 复制钮（size-4 图标）紧跟文本，大小 / 时间同行右对齐紧挨；field 空 label 与值间 gap 归零、去字段间发丝线、fieldValue 左对齐；文件名行单行省略（加粗无下划线，图标 muted）。
- `templates/app-gallery`：card 卡面 + 主色背景色块居中放图（共享 hook `useDominantColor`，`@/ui/utils`）+ 应用名 + 末行末尾 outline chip 包 text 下载按钮 / 价格，不用 Avatar 不用 Button，不新增 Grid 组件。
- 列表富槽位场景归 `templates/article-list`；发布资产与应用商店两类场景并存。