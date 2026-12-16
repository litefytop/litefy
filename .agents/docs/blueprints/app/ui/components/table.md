# Table 骨架（app/ui/components/table.tsx）

做什么：Table 骨架——职责（用户定 2026-12-08 拆分，同日二次拆分为分文件双成品）：本文件 = 渲染引擎 + Table 成品——

## 组合

- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`
- [use-virtual-scroll](../utils/use-virtual-scroll.md) — 使用其 `useVirtualScroll`

## 步骤

- 职责（用户定 2026-12-08 拆分，同日二次拆分为分文件双成品）：本文件 = 渲染引擎 + Table 成品——
  - **引擎 `TableGrid`**：双层表格渲染（colgroup、头体两表、空态、斑马纹、虚拟切片、折叠列、caption），经 `renderHeadCell(column, index)` / `onRowClick(event, key)` / `onToggleRow(key)` / `toolbar` / `collapsed` / `frameRef` 等回调对数据操作开放挂点；`renderHeadCell` / `toolbar` 现由 DataTable 消费（见 data-table.md），行点击 / 选择挂点待后续重建——Table-only 引入不携带数据操作代码，DatePicker / Popover / filter-query / ButtonRoot 依赖不随 Table 引入
  - **`Table`（普通表格，纯展示）**：按列配置渲染、caption 说明块、空态与加载、斑马纹、虚拟滚动、折叠列单元格、窄屏 `data-label` 数据发布、`headExtra` 附加行；**不带任何数据操作**——无排序、无筛选、无行选择、无列显隐 / 拖动 / 工具栏；列配置里的 `sortable` / `compare` / `filterable` / `filterType` / `options` / `filterFetcher` 六项由 DataTable 消费、Table 忽略；`customSort` 暂无消费方
  - 原语 `TableRoot`（根 div）/ `TableHead` / `TableBody` / `TableBase`（`tableLayout: fixed`）照旧导出；共享值行原语 `ValueRow` 也在本文件导出——整行 Checkbox 的原生 label（值文案入 children，点文案即切换，选中态由复选框指示器承担、不叠尾部勾，`checked` 支持三态 `indeterminate`），由 DataTable 的筛选值清单与列顺序行消费；共享类型 `TableColumn`、`SortState`（含可选 `sequence?: string[]`）、`SortDirection`、`TableFilterType`、`TableTexts`、`TableControlClassNames`、`TableClassNames`、`TableProps` 都在本文件
  - Filter 组件删除（用户定 2026-12-08）：不设独立高级筛选组件；`toolbarExtra` 槽由 DataTable 转给消费方自组合（如 FilterCombobox 触发钮）；`FilterRule[]` / `FilterOperator` 契约唯一正本在 `utils/filter-query.ts`。选中数回显与批量操作不归表格——表格不出第二行，消费方经 Pagination 的 `summary` 槽承载
  - 引擎共享常量（数据表格重建时消费）：`SELECTION_KEY`（选择列内部键 `__selection`）、`SELECTION_COLUMN_WIDTH`（44）、`MIN_COLUMN_WIDTH`（64）、`INTERACTIVE_ROW_SELECTOR`（行点击选中的交互元素排除表选择器）；`DEFAULT_ROW_HEIGHT = 45` 模块内私有，Table 缺省 45

### 列宽模型（用户定 2026-12-09，AG Grid 式数字列宽）

- 单一真值：列宽是骨架算出的整数 px 数组，不由表格布局或单元格内容推导——头体两张表吃同一数组、同一 `width` 与同一 `min-width`，结构上不可能不一致；不用百分比、不用固定手调数字、不用滚动条沟槽预留
- 每列宽度三来源，全部为 px：列定义 `width`（起始宽）、`minWidth` / `maxWidth`（钳位）、表头自然宽（下限）
- 解析顺序：`下限 = max(64, minWidth ?? 0, 表头自然宽)`；`起始 = clamp(width ?? 下限, 下限, maxWidth ?? ∞)`；钳位保证列永不窄于表头自然宽（表头不折行律的落点）
- 可用宽取表体容器 `clientWidth`：表体是唯一持滚动条的一层，滚动条占宽只从它的内容区扣除，表头表体因此读到同一真值，不需要测量滚动条宽再补偿
- 余量分配：可用宽大于起始总和时，剩余按 `span` 权重分给未达 `maxWidth` 的列，取整后不足的像素逐列 +1 补齐；没有可增长的列时表格比容器窄、右侧留空，不越 `maxWidth`
- 总和超出可用宽：不压缩任何列，容器 `min-width` 取总和，由卡片容器横向滚动兜底
- 选择列（数据表格重建时的 `selectable`）：固定 44px，不参与 `span` 分配
- 重排时机：数据量跨越滚动阈值（表体滚动条出现 / 消失）时可用宽变化、列宽整体重分配一次；翻页、换数据、改每页行数不触发（宽度不读单元格内容）；容器宽度变化经表体 `ResizeObserver` 触发
- 首帧未测到可用宽（0）时按下限总和排版，`useLayoutEffect` 内测到即重排，不落在绘制之后
- `styles.table` 与消费方内联 `width` 被骨架写胜出——列宽对齐优先于外部覆盖

### 结构 / 槽位

- 列 `TableColumn`：`key`（兼作默认表头与取值字段）、`header`、`render(row)`（缺省 `String(row[key] ?? "")`）、`align`（默认 `left`）、`className`、`span`（剩余宽分配权重，默认 1）、`width` / `minWidth` / `maxWidth`（px，见列宽模型）、`collapse`（该列单元格折叠为单行省略 + `title` 提示，点击展开不回收，见行为节）双方通用；`sortable` / `compare` / `filterable` / `filterType` / `options` / `filterFetcher` 由 DataTable 消费，`customSort` 暂无消费方；`filterFetcher` 的形状 `{ keyword, page, size } → { list, total }` 与 `TableFilterFetcher` / `TableFilterFetcherParams` 类型同在本文件导出
- 双层结构（双方共用引擎）：表头与表体各一个 `table`，各自带内容相同的 `colgroup`（只含可见列、每列内联 px 宽）；骨架恒渲染 `<div className={classNames?.frame}>` 包住 `TableHead` 与 `TableBody`——边框、背景、阴影与唯一横向滚动载体（`overflow-x-auto`）归皮肤 frame 槽，根 div 只剩外层包裹（用户 `className` + `styles.wrapper`）；滚动契约：卡片容器只滚 x（y 轴不滚）、表体只滚 y（x 轴裁切），虚拟滚动的滚动监听与容器 ref 挂表体，表头不滚、随卡片容器 x 向滚动；不预留滚动条沟槽（禁 `scrollbar-gutter`），滚动条外观一律由方案全局层统一（`schemes.md`「逐案签名」第 5 条），骨架与皮肤不得设置任何 scrollbar 样式；头体容器各内联 `min-width`（列宽总和的像素串），头体始终同宽同移；两张表内联 `width` 同为该总和（`table-layout: fixed`），表体可用宽较表头少一条滚动条时，表头右侧空出的正是滚动条轨道位；`caption` prop（`React.ReactNode`）为真时根 div 内、卡片容器上方渲染说明块 `<div id={captionId} className={classNames?.caption}>{caption}</div>`（`captionId` 由 `useId` 生成），不渲染 `<caption>` 元素，说明块在卡片边框之外、不随横向滚动移动，头体两个 `table` 经 `aria-labelledby={captionId}` 获得可访问名称
- 表头自然宽测量：引擎把 `head.content` 包进 `<span data-head-content>`（单行 flex 容器，`data-align` 由列 `align` 发布）；`[data-head-label]` 只承载表头文案（单行截断容器），图标、拖动手柄、筛选钮一律是它的兄弟、`shrink-0`；口径 = `label.scrollWidth`（截断态仍返回内容宽）+ 兄弟 `offsetWidth` 之和 + `columnGap × 间隔数` + 头格左右内距，取整；触发时机 = 首绘前 `useLayoutEffect`、列集合签名变化、`document.fonts.ready` 后一次、表头行 `ResizeObserver` 兜底；未测列的权重分母按下限
- 表头不折行律（用户定 2026-12-08，本次改口径）：表头是单行结构——文案截断、配件不换行；列宽下限抬到表头自然宽，放不下走卡片容器横向滚动；省略号只在 `maxWidth` / `width` 把列压到表头自然宽以下时出现
- 表体单元格带 `data-label`（取该列字符串 `header`；非字符串表头不发）——消费方自建窄屏形态时的列名数据来源，皮肤自身不换形
- 根 div 合并 `styles.wrapper`；`styles.table` 给两个 `table`
- `headExtra`：thead 尾渲染的额外行节点（消费方自带 `<tr>`）；批量行已废除——表格不出第二行
- `classNames` / `styles` 槽位：`table / col / caption / frame / head / headContent / headRow / headCell / headLabel / headActions / body / row / cell / cellCollapse / empty` 双方通用（`headActions` 只由 DataTable 的表头操作行消费）；数据操作槽 `filterButton / filterPanel / sortGroup / sortButton / sequenceList / sequenceRow / panelInput / valueSearch / valueList / valueRow / numberList / numberRow / addCondition / conditionRow / panelFooter / toolbar / columnsButton / columnsPanel / columnsRow / columnsRowLabel / dragHandle / date / checkbox / multiCombobox` 由 DataTable 消费（`sortButton` 是枚举列排序面板内的升序 / 降序快捷钮槽，标准 44px 命中区，用户定 2026-12-16），`sortIcon / panelTabs / panelTab / panelBody` 暂留（行选择 / 面板分页未重建）；`date` / `checkbox` / `multiCombobox` 是控制槽（对象，非字符串），皮肤整包注入嵌套件皮肤，消费方可在其上细调；`styles: wrapper / table`；`caption` 作用于卡片上方说明块、`frame` 作用于卡片容器
- `dragHandle`：列顺序行与枚举序列行共用的拖柄槽（`data-drag-handle` 原生 button），指针拖拽内核 `utils/use-drag`，触屏靠 `touch-action: none` 起拖，不依赖 HTML5 拖放
- 键盘：Table 自身无可聚焦通路；消费方经 `render` / `header` 渲染的可聚焦元素自然进入 Tab 序

### 行为 / 状态

- 渲染管线（Table）：`data → 列渲染`；`data` 不被原地修改；过滤后为空走空态分支（Table 无过滤，数据即空即走）
- 斑马纹：`zebra?: boolean`（默认 `false`，双方可用）；开启后奇数数据行 `<tr>` 带 `data-zebra="odd"`，按数据索引而非 DOM 位置标记——占位行、空态行不参与，虚拟滚动切片不错位；样式归皮肤
- 性能约束：虚拟滚动——`virtual?: boolean`（默认 `false`）+ `rowHeight?: number`（默认 45 = 44px 控件档行高 + 1px 行分隔，须与皮肤实际行距一致）+ `bodyHeight?: number`（表体滚动视口高度 px，用户定 2026-12-16：虚拟可见行数按它除以行高向上取整、体容器同步写 inline maxHeight，不传走皮肤缺省档）；基于 `useVirtualScroll`（utils）只渲染可见区间 + 上下各 8 行 overscan；滚动监听与容器 ref 挂在体容器上，与列宽测量用的同一个 ref 合并（体容器同时是可用宽来源），hook 的定高 style 不使用；`tbody` 两端渲染 `aria-hidden` 占位行（单格 `colSpan`、内联 height，不带行类与边框）；空态走空态分支不切片；约束：行高必须恒定，内容换行会错位（fixed 布局 + 长文本需业务自行控制单行）
- 单元格折叠（双方可用）：`column.collapse: true` 的数据列单元格内容包进内部 `CollapseCell`（`<button type="button">`，`classNames.cellCollapse` 槽）——折叠态单行 CSS 省略（纯 CSS 起始，首渲染零抖动）；`title` 原生提示仅在截断态出现（骨架测 `scrollWidth > clientWidth` 判定，只控 title 显隐不写回尺寸，`ResizeObserver` 随容器宽与内容重测）；点击完全展开（`data-expanded`，多行完整展示）且不回收、展开后无提示；展开改变行高，与 `virtual` 定高约束互斥，虚拟表格不应对可展开行开启 `collapse`
- 行 key：行身份单一由 `rowKey?: (row: T) => string` 提供，行 React key 与选择键同源——React key 取 `rowKey?.(row) ?? i`；`getKey` 不再存在（与 ListBox/Masonry 的项级 `getKey` 分域并存）
- 空态：可见行集为空时渲染单行 `td colSpan={可见列数}`，内容 `empty ?? (loading ? "Loading..." : "No data")`
- 表头文字：`column.header ?? column.key` 包进 `<span data-head-label className={classNames?.headLabel}>` 直出（单行截断，不折行）；列宽下限自动抬到表头自然宽（见列宽模型）
- 表头 `th scope="col"`：输出 `data-col`（列 key，测量键）与 `data-align`；Table 头格只出文案 span，不发任何操作属性（`aria-sort` / `data-sortable` / `data-sorted` / `data-filterable` / `data-filtered` 由 DataTable 发出）
