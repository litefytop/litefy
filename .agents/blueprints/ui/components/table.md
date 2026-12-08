# Table 骨架（app/ui/components/table.tsx）

- 职责（用户定 2026-12-08 拆分，同日二次拆分为分文件双成品）：本文件 = 渲染引擎 + Table 成品——
  - **引擎 `TableGrid`**：双层表格渲染（colgroup、头体两表、空态、斑马纹、虚拟切片、折叠列、caption），经 `renderHeadCell(column, index)` / `onRowClick(event, key)` / `onToggleRow(key)` / `toolbar` / `collapsed` / `frameRef` 等回调对数据操作开放挂点；`DataTable`（`app/ui/components/data-table.tsx`，蓝图见 data-table.md）复用同一引擎——Table-only 引入不携带数据操作代码，DatePicker / Popover / filter-query / ButtonRoot 依赖只进 data-table.tsx
  - **`Table`（普通表格，纯展示）**：按列配置渲染、caption 说明块、空态与加载、斑马纹、虚拟滚动、折叠列单元格、窄屏 `data-label` 数据发布、`headExtra` 附加行；**不带任何数据操作**——无排序、无筛选、无行选择、无列显隐 / 拖动 / 工具栏；列配置里的 `sortable` / `compare` / `filterable` / `filterType` 四项仅 DataTable 消费（见 data-table.md），Table 忽略这四项：表头不发排序图标、不绑点击、不出筛选钮
  - 原语 `TableRoot`（根 div）/ `TableHead` / `TableBody` / `TableBase`（`tableLayout: fixed`）照旧导出；共享值行原语 `ValueRow` 也在本文件导出——整行 Checkbox 的原生 label（值文案入 children，点文案即切换，选中态由复选框指示器承担、不叠尾部勾，`checked` 支持三态 `indeterminate`），仅 DataTable 的筛选面板与列显隐面板消费；共享类型 `TableColumn`、`SortState`（含可选 `sequence?: string[]`，见 data-table.md 行为节）、`SortDirection`、`TableFilterType`、`TableTexts`、`TableControlClassNames`、`TableClassNames`、`TableProps` 都在本文件（`SortState` 的 `sequence`、`TableTexts` 与 `TableClassNames` 的数据操作槽类型上共享、仅 DataTable 消费）
  - Filter 组件删除（用户定 2026-12-08）：不设独立高级筛选组件；`toolbarExtra` 槽留给消费方自组合（如 FilterCombobox 触发钮）；`FilterRule[]` / `FilterOperator` 契约唯一正本在 `utils/filter-query.ts`。选中数回显与批量操作不归表格——表格不出第二行，消费方经 Pagination 的 `summary` 槽承载
  - 引擎共享常量导出给 data-table.tsx：`SELECTION_KEY`（选择列内部键 `__selection`）、`SELECTION_COLUMN_WIDTH`（44）、`MIN_COLUMN_WIDTH`（64）、`INTERACTIVE_ROW_SELECTOR`（行点击选中的交互元素排除表选择器）；`DEFAULT_ROW_HEIGHT = 45` 模块内私有，Table 与 DataTable 各自缺省 45

## 结构 / 槽位

- 列 `TableColumn`：`key`（兼作默认表头与取值字段）、`header`、`render(row)`（缺省 `String(row[key] ?? "")`）、`align`（默认 `left`）、`className`、`span`（列宽权重，默认 1）、`collapse`（该列单元格折叠为单行省略 + `title` 提示，点击展开不回收，见行为节）双方通用；`sortable` / `compare` / `filterable` / `filterType` 仅 DataTable 消费
- 双层结构（双方共用引擎）：表头与表体各一个 `table`，各自带内容相同的 `colgroup`（只含可见列）；骨架恒渲染 `<div className={classNames?.frame}>` 包住 `TableHead` 与 `TableBody`——边框、背景、阴影与唯一横向滚动载体（`overflow-x-auto`）归皮肤 frame 槽，根 div 只剩外层包裹（用户 `className` + `styles.wrapper`）；滚动契约：卡片容器只滚 x（y 轴不滚）、表体只滚 y（x 轴裁切），虚拟滚动的滚动监听挂表体，表头不滚、随卡片容器 x 向滚动；不预留滚动条沟槽（禁 `scrollbar-gutter`），滚动条外观一律由方案全局层统一（`schemes.md`「逐案签名」第 5 条），骨架与皮肤不得设置任何 scrollbar 样式；头体容器各内联 `min-width`（可见列宽下限总和，像素串），头体始终同宽同移；`caption` prop（`React.ReactNode`）为真时根 div 内、卡片容器上方渲染说明块 `<div id={captionId} className={classNames?.caption}>{caption}</div>`（`captionId` 由 `useId` 生成），不渲染 `<caption>` 元素，说明块在卡片边框之外、不随横向滚动移动，头体两个 `table` 经 `aria-labelledby={captionId}` 获得可访问名称；每列宽度内联：下限 = `max(64px, 该列表头自然宽)`——表头不折行律（用户定 2026-12-08）：骨架 `useLayoutEffect`（首绘前）+ `ResizeObserver` 逐 `th` 测自然宽（`data-head-label` span 的 rect 宽 + 格内距 + 筛选钮宽），按列 key 存 `floors` 状态，头体两张表共用同一份 floors 与 colgroup，故同规同移；`MIN_COLUMN_WIDTH` = 64 仍是兜底下限。未选择时 `width: max(下限px, calc(span * 100% / totalSpan))`；选择列（仅 DataTable `selectable`）固定 `width: 44px`，数据列 `width: max(下限px, calc((100% - 44px) * span / 可见数据列span总和))`；下限总和超出容器时走卡片容器横向滚动兜底
- Table props：`data` / `columns` / `caption` / `empty` / `loading` / `zebra` / `virtual` / `rowHeight` / `rowKey` / `headExtra` / `classNames` / `styles`
- 表体单元格带 `data-label`（取该列字符串 `header`；非字符串表头不发）——消费方自建窄屏形态时的列名数据来源，皮肤自身不换形
- 根 div 合并 `styles.wrapper`；`styles.table` 给两个 `table`
- `headExtra`：thead 尾渲染的额外行节点（消费方自带 `<tr>`）；批量行已废除——表格不出第二行
- `classNames` / `styles` 槽位：`table / col / caption / frame / head / headRow / headCell / headLabel / body / row / cell / cellCollapse / empty` 双方通用；`sortIcon / dragHandle / filterButton / filterPanel / sortGroup / sortOption / panelInput / valueSearch / valueList / valueRow / conditionRow / panelFooter / toolbar / columnsButton / columnsPanel / date / checkbox` 类型上共享、仅 DataTable 消费（正解见 data-table.md）；`styles: wrapper / table`；`caption` 作用于卡片上方说明块、`frame` 作用于卡片容器

## 行为 / 状态

- 渲染管线（Table）：`data → 列渲染`；`data` 不被原地修改；过滤后为空走空态分支（Table 无过滤，数据即空即走）
- 斑马纹：`zebra?: boolean`（默认 `false`，双方可用）；开启后奇数数据行 `<tr>` 带 `data-zebra="odd"`，按数据索引而非 DOM 位置标记——占位行、空态行不参与，虚拟滚动切片不错位；样式归皮肤
- 虚拟滚动：`virtual?: boolean`（默认 `false`）+ `rowHeight?: number`（默认 45 = 44px 控件档行高 + 1px 行分隔，须与皮肤实际行距一致）；基于 `useVirtualScroll`（utils）只渲染可见区间 + 上下各 8 行 overscan；滚动监听与容器 ref 挂在体容器上，hook 的定高 style 不使用；`tbody` 两端渲染 `aria-hidden` 占位行（单格 `colSpan`、内联 height，不带行类与边框）；空态走空态分支不切片；约束：行高必须恒定，内容换行会错位（fixed 布局 + 长文本需业务自行控制单行）
- 单元格折叠（双方可用）：`column.collapse: true` 的数据列单元格内容包进内部 `CollapseCell`（`<button type="button">`，`classNames.cellCollapse` 槽）——折叠态单行 CSS 省略（纯 CSS 起始，首渲染零抖动）；`title` 原生提示仅在截断态出现（骨架测 `scrollWidth > clientWidth` 判定，只控 title 显隐不写回尺寸，`ResizeObserver` 随容器宽与内容重测）；点击完全展开（`data-expanded`，多行完整展示）且不回收、展开后无提示；展开改变行高，与 `virtual` 定高约束互斥，虚拟表格不应对可展开行开启 `collapse`
- 行 key：行身份单一由 `rowKey?: (row: T) => string` 提供，行 React key 与选择键同源——React key 取 `rowKey?.(row) ?? i`；`getKey` 不再存在（与 ListBox/Masonry 的项级 `getKey` 分域并存）
- 空态：可见行集为空时渲染单行 `td colSpan={可见列数}`，内容 `empty ?? (loading ? "Loading..." : "No data")`
- 表头文字：`column.header ?? column.key` 包进 `<span data-head-label className={classNames?.headLabel}>` 直出，不截断不省略且**不折行**（`whitespace-nowrap`）；列宽下限自动抬到表头自然宽（见双层结构的 floors 测量），窄容器放不下走横向滚动，不做省略也不换行
- 表头 `th scope="col"`：输出 `data-col`（列 key，floors 测量键）与 `data-align`；Table 头格只出头格文字 span，不发任何操作属性（`aria-sort` / `data-sortable` / `data-sorted` / `data-filterable` / `data-filtered` / `data-drag-over` 全部仅 DataTable，见 data-table.md）
- 键盘：Table 自身无可聚焦通路；消费方经 `render` / `header` 渲染的可聚焦元素自然进入 Tab 序
