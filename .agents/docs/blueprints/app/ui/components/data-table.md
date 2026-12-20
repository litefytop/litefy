# DataTable 骨架（app/ui/components/data-table.tsx）

做什么：数据表格成品，复用 `table.tsx` 的引擎 `TableGrid` 与共享类型；本文件只叠加数据操作——表头（标题与操作钮同行，排序与筛选并存时操作钮落第二行）、排序（枚举列自定义顺序）、列顺序与可见列配置；不渲染工具栏，筛选条、列选择器与动作钮由消费方外置在表格上方自组（同表格页模板）。

## 组合

- [button](./button.md) — 使用其 `Button`
- [data-table-filter](./data-table-filter.md) — 使用其 `DataTableFilterProps`
- [filter-query](../utils/filter-query.md) — 使用其 `applyFilters`、`FilterRule`
- [popover](./popover.md) — 使用其 `Popover`
- [table](./table.md) — 使用其 `TableGrid`、`ValueRow`、`SortDirection`、`SortState` 等
- [use-drag](../utils/use-drag.md) — 使用其 `useDrag`

## 步骤

- 依赖边界：本文件不得引 DatePicker / MultiCombobox / date-math / 筛面板内部件；筛选面板是独立条目 `data-table-filter.tsx`，经 `filter` 组件位注入。
- 范围：行选择经继承的 `TableProps`（`selectable` / `selectedKeys` / `defaultSelectedKeys` / `onSelectionChange`）透传 `TableGrid`，选择列由引擎自己补在可见列之前、不进 `visibleColumns` / `columnOrder`；枚举列自定义顺序的拖拽走 `utils/use-drag`（不用 HTML5 拖放）；`remoteFilters` / `remoteSort` 为真时关内置执行，过滤经 `onFiltersChange`、排序经 `onSortChange` + 自备 `data` 接管。

### 结构 / 槽位

- props（继承 Table 全部，另加）：排序 `sort` / `onSortChange` / `remoteSort`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；面板组件位 `filter?: React.ComponentType<DataTableFilterProps<T>>`；列顺序 `columnOrder`；可见列 `visibleColumns`；`texts`（`Partial<TableTexts>`，英文缺省）。无 `toolbar` / `toolbarExtra`，表格不自带工具栏。
- `filter` 缺省即无面板：`filterable: true` 只登记意图，不渲染漏斗、不发 `data-filterable`；`filters` / `onFiltersChange` 仍可用；传组件才出钮，组件收到 `{ column, data, header, rules, onChange, texts }`。
- 双模：`sort` / `filters` 为 `undefined` 走内部态（筛选初值 `defaultFilters`），传值即受控；`onSortChange` / `onFiltersChange` 两种模式都回调，内部态先回写再回调。`visibleColumns` / `columnOrder` 是纯配置 props——缺省显示全部列、顺序按 `columns` 原序，列选择器由消费方外置后把结果传进来。
- 列字段消费：`sortable` 出排序钮、`filterable` 出筛选钮（须配 `filter`）；`filterType` 缺省——`options` 非空为 `"enum"`，其余 `"text"`（`"date"` / `"number"` 必须显式声明）；`options` 是值清单字典（本地区间全集 / 远程枚举字典）；`filterFetcher` 是文字列远程候选（`{ keyword, page, size }` → `{ list, total }`）；`compare` 作自定义比较器。
- 表头排布：`head.content` = 标题 `<span data-head-label>`（单行不折行、不截断）+ 操作组 `<div data-head-action>`（`classNames.headActions`）内「排序钮 + 筛选钮」；两钮都没有不出操作组。单钮时操作组与标题同行；排序与筛选同时存在时操作组带 `data-head-break`（另起一行），骨架只发标记，换行外观归皮肤。
- 排序钮：非枚举列是循环钮——点标题或钮按 `升 → 降 → 无`；枚举列开排序面板——顶部正序 / 倒序两枚快捷钮（`sortButton` 槽，44px 命中区；重排拖拽序列为正 / 倒字典序，落自定义序列，方向固定 asc），下方枚举值逐行可拖（`sequenceList` / `sequenceRow` / `dragHandle`）。
- 排序执行：有 `sequence` 按下标 rank（序列外值排尾、字典序）；否则取列 `compare`，缺省 `Intl.Collator(numeric)` 比较 `String(row[key])`；`desc` 反向；`remoteSort` 跳过本地排序，状态只经 `onSortChange` 交给宿主。
- 筛选执行：`applyFilters(rows, filters)`（`utils/filter-query.ts`，规则间 AND）；`remoteFilters` 跳过。
- 列顺序：`columnOrder` 是全部列 key 的排列（含隐藏列）；解析时按它取列、不存在 key 忽略、未列出的列按 `columns` 原序追加；渲染顺序、列宽分配与空态列数都按解析后列集；显隐在其上过滤；隐藏列保留顺序，恢复可见时回原位。
- 列显隐：`visibleColumns` 按 `columnOrder` 解析后的相对顺序过滤可见列；指定集合筛选后为空时回退全部列；colgroup、列宽权重、`min-width`、空态 `colSpan` 全按可见列算；不内置列选择菜单。
- 序列行拖拽内核：拖柄原生 `button`（`data-drag-handle`），行容器带 `data-sortable-row` / `data-index`；`pointerdown` 起拖（`useDrag` 指针捕获，`preventDefault`），拖动中行发 `data-dragging`、插入位发 `data-drop="before|after"`，松手提交；指针近滚动容器上下 24px 按帧自动滚动并刷新插入位；拖柄 `ArrowUp` / `ArrowDown` 移动一槽（与指针共用 `onMove`），`Escape` 取消。
- 枚举列序列行：整行可拖、文字不可选中——`pointerdown` 挂整行，拖柄只剩视觉与键盘锚点（`ArrowUp` / `ArrowDown`）；文字不可选中由皮肤 `select-none` + 指针 `preventDefault` 双保险；松手写 `{ key, direction: "asc", sequence }`；行体不设 `touch-action`，触屏滚动即 `pointercancel`，拖拽仍走拖柄；`Escape` 取消。
- 不渲染工具栏：表格根只出 `TableGrid`（caption + 框 + 表头 + 表体）；筛选控件、列选择器与动作钮由消费方作为兄弟节点放在 DataTable 上方自组（同表格页模板），组件不提供内建工具栏或外挂槽。
- 表头 `th` 附加属性（`renderHeadCell` 发）：排序中出 `aria-sort` 与 `data-sorted`；可点击排序出 `data-sortable`；有面板且 `filterable` 出 `data-filterable`，有规则出 `data-filtered`。
- 默认文案（`DEFAULT_TEXTS`）：`filterColumnLabel` "Filter"、`sortAscendingText` "Sort ascending"、`sortDescendingText` "Sort descending"、`searchValuesText` "Search values"、`selectAllValuesText` "(Select All)"、`selectedValuesText` "Selected"、`clearSelectedText` "Clear"、`removeValueText` "Remove"、`clearColumnText` "Clear filter"、`sequenceHandleText` "Drag to reorder"、`customOrderText` "Custom order"、`greaterThanText` ">"、`greaterThanOrEqualText` "≥"、`lessThanText` "<"、`lessThanOrEqualText` "≤"、`addConditionText` "Add condition"、`removeConditionText` "Remove condition"；`sortTabText` / `filterTabText` 保留键位；面板读同一份 `texts`。
- 排序钮 / 拖柄 / 面板控件走原生可聚焦元素；表头点击排序只绑 `<th>` onClick，事件目标在操作组内不触发。

### 导出

- `DataTable`、`DataTableProps`（含 `filter` 组件位）