# Table / DataTable 骨架（app/ui/components/table.tsx）

- 职责（用户定 2026-12-08 拆分）：同文件双导出、同一渲染引擎——
  - **`Table`（普通表格，纯展示）**：按列配置渲染、caption 说明块、空态与加载、斑马纹、虚拟滚动、折叠列单元格、窄屏 `data-label` 数据发布、`headExtra` 附加行；**不带任何数据操作**——无排序、无筛选、无行选择、无列显隐 / 拖动 / 工具栏。
  - **`DataTable`（数据表格）**：在 Table 的展示能力之上叠加数据操作——表头筛选面板（普通筛选内置，排序收进面板，用户定 2026-12-08 收口）、表上工具栏（列显隐 + `toolbarExtra` 槽）、行选择、列拖动、远程模式、移动端自动折叠。
  - 原语 `TableRoot`（根 div）/ `TableHead` / `TableBody` / `TableBase`（`tableLayout: fixed`）照旧导出；类型 `TableColumn`、`SortState`（含可选 `sequence?: string[]`，见行为节）、`SortDirection`、`TableFilterType`。
  - Filter 组件删除（用户定 2026-12-08）：不设独立高级筛选组件；`toolbarExtra` 槽留给消费方自组合（如 FilterCombobox 触发钮）；`FilterRule[]` / `FilterOperator` 契约唯一正本在 `utils/filter-query.ts`。选中数回显与批量操作不归表格——表格不出第二行，消费方经 Pagination 的 `summary` 槽承载。

## 结构 / 槽位

- 列 `TableColumn`：`key`（兼作默认表头与取值字段）、`header`、`render(row)`（缺省 `String(row[key] ?? "")`）、`align`（默认 `left`）、`className`、`span`（列宽权重，默认 1）、`collapse`（该列单元格折叠为单行省略 + `title` 提示，点击展开不回收，见行为节）双方通用；`sortable` / `compare` / `filterable`（默认 `true`，选择列不可筛）/ `filterType`（默认 `"text"`，取值 `"text" | "enum" | "number" | "date"`，决定表头筛选面板条件区形态；导出类型名 `TableFilterType`）仅 DataTable 消费——Table 忽略这四项：表头不发排序图标、不绑点击、不出筛选钮
- 双层结构（双方共用）：表头与表体各一个 `table`，各自带内容相同的 `colgroup`（只含可见列）；骨架恒渲染 `<div className={classNames?.frame}>` 包住 `TableHead` 与 `TableBody`——边框、背景、阴影与唯一横向滚动载体（`overflow-x-auto`）归皮肤 frame 槽，根 div 只剩外层包裹（用户 `className` + `styles.wrapper`）；滚动契约：卡片容器只滚 x（y 轴不滚）、表体只滚 y（x 轴裁切），虚拟滚动的滚动监听挂表体，表头不滚、随卡片容器 x 向滚动；不预留滚动条沟槽（禁 `scrollbar-gutter`），滚动条外观一律由方案全局层统一（`schemes.md`「逐案签名」第 5 条），骨架与皮肤不得设置任何 scrollbar 样式；头体容器各内联 `min-width`（可见列宽下限总和：未选择时 `calc(MIN_COLUMN_WIDTH × 可见列数)`，选择时 `calc(44px + MIN_COLUMN_WIDTH × 可见数据列数)`），头体始终同宽同移；`caption` prop（`React.ReactNode`）为真时根 div 内、卡片容器上方渲染说明块 `<div id={captionId} className={classNames?.caption}>{caption}</div>`（`captionId` 由 `useId` 生成），不渲染 `<caption>` 元素，说明块在卡片边框之外、不随横向滚动移动，头体两个 `table` 经 `aria-labelledby={captionId}` 获得可访问名称；每列宽度内联（下限常量 `MIN_COLUMN_WIDTH = 64`）：未选择时 `width: max(64px, calc(span * 100% / totalSpan))`；选择列（仅 DataTable `selectable`）固定 `width: 44px`，数据列 `width: max(64px, calc((100% - 44px) * span / 可见数据列span总和))`；下限总和超出容器时走卡片容器横向滚动兜底
- Table props：`data` / `columns` / `caption` / `empty` / `loading` / `zebra` / `virtual` / `rowHeight` / `rowKey` / `headExtra` / `classNames` / `styles`
- DataTable 追加 props：排序 `sort` / `onSortChange`（双模，见行为节）；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；工具栏 `toolbar` / `toolbarExtra`；行选择 `selectable` / `selected` / `defaultSelected` / `onSelectionChange`；列拖动 `columnDrag` / `columnOrder` / `defaultColumnOrder` / `onColumnsChange` / `dragHandleLabel`；自动折叠 `autoCollapse`；文案 `texts`
- 筛选规则契约（DataTable）：`filters?: FilterRule[]`（受控）/ `defaultFilters?: FilterRule[]`（默认 `[]`，非受控）/ `onFiltersChange?(rules: FilterRule[])` 两种模式都回调；规则形状、操作符与 id 与 `utils/filter-query.ts` 完全同源（id `filter-${field}-${operator}`，`field` = `column.key`）——表头面板是规则的唯一内置展示与编辑入口
- 列显隐契约（DataTable）：`visibleColumns?: string[]`（受控）/ `defaultVisibleColumns?: string[]`（默认全部列，非受控）/ `onVisibleColumnsChange?(keys: string[])`；渲染只出可见列（选择列恒在、不参与显隐与顺序数组），colgroup、列宽权重分母、min-width 下限总和、空态 `colSpan` 全部按可见列计算；列顺序仍归 `columnOrder`（拖动），显隐与排序两态互不写对方
- 工具栏（DataTable）：`toolbar?: boolean`（默认 `false`）开启——根 div 内 caption 之下、卡片容器之上渲染工具栏行（`classNames.toolbar`）：左侧「列筛选」按钮（`classNames.columnsButton`，`texts.columnsLabel` 默认 "Columns"，Popover 展开列显隐面板 `classNames.columnsPanel`——全部列 Checkbox 列表、勾选即回调 `onVisibleColumnsChange`）+ `toolbarExtra?: React.ReactNode` 槽（消费方放 FilterCombobox 触发钮等任意内容，靠右）；`toolbar: false` 时列显隐仍可经 `visibleColumns` 受控使用，只是没有内置入口
- `classNames` / `styles` 槽位：`table / col / caption / frame / head / headRow / headCell / headLabel / sortIcon / body / row / cell / empty` + 拖动态追加 `dragHandle` + 选择态追加 `checkbox`（`CheckboxClassNames` 对象槽，同时下发给表头与行复选框）+ 折叠列追加 `cellCollapse` + 筛选与工具栏追加 `filterButton / filterPanel / sortGroup / sortOption / panelInput / valueSearch / valueList / valueRow / conditionRow / panelFooter / toolbar / columnsButton / columnsPanel` 与 `date`（`TableControlClassNames<typeof DatePicker>` 控制槽：className + classNames，皮肤整注入 `datePickerSkinProps`）；`styles: wrapper / table`；`caption` 作用于卡片上方说明块、`frame` 作用于卡片容器
- 表体单元格带 `data-label`（取该列字符串 `header`；非字符串表头不发）——消费方自建窄屏形态时的列名数据来源，皮肤自身不换形
- 根 div 合并 `styles.wrapper`；`styles.table` 给两个 `table`
- `headExtra`：thead 尾渲染的额外行节点（消费方自带 `<tr>`）；批量行已废除——表格不出第二行

## 行为 / 状态

- 渲染管线（自左向右，双方共用引擎）：`data → 列显隐（按可见列收敛 colgroup 与单元格）→ 筛选过滤（仅 DataTable）→ 排序（仅 DataTable）→ 选择 / 斑马纹 / 虚拟切片`；`data` 不被原地修改；过滤后为空走空态分支
- 表头收口（用户定 2026-12-08，DataTable）：**可筛列（`filterable: true`）头格只渲染筛选触发钮**——排序收进面板排序组，th 不绑点击、不渲染排序图标，头格换行随之消除；**不可筛列且 `sortable`** 保留 th 点击排序与排序图标（唯一表头排序通路）；筛选触发钮补发 `data-sorted`（该列排序中）；排序生效列的 th 照旧输出 `aria-sort`
- 默认 `initialSortDirection=asc`；排序双模（DataTable）：`sort` 为 `undefined` 时非受控（内部态），`null` 表示无排序；不可筛列点击表头按 `初始方向 → 反向 → null` 循环，非受控才落内部态，始终回调 `onSortChange(next)`；`SortState.sequence` 存在时点击循环从该态继续（先回 asc / desc 清序列，再 null），排序三态循环不变
- 自定义顺序（Excel 式，用户定 2026-12-08）：`SortState.sequence?: string[]` 存在时按 `String(row[key])` 在序列中的索引比较，序列外的值排序列末尾并按原值比较；`sequence` 优先于列 `compare`，无 `sequence` 落回列 `compare` 缺省字段值比较；`compare` 仍是代码通道保留不废
- 表头筛选面板（DataTable，普通筛选内置）：每列一个 Popover 面板（骨架内组合渲染，不外抛），面板宽 18rem 档；自上而下五节：
  1. 排序组（`sortGroup`）：升序 / 降序 / 自定义顺序三选（`role=radiogroup` + `role=radio` 行式按钮 `sortOption`，选中行加粗带尾部勾）；选自定义出序列输入（裸 `<input>`，`panelInput` 槽，placeholder 取 `texts.customOrderPlaceholder` 默认 "e.g. High, Medium, Low"，逗号分隔值序列，Enter 提交）——提交写 `sort = { key, direction: "asc", sequence: [...] }`；选升 / 降即清 `sequence`；点击即生效，无应用钮
  2. 值搜索（`valueSearch` 节 + 裸 `<input type="search">` 走 `panelInput`）：过滤勾选列表的显示项（只滤显示、不滤数据）
  3. 值勾选列表（`valueList`）：该列 `String(row[key] ?? "")` 去重保序（上限 500 条防巨表卡顿），列表首行「全选」三态 Checkbox，每行 Checkbox + 值文案（`valueRow`）；勾选集合非空即写 `is` + string[]，全不选即删该规则——勾选即时生效
  4. 条件区（`conditionRow`）：仅 `filterType: "number"`（大于 / 小于两个裸数字输入，各写 `gt` / `lt` 一条规则，同字段同操作符替换、跨操作符并存）与 `filterType: "date"`（headless DatePicker `mode="range"` 经 `date` 控制槽吃皮肤，写 `between` + `[start, end]`）；`text` / `enum` 无条件区
  5. 底部（`panelFooter`）：「清除」文字钮（`texts.clearColumnText` 默认 "Clear filter"）——删本列全部规则（勾选与条件），不动排序
  - 面板内草稿（搜索词除外）随外部规则变化在渲染期重置（渲染期调整状态，不走 effect）；输入类条件 Enter / 失焦提交，勾选即点即写
- 筛选触发钮：头格内 `headLabel` 之后渲染 `<button type="button">`（`ListFilter` 图标，`classNames.filterButton`），`aria-label` 取 `texts.filterColumnLabel`（默认 "Filter column"）+ 列名、`aria-expanded`、`data-open` / `data-filtered`（该列有规则）/ `data-sorted`（该列排序中）；点击 stopPropagation；`filterable: false` 不渲染；面板内控件自然走 Tab，可聚焦元素在既有清单上追加触发钮
- 筛选执行：内置 `applyFilters(rows, rules)`——`utils/filter-query.ts` 纯函数执行器（`is` 任一命中、`gt` / `lt` 数值比较、`between` 字典序区间、规则间 AND）；`remoteFilters?: boolean`（默认 `false`）为真时关内置执行，过滤由消费方经 `onFiltersChange` + 自备 `data` 接管（后端模式，`loading` 语义沿用）
- 排序执行：取该列 `compare`，缺省按字段值 `>` 比较，`desc` 交换入参；排序列不在 `columns`（或可见列）中或缺省时不排序；`data` 不被原地修改
- 表头 `th scope="col"`：有排序时输出 `aria-sort=ascending|descending`，另带 `data-align` / `data-sortable` / `data-sorted` / `data-filterable` / `data-filtered`；排序图标 `ArrowUpDown` / `ArrowUp` / `ArrowDown` 带 `aria-hidden` 与 `data-active`（仅不可筛列渲染）
- 行 key：行身份单一由 `rowKey?: (row: T) => string` 提供，行 React key 与选择键同源——React key 取 `rowKey?.(row) ?? i`，选择键取 `rowKey?.(row) ?? String(i)`；`getKey` 不再存在（与 ListBox/Masonry 的项级 `getKey` 分域并存）
- 空态：可见行集为空时渲染单行 `td colSpan={可见列数}`，内容 `empty ?? (loading ? "Loading..." : "No data")`
- 行选择（DataTable，`selectable: true` 时启用，默认 `false` 零感知）：
  - 列首注入选择列（内部键 `__selection`，不参与排序、筛选与 span 权重分宽，固定 44px 方形列；复选框选中态不触发表头点击）
  - `rowKey(row)` 提供选择键；缺省回退 `String(i)`
  - 选中为 `string[]`（选择键集合）：`selected` 受控，或 `defaultSelected`（默认 `[]`）非受控；`onSelectionChange(next)` 两种模式都回调
  - 页内统计：`data` 全键中命中数 `selectedOnPage`；`allSelected` 要求本页非空且全中，`someSelected` 为部分命中
  - 表头 `Checkbox`：`checked = allSelected || someSelected`，部分命中以 `indicator={<Minus />}` 三态；`aria-label` 取 `selectAllLabel`（默认 "Select all on this page"）
  - 行 `Checkbox`：`checked` 取集合命中，`aria-label` 取 `rowLabel`（默认 "Select this row"）
  - 全选切换：页键集合与选中集合均按 `Set` 判重；已全选则从值中剔除本页键（跨页选择保留），否则追加本页未选键；单行切换命中即剔除、否则追加；批量切换保持 O(n)
  - `loading` 只影响空态文案，不接管选择
- 文案（DataTable）：`texts` 对象（英文缺省）——`filterColumnLabel`（"Filter column"）、`clearColumnText`（"Clear filter"）、`columnsLabel`（"Columns"）、`sortAscendingText`（"Sort ascending"）、`sortDescendingText`（"Sort descending"）、`customOrderText`（"Custom order"）、`customOrderPlaceholder`（"e.g. High, Medium, Low"）、`searchValuesText`（"Search values"）、`selectAllValuesText`（"(Select All)"）、`selectAllLabel`（"Select all on this page"）、`rowLabel`（"Select this row"）
- 禁用与键盘（DataTable）：不可筛列排序只绑 `<th>` onClick（`th` 不可聚焦）；筛选触发钮是独立 `<button>`，点击 stopPropagation；列拖动启用时键盘通路由拖动手柄承担（见下）；可聚焦元素为行选择复选框、拖动手柄、筛选触发钮与消费方经 `render` / `header` 渲染者
- 行点击选中（DataTable，`selectable: true` 时）：行 `<tr>` onClick 触发 `toggleRow`，复选框仍是键盘与指针的显式通路；两类点击不转选中——事件目标在选择列单元格内，或目标处于交互元素（`button` / `a` / `input` / `select` / `textarea` / `label` / `[role="button"]`）及 `[data-no-row-select]` 标记者内；行带 `data-selectable` 供皮肤定指针样式
- 斑马纹：`zebra?: boolean`（默认 `false`，双方可用）；开启后奇数数据行（排序后索引为奇数）`<tr>` 带 `data-zebra="odd"`，按数据索引而非 DOM 位置标记——占位行、空态行不参与，虚拟滚动切片不错位；样式归皮肤
- 虚拟滚动：`virtual?: boolean`（默认 `false`）+ `rowHeight?: number`（默认 45 = 44px 控件档行高 + 1px 行分隔，须与皮肤实际行距一致）；基于 `useVirtualScroll`（utils）只渲染可见区间 + 上下各 8 行 overscan；滚动监听与容器 ref 挂在体容器上，hook 的定高 style 不使用；`tbody` 两端渲染 `aria-hidden` 占位行（单格 `colSpan`、内联 height，不带行类与边框）；先过滤、再排序、后切片；空态走空态分支不切片；约束：行高必须恒定，内容换行会错位（fixed 布局 + 长文本需业务自行控制单行）
- 列拖动（DataTable）：`columnDrag?: boolean`（默认 `false`）、`columnOrder?: string[]`（受控）/ `defaultColumnOrder?: string[]`（默认 `[]` 非受控）/ `onColumnsChange?(keys: string[])`、`dragHandleLabel?: string`（默认 "Reorder column"）：
  - 顺序状态存业务列 key 数组，未知 key 按原相对顺序补尾；选择列恒居首位且不可拖、不入 order；隐藏列不入 order 计算、恢复显示回原相对位置
  - 指针通路：可拖列 `<th draggable>` 走 HTML5 DnD，骨架内管 dragStart / dragOver / drop，拖动经过列发 `data-drag-over`，落下即提交新序并回调
  - 键盘通路：`headLabel` 内渲染拖动手柄 `<button type="button" aria-label={dragHandleLabel} aria-pressed={拾起}>`（`GripVertical` 图标，点击 stopPropagation）；Enter / Space 拾起（`data-grabbed`），← / → 与相邻列交换顺序（每步回调），Enter 落下提交，Escape 取消并还原拾起前顺序
  - 新槽位：`classNames.dragHandle`（手柄按钮）
- 表头文字：`column.header ?? column.key` 包进 `<span className={classNames?.headLabel}>` 直出，不截断不省略；窄列长表头换行、行高随之生长，属预期行为，需业务用列权重或短文案自控；排序图标（仅不可筛列）与筛选钮 `shrink-0` 永不越过头格内距
- 移动端自动折叠（DataTable）：`autoCollapse?: boolean`（默认 `true`，仅在非受控、未传 `defaultVisibleColumns` 时生效；受控 `visibleColumns` 不自动折叠）——frame 容器 `ResizeObserver` 测宽，可完整展示列数 = 容器宽内（44px 选择列 + 每列 64px 下限）放得下的前 N 列（至少 1 列），折叠只减列数不改列序；折叠后 frame 带 `data-collapsed`；操控去向：列筛选钮定在表上方工具栏，折叠剩余宽度由可见列按权重分满，不新增行尾固定列
- 单元格折叠（双方可用）：`column.collapse: true` 的数据列（选择列不参与）单元格内容包进内部 `CollapseCell`（`<button type="button">`，`classNames.cellCollapse` 槽）——折叠态单行 CSS 省略（纯 CSS 起始，首渲染零抖动）；`title` 原生提示仅在截断态出现（骨架测 `scrollWidth > clientWidth` 判定，只控 title 显隐不写回尺寸，`ResizeObserver` 随容器宽与内容重测）；点击完全展开（`data-expanded`，多行完整展示）且不回收、展开后无提示；点击不触发行选择（button 已在行选择排除表）；展开改变行高，与 `virtual` 定高约束互斥，虚拟表格不应对可展开行开启 `collapse`
