# DataTable 骨架（app/ui/components/data-table.tsx）

做什么：DataTable 骨架——职责（用户定 2026-12-10 重建，筛选方案 A 定稿；2026-12-11 筛选面板拆成独立条目；2026-12-12 列顺序落地）：数据表格成品，复用 `components/table.tsx` 的引擎 `TableGrid` 与共享类型（`TableColumn` / `SortState` / `TableTexts` / `TableClassNames` / `TableProps`，正本见 table.md）。

## 组合

- [button](./button.md) — 使用其 `Button`
- [data-table-filter](./data-table-filter.md) — 使用其 `DataTableFilterProps`
- [filter-query](../utils/filter-query.md) — 使用其 `applyFilters`、`FilterRule`
- [popover](./popover.md) — 使用其 `Popover`
- [table](./table.md) — 使用其 `TableGrid`、`ValueRow`、`SortDirection`、`SortState` 等
- [use-drag](../utils/use-drag.md) — 使用其 `useDrag`

## 步骤

- 职责（用户定 2026-12-10 重建，筛选方案 A 定稿；2026-12-11 筛选面板拆成独立条目；2026-12-12 列顺序落地）：数据表格成品，复用 `components/table.tsx` 的引擎 `TableGrid` 与共享类型（`TableColumn` / `SortState` / `TableTexts` / `TableClassNames` / `TableProps`，正本见 table.md）。本文件只叠加数据操作——两行表头（标题行 + 排序/筛选钮行）、排序（枚举列带自定义顺序）、列顺序、列显隐工具栏与 `toolbarExtra` 槽。
- 依赖边界（用户定 2026-12-11）：本文件**不得**引 DatePicker / MultiCombobox / date-math / 筛面板内部件。筛选面板是独立条目 `data-table-filter.tsx`，经 `filter` 组件位注入；拆前整条约 214KB 的按需闭包里有 107KB 是"不用面板也得付"的日期 + 组合框 + 浮层件。
- v1 范围：行选择、自动折叠不在本次重建（`table.md` 的 `SELECTION_KEY` / `INTERACTIVE_ROW_SELECTOR` 等挂点保留给后续）；列拖动已落地为列顺序（见「列顺序」），拖拽内核取 `utils/use-drag`，不再用 HTML5 拖放；`remoteFilters` / `remoteSort` 保留——为真时关内置执行，过滤由消费方经 `onFiltersChange`、排序由消费方经 `onSortChange` + 自备 `data` 接管。

### 结构 / 槽位

- props（继承 Table 全部 props，另加）：排序 `sort` / `onSortChange` / `remoteSort`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；**面板组件位** `filter?: React.ComponentType<DataTableFilterProps<T>>`；列顺序 `columnOrder` / `defaultColumnOrder` / `onColumnOrderChange`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；工具栏 `toolbar`（默认 `true`，出列显隐钮）/ `toolbarExtra`；文案 `texts`（`Partial<TableTexts>`，英文缺省）
- `filter` 缺省即"无面板"：列上 `filterable: true` 只登记意图，不渲染漏斗，表头 `data-filterable` 也不发；`filters` / `onFiltersChange` 仍可用（宿主自行拼条件条）；传了组件才出钮，组件收到 `{ column, data, header, rules, onChange, texts }`。
- 三态双模：`sort` / `filters` / `visibleColumns` / `columnOrder` 传 `undefined` 走内部态（初值取 `default*`），传值即受控；`on*Change` 两种模式都回调，内部态也先回写再回调
- 列字段消费：`sortable` 出排序钮、`filterable` 出筛选钮（须配 `filter` 组件位）；`filterType` 缺省——`options` 非空为 `"enum"`，其余 `"text"`（`"date"` / `"number"` 必须显式声明，不靠推断）；`options` 是值清单字典（本地传去重全集、远程传枚举字典）；`filterFetcher` 是文字列的远程候选（`{ keyword, page, size }` → `{ list, total }`，用户定 2026-12-10）；`compare` 作排序自定义比较器
- 表头两行制（用户定 2026-12-10）：`head.content` = 标题 `<span data-head-label>`（单行截断）+ 操作行 `<div data-head-action>`（`classNames.headActions`）内「排序钮 + 筛选钮」；两钮都没有时不出操作行，头格自然退回单行
- 排序钮形态：非枚举列（无 `options`）是循环钮——点标题或点钮按 `升 → 降 → 无` 循环；枚举列开排序面板——顶部正序 / 倒序两枚快捷钮（`sortButton` 槽，标准 44px 命中区，用户定 2026-12-16，不再借列头 24px icon 钮串；快捷钮直接重排拖拽面板——把序列重排成正序 / 倒序字典序并落为自定义序列，方向固定 asc、次序完全由序列表达，用户定 2026-12-16），下方枚举值逐行可拖（`sequenceList` / `sequenceRow` / `dragHandle`）
- 排序执行：`sequence` 存在按序列下标作 rank（序列外的值排尾、按字典序）；否则取列 `compare`，缺省按 `String(row[key])` 的 `Intl.Collator(numeric)` 比较；`desc` 反向；`remoteSort` 为真时跳过本地排序（`remoteFilters` 同款先例，用户定 2026-12-16），排序状态只经 `onSortChange` 交给宿主、行序由远端数据自答——不做本地/远程两套排序实现，状态机与菜单共用一套
- 筛选执行：`applyFilters(rows, filters)`（`utils/filter-query.ts` 纯函数，规则间 AND）；`remoteFilters` 为真时跳过
- 列顺序（用户定 2026-12-12）：`columnOrder` 是全部列 key 的排列（含隐藏列），解析时按它取列、指向不存在列的 key 忽略、未列出的列按 `columns` 原序追加；渲染顺序、列宽分配与空态列数都按解析后的列集算，显隐在其上再过滤；列顺序与列显隐正交——隐藏列保留在顺序里，重新勾选回到原位
- 列显隐：工具栏「列显隐」Popover（`columnsPanel`）按当前列顺序逐列渲染「拖柄 + `ValueRow` 勾选」，全部列按 `key` 写入/移出 `visibleColumns`；至少保留一列（清空请求被忽略）；渲染只出可见列——colgroup、列宽权重、`min-width`、空态 `colSpan` 全部按可见列算
- 列顺序交互：拖柄是原生 `button`（`data-drag-handle`），行容器带 `data-sortable-row` / `data-index`；`pointerdown` 起拖（`useDrag` 指针捕获，`preventDefault` 不误触显隐），拖动中行发 `data-dragging`、目标插入位发 `data-drop="before|after"`，松手才提交新顺序；指针移近滚动容器上下 24px 时按帧自动滚动并刷新插入位；拖柄上 `ArrowUp` / `ArrowDown` 直接上移 / 下移一槽（键盘路径与指针共用同一份 `onMove`），`Escape` 取消本次拖动
- 枚举列排序面板的序列行同一内核（用户定 2026-12-16：整行可拖、文字不可选中）：pointerdown 挂整行，拖柄只剩视觉与键盘锚点（`ArrowUp` / `ArrowDown`），行内拖柄 `pointerdown` 冒泡起拖的旧路径移除；文字不可选中由皮肤 `select-none` + 指针 `preventDefault` 双保险；拖动中发 `data-dragging` / `data-drop`，松手写 `{ key, direction: "asc", sequence }`；触屏不拦滚动——行体不设 `touch-action`，滚动即 `pointercancel` 收场，触屏拖拽仍走拖柄；`Escape` 取消本次拖动
- 工具栏：`toolbar` 或 `toolbarExtra` 任一存在即渲染 `classNames.toolbar` 行——列显隐钮在左（`toolbar: false` 时不渲染），`toolbarExtra` 在右；列显隐仍可受控使用，只是没有内置入口。自组装筛选条不作为自带能力、不给统一规范（用户定 2026-12-16，demo 已删除）——消费方确需时用公开件自行拼装，骨架不为此设槽
- 表头 `th` 附加属性（`renderHeadCell` 发出）：排序中出 `aria-sort` 与 `data-sorted`；可点击排序（非枚举且 `sortable`）出 `data-sortable`；有面板且该列 `filterable` 才出 `data-filterable`、有规则出 `data-filtered`
- 文案默认（`DEFAULT_TEXTS`）：`filterColumnLabel` "Filter"、`sortAscendingText` "Sort ascending"、`sortDescendingText` "Sort descending"、`searchValuesText` "Search values"、`selectAllValuesText` "(Select All)"、`selectedValuesText` "Selected"、`clearSelectedText` "Clear"、`removeValueText` "Remove"、`clearColumnText` "Clear filter"、`columnsLabel` "View"、`sequenceHandleText` "Drag to reorder"（列顺序与枚举序列共用）、`customOrderText` "Custom order"、`greaterThanText` ">"、`greaterThanOrEqualText` "≥"、`lessThanText` "<"、`lessThanOrEqualText` "≤"、`addConditionText` "Add condition"、`removeConditionText` "Remove condition"、`sortTabText` / `filterTabText` 保留键位（本版无 tab 面板，不消费）；面板用的文案由面板自己读同一份 `texts`
- 排序钮 / 拖柄 / 面板内控件全部走原生可聚焦元素，Tab 序自然；表头点击排序只绑 `<th>` onClick，事件目标在操作行内时不触发

### 导出

- `DataTable` 成品、`DataTableProps` 类型（含 `filter` 组件位）
