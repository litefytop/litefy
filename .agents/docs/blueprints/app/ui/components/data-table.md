# DataTable 骨架（app/ui/components/data-table.tsx）

做什么：数据表格成品，复用 `table.tsx` 的引擎 `TableGrid` 与共享类型；本文件只叠加数据操作——表头（标题与操作钮同行，排序与筛选并存时操作钮落第二行）、排序（枚举列自定义顺序）、列顺序、列显隐工具栏与 `toolbarExtra` 槽。

## 组合

- [button](./button.md) — 使用其 `Button`
- [data-table-filter](./data-table-filter.md) — 使用其 `DataTableFilterProps`
- [filter-query](../utils/filter-query.md) — 使用其 `applyFilters`、`FilterRule`
- [popover](./popover.md) — 使用其 `Popover`
- [table](./table.md) — 使用其 `TableGrid`、`ValueRow`、`SortDirection`、`SortState` 等
- [use-drag](../utils/use-drag.md) — 使用其 `useDrag`

## 步骤

- 依赖边界：本文件不得引 DatePicker / MultiCombobox / date-math / 筛面板内部件；筛选面板是独立条目 `data-table-filter.tsx`，经 `filter` 组件位注入。
- 范围：行选择、自动折叠不在本版（`table.md` 的 `SELECTION_KEY` / `INTERACTIVE_ROW_SELECTOR` 挂点保留）；列拖动已落地为列顺序（内核 `utils/use-drag`，不用 HTML5 拖放）；`remoteFilters` / `remoteSort` 为真时关内置执行，过滤经 `onFiltersChange`、排序经 `onSortChange` + 自备 `data` 接管。

### 结构 / 槽位

- props（继承 Table 全部，另加）：排序 `sort` / `onSortChange` / `remoteSort`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；面板组件位 `filter?: React.ComponentType<DataTableFilterProps<T>>`；列顺序 `columnOrder` / `defaultColumnOrder` / `onColumnOrderChange`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；`toolbar`（默认 `true`，出列显隐钮）/ `toolbarExtra`；`texts`（`Partial<TableTexts>`，英文缺省）。
- `filter` 缺省即无面板：`filterable: true` 只登记意图，不渲染漏斗、不发 `data-filterable`；`filters` / `onFiltersChange` 仍可用；传组件才出钮，组件收到 `{ column, data, header, rules, onChange, texts }`。
- 三态双模：`sort` / `filters` / `visibleColumns` / `columnOrder` 为 `undefined` 走内部态（初值 `default*`），传值即受控；`on*Change` 两种模式都回调，内部态先回写再回调。
- 列字段消费：`sortable` 出排序钮、`filterable` 出筛选钮（须配 `filter`）；`filterType` 缺省——`options` 非空为 `"enum"`，其余 `"text"`（`"date"` / `"number"` 必须显式声明）；`options` 是值清单字典（本地区间全集 / 远程枚举字典）；`filterFetcher` 是文字列远程候选（`{ keyword, page, size }` → `{ list, total }`）；`compare` 作自定义比较器。
- 表头排布：`head.content` = 标题 `<span data-head-label>`（单行不折行、不截断）+ 操作组 `<div data-head-action>`（`classNames.headActions`）内「排序钮 + 筛选钮」；两钮都没有不出操作组。单钮时操作组与标题同行；排序与筛选同时存在时操作组带 `data-head-break`（另起一行），骨架只发标记，换行外观归皮肤。
- 排序钮：非枚举列是循环钮——点标题或钮按 `升 → 降 → 无`；枚举列开排序面板——顶部正序 / 倒序两枚快捷钮（`sortButton` 槽，44px 命中区；重排拖拽序列为正 / 倒字典序，落自定义序列，方向固定 asc），下方枚举值逐行可拖（`sequenceList` / `sequenceRow` / `dragHandle`）。
- 排序执行：有 `sequence` 按下标 rank（序列外值排尾、字典序）；否则取列 `compare`，缺省 `Intl.Collator(numeric)` 比较 `String(row[key])`；`desc` 反向；`remoteSort` 跳过本地排序，状态只经 `onSortChange` 交给宿主。
- 筛选执行：`applyFilters(rows, filters)`（`utils/filter-query.ts`，规则间 AND）；`remoteFilters` 跳过。
- 列顺序：`columnOrder` 是全部列 key 的排列（含隐藏列）；解析时按它取列、不存在 key 忽略、未列出的列按 `columns` 原序追加；渲染顺序、列宽分配与空态列数都按解析后列集；显隐在其上过滤；隐藏列保留顺序，重新勾选回原位。
- 列显隐：工具栏「列显隐」Popover（`columnsPanel`）按当前列顺序渲染「拖柄 + `ValueRow` 勾选」；至少保留一列（清空忽略）；colgroup、列宽权重、`min-width`、空态 `colSpan` 全按可见列算。
- 列顺序交互：拖柄原生 `button`（`data-drag-handle`），行容器带 `data-sortable-row` / `data-index`；`pointerdown` 起拖（`useDrag` 指针捕获，`preventDefault`），拖动中行发 `data-dragging`、插入位发 `data-drop="before|after"`，松手提交；指针近滚动容器上下 24px 按帧自动滚动并刷新插入位；拖柄 `ArrowUp` / `ArrowDown` 移动一槽（与指针共用 `onMove`），`Escape` 取消。
- 枚举列序列行同内核：整行可拖、文字不可选中——`pointerdown` 挂整行，拖柄只剩视觉与键盘锚点（`ArrowUp` / `ArrowDown`）；文字不可选中由皮肤 `select-none` + 指针 `preventDefault` 双保险；松手写 `{ key, direction: "asc", sequence }`；行体不设 `touch-action`，触屏滚动即 `pointercancel`，拖拽仍走拖柄；`Escape` 取消。
- 工具栏：`toolbar` 或 `toolbarExtra` 任一存在即渲染 `classNames.toolbar` 容器——列显隐钮在左（`toolbar: false` 不渲染），`toolbarExtra` 在右；折成多行、右缘对齐与容器宽度约束归皮肤；列显隐仍可受控使用；不内置自组装筛选条。
- 表头 `th` 附加属性（`renderHeadCell` 发）：排序中出 `aria-sort` 与 `data-sorted`；可点击排序出 `data-sortable`；有面板且 `filterable` 出 `data-filterable`，有规则出 `data-filtered`。
- 默认文案（`DEFAULT_TEXTS`）：`filterColumnLabel` "Filter"、`sortAscendingText` "Sort ascending"、`sortDescendingText` "Sort descending"、`searchValuesText` "Search values"、`selectAllValuesText` "(Select All)"、`selectedValuesText` "Selected"、`clearSelectedText` "Clear"、`removeValueText` "Remove"、`clearColumnText` "Clear filter"、`columnsLabel` "View"、`sequenceHandleText` "Drag to reorder"、`customOrderText` "Custom order"、`greaterThanText` ">"、`greaterThanOrEqualText` "≥"、`lessThanText` "<"、`lessThanOrEqualText` "≤"、`addConditionText` "Add condition"、`removeConditionText` "Remove condition"；`sortTabText` / `filterTabText` 保留键位；面板读同一份 `texts`。
- 排序钮 / 拖柄 / 面板控件走原生可聚焦元素；表头点击排序只绑 `<th>` onClick，事件目标在操作组内不触发。

### 导出

- `DataTable`、`DataTableProps`（含 `filter` 组件位）