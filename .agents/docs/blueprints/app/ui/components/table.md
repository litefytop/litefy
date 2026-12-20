# Table 骨架（app/ui/components/table.tsx）

- 做什么：Table 骨架——渲染引擎 `TableGrid` + 表格 `Table`（展示列与行选择）。

## 组合

- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`
- [ellipsis](./ellipsis.md) — 使用其 `Ellipsis`、`EllipsisClassNames`
- [use-virtual-scroll](../utils/use-virtual-scroll.md) — 使用其 `useVirtualScroll`

## 步骤

- **引擎 `TableGrid`**：双层表格渲染（colgroup、头体两表、空态、斑马纹、虚拟切片、折叠列、caption、行选择），经 `renderHeadCell(column, index)` / `frameRef` 等回调开放挂点；`renderHeadCell` 现由 DataTable 消费；`selectable` 开选择列时由引擎自己渲染表头全选与行复选框（不调 `renderHeadCell`）——Table-only 引入不携带数据操作代码，DatePicker / Popover / filter-query / Button 依赖不随 Table 引入。
- **`Table`**：按列配置渲染、caption 说明块、空态与加载、斑马纹、虚拟滚动、折叠列单元格、窄屏 `data-label` 数据发布、`headExtra` 附加行、行选择；排序 / 筛选归 DataTable——无排序 / 筛选 / 列显隐 / 拖动 / 工具栏；列配置 `sortable` / `compare` / `filterable` / `filterType` / `options` / `filterFetcher` 六项由 DataTable 消费、Table 忽略；`customSort` 暂无消费方。
- 原语 `TableRoot`（根 div）/ `TableHead` / `TableBody` / `TableBase`（`tableLayout: fixed`）照旧导出；`SelectionCheckbox` 也在本文件导出——选择列用的原生 `input[type=checkbox]`（`checked` / `indeterminate` / `onCheckedChange`，ref 同步半选态，`Enter` 触发 click），表头全选与每行复选框共用；`ValueRow` 也在本文件导出——整行 Checkbox 的原生 label（值文案入 children，点文案即切换，选中态由复选框指示器承担，`checked` 支持 `indeterminate`），供消费方自组筛选 / 列面板行；类型 `TableColumn`、`SortState`（含 `sequence?: string[]`）、`SortDirection`、`TableFilterType`、`TableTexts`、`TableControlClassNames`、`TableClassNames`、`TableProps` 均在本文件。
- 表格不自带工具栏：DataTable 不渲染工具栏、不收外挂槽，筛选条与列选择器由消费方作为兄弟节点外置在表格上方（同表格页模板）；`FilterRule[]` / `FilterOperator` 契约正本在 `utils/filter-query.ts`；选中数回显与批量操作不归表格，消费方经 Pagination 的 `summary` 槽承载。
- 引擎共享常量：`SELECTION_KEY`（`__selection`）、`SELECTION_COLUMN_WIDTH`（44）、`MIN_COLUMN_WIDTH`（64）、`INTERACTIVE_ROW_SELECTOR`（行点击选中排除表选择器）；`DEFAULT_ROW_HEIGHT = 45` 私有，Table 缺省 45。

### 列宽模型（AG Grid 式数字列宽）

- 单一真值：列宽是骨架算出的整数 px 数组，不由布局或内容推导——头体两表吃同一数组、同一 `width` / `min-width`；不用百分比、不手调数字、不预留滚动条沟槽。
- 每列宽度三来源（px）：列定义 `width`（起始）、`minWidth` / `maxWidth`（钳位）、表头自然宽（下限）。
- 解析顺序：`下限 = max(64, minWidth ?? 0, 表头自然宽)`；`起始 = clamp(width ?? 下限, 下限, maxWidth ?? ∞)`；列永不窄于表头自然宽。
- 可用宽取表体容器 `clientWidth`：表体是唯一持滚动条的一层，滚动条占宽从其内容区扣除，头体读同一真值。
- 余量分配：可用宽 > 起始总和时，剩余按 `span` 权重分给未达 `maxWidth` 的列，取整不足像素逐列 +1；无可增长列时右侧留空，不越 `maxWidth`。
- 总和超出可用宽：不压缩列，容器 `min-width` 取总和，卡片容器横向滚动兜底。
- 选择列（`selectable`）固定 44px，不参与 `span` 分配。
- 重排时机：数据量跨越滚动阈值时重分配一次；翻页 / 换数据 / 改每页行数不触发；容器宽度变化经表体 `ResizeObserver` 触发。
- 首帧可用宽为 0 时按下限总和排版，`useLayoutEffect` 内测到即重排。
- `styles.table` 与消费方内联 `width` 被骨架写胜出。

### 结构 / 槽位

- 列 `TableColumn`：`key`（兼默认表头与取值字段）、`header`、`render(row)`（缺省 `String(row[key] ?? "")`）、`align`（默认 `left`）、`className`、`span`（剩余宽权重，默认 1）、`width` / `minWidth` / `maxWidth`（px）、`collapse`（内容交 `Ellipsis`）；`sortable` / `compare` / `filterable` / `filterType` / `options` / `filterFetcher` 归 DataTable；`filterFetcher` 形状 `{ keyword, page, size } → { list, total }` 与类型 `TableFilterFetcher` / `TableFilterFetcherParams` 在本文件导出。
- 双层结构：表头与表体各一个 `table`，各带内容相同的 `colgroup`（可见列 + 内联 px 宽）；骨架恒渲染 `<div className={classNames?.frame}>` 包住 `TableHead` 与 `TableBody`——边框、背景、阴影与唯一横向滚动载体（`overflow-x-auto`）归皮肤 `frame` 槽，根 div 只剩外层包裹（`className` + `styles.wrapper`）；滚动契约：卡片容器只滚 x、表体只滚 y（x 裁切），虚拟滚动监听与容器 ref 挂表体，表头不滚、随卡片容器 x 向滚动；禁 `scrollbar-gutter`，滚动条外观由方案全局层统一，骨架与皮肤不设 scrollbar 样式；头体容器各内联 `min-width`（列宽总和），两表内联 `width` 同为该总和（`table-layout: fixed`）；`caption` 为真时在卡片容器上方渲染 `<div id={captionId} className={classNames?.caption}>{caption}</div>`（`useId` 生成），不渲染 `<caption>`，不随横向滚动，头体两表 `aria-labelledby={captionId}`。
- 表头自然宽测量：`head.content` 包进 `<span data-head-content>`（单行 flex，`data-align` 由列 `align` 发布）；`[data-head-label]` 只承载文案（单行不折行、不截断），图标 / 拖柄 / 筛选钮是其兄弟且 `shrink-0`；子项按行归组——带 `data-head-break` 的兄弟另起一行，其余与前一子项同行；每行宽 = 行内各子项自然宽之和（文案与兄弟件均取 `scrollWidth`）+ `columnGap × 间隔数`，表头自然宽取各行最大值 + 头格左右内距，取整；时机 = 首绘前 `useLayoutEffect`、列集合签名变化、`document.fonts.ready` 后一次、表头行 `ResizeObserver`；未测列权重分母按下限。
- 表头不折行律：表头文案不折行、不截断——不设 `text-ellipsis` / `overflow-hidden`，列宽下限抬到表头自然宽，放不下走卡片横向滚动；带 `data-head-break` 的兄弟落第二行时自然宽取各行最大值，不把两行宽度相加。
- 表体单元格带 `data-label`（该列字符串 `header`；非字符串表头不发）。
- 根 div 合并 `styles.wrapper`；`styles.table` 给两个 `table`；`headExtra` 为 thead 尾额外行（消费方自带 `<tr>`）；不出第二行。
- 槽位：`table / col / caption / frame / head / headContent / headRow / headCell / headLabel / headActions / body / row / cell / empty` 通用（`headActions` 只由 DataTable 消费）；数据操作槽 `filterButton / filterPanel / sortGroup / sortButton / sequenceList / sequenceRow / panelInput / valueSearch / valueList / valueRow / numberList / numberRow / addCondition / conditionRow / panelFooter / dragHandle / date / checkbox / multiCombobox / ellipsis` 由 DataTable 消费（`sortButton` 是枚举列排序面板快捷钮槽，44px 命中区）；`selection` 槽作用于选择列的原生复选框；`sortIcon / panelTabs / panelTab / panelBody` 暂留；`date` / `checkbox` / `multiCombobox` / `ellipsis` 是控制槽（对象），皮肤整包注入嵌套件皮肤；`styles: wrapper / table`；`caption` 作用于卡片上方说明块、`frame` 作用于卡片容器。
- `dragHandle`：枚举序列行拖柄槽（`data-drag-handle` 原生 button），指针拖拽内核 `utils/use-drag`，触屏靠 `touch-action: none`，不用 HTML5 拖放。
- 键盘：Table 自身无可聚焦通路；`render` / `header` 中的可聚焦元素与选择列原生复选框自然进 Tab 序；`Enter` / `Space` 由原生复选框或 `SelectionCheckbox` 的 `Enter` 处理切换选中。
- 行选择（双方可用）：`selectable?: boolean`（默认 false）+ `selectedKeys?: string[]` / `defaultSelectedKeys?: string[]` / `onSelectionChange?: (keys: string[]) => void`；`selectable` 为真且列集合里没有 `SELECTION_KEY` 时，`gridColumns` 在首位补一列 `{ key: SELECTION_KEY, header: "", align: "center" }`，列宽固定 44px、不参与 `span` 分配；选中键按 `keyOf`（`rowKey`，缺省索引）。受控看 `selectedKeys !== undefined`，内部态初始取 `defaultSelectedKeys`；单行切换以 `filter` + append 维护数组，表头全选切换：全选时从选中集合移除当前所有行键，否则并集补入未选行键。`selectable` 为假时选中集合与行键序列走共享空常量，不建 `Set`、不遍历 `rows` 取键（未启用选择的表格零计算开销）。表头全选复选框 `aria-label="Select all rows"`、`checked=allSelected`、`indeterminate=someSelected && !allSelected`；行复选框 `aria-label="Select this row"`；行 `<tr>` 带 `data-selected`（选中时）与 `data-selectable`，点击行只在目标不命中 `INTERACTIVE_ROW_SELECTOR` 时切换该行，复选框自身点击由 `input` 命中排除不双触发。

### 行为 / 状态

- 渲染管线：`data → 列渲染`；`data` 不原地修改；过滤后为空走空态。
- 斑马纹：`zebra?: boolean`（默认 `false`，双方可用）；开启后奇数数据行 `<tr>` 带 `data-zebra="odd"`，按数据索引标记——占位行、空态行不参与；样式归皮肤。
- 虚拟滚动：`virtual?: boolean`（默认 `false`）+ `rowHeight?: number`（默认 45 = 44px 控件行高 + 1px 行分隔，须与皮肤行距一致）+ `bodyHeight?: number`（表体视口高 px；虚拟可见行数按它除以行高向上取整、体容器同步写 inline maxHeight，不传走皮肤缺省）；基于 `useVirtualScroll` 只渲染可见区间 + 上下各 8 行 overscan；监听与 ref 挂体容器并与列宽测量共用一个 ref，hook 定高 style 不用；`tbody` 两端渲染 `aria-hidden` 占位行（单格 `colSpan` + 内联 height，无行类与边框）；空态不切片；行高必须恒定，内容换行会错位。
- 单元格折叠（双方可用）：`column.collapse: true` 的数据列单元格交 `Ellipsis`（`classNames.ellipsis`）——放得下纯文本，放不下单行省略 + 行尾「查看全文」触发钮，点击在 `PopoverContent` 浮层展示全文（可选中复制、Esc 与外部点击关闭、焦点回触发钮）；行高恒定，与 `virtual` 兼容；`render` 返回值同样走它。
- 行 key：`rowKey?: (row: T) => string` 单一提供，React key 取 `rowKey?.(row) ?? i`；无 `getKey`。
- 空态：可见行集为空渲染单行 `td colSpan={可见列数}`，内容 `empty ?? (loading ? "Loading..." : "No data")`。
- 表头文字：`column.header ?? column.key` 包进 `<span data-head-label className={classNames?.headLabel}>` 直出（单行不折行、不截断）。
- 表头 `th scope="col"`：输出 `data-col`（列 key，测量键）与 `data-align`；Table 头格只出文案 span，`aria-sort` / `data-sortable` / `data-sorted` / `data-filterable` / `data-filtered` 由 DataTable 发出。