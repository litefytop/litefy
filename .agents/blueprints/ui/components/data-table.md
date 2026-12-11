# DataTable 骨架（app/ui/components/data-table.tsx）

- 职责（用户定 2026-12-10 重建，筛选方案 A 定稿；2026-12-11 筛选面板拆成独立条目）：数据表格成品，复用 `components/table.tsx` 的引擎 `TableGrid` 与共享类型（`TableColumn` / `SortState` / `TableTexts` / `TableClassNames` / `TableProps`，正本见 table.md）。本文件只叠加数据操作——两行表头（标题行 + 排序/筛选钮行）、排序（枚举列带自定义顺序）、列显隐工具栏与 `toolbarExtra` 槽。
- 依赖边界（用户定 2026-12-11）：本文件**不得**引 DatePicker / MultiCombobox / date-math / 筛面板内部件。筛选面板是独立条目 `data-table-filter.tsx`，经 `filter` 组件位注入；拆前整条约 214KB 的按需闭包里有 107KB 是"不用面板也得付"的日期 + 组合框 + 浮层件。
- v1 范围：行选择、列拖动、自动折叠不在本次重建（`table.md` 的 `SELECTION_KEY` / `INTERACTIVE_ROW_SELECTOR` 等挂点保留给后续）；`remoteFilters` 保留——为真时关内置执行，过滤由消费方经 `onFiltersChange` + 自备 `data` 接管。

## 结构 / 槽位

- props（继承 Table 全部 props，另加）：排序 `sort` / `onSortChange`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；**面板组件位** `filter?: React.ComponentType<DataTableFilterProps<T>>`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；工具栏 `toolbar`（默认 `true`，出列显隐钮）/ `toolbarExtra`；文案 `texts`（`Partial<TableTexts>`，英文缺省）
- `filter` 缺省即"无面板"：列上 `filterable: true` 只登记意图，不渲染漏斗，表头 `data-filterable` 也不发；`filters` / `onFiltersChange` 仍可用（宿主自己拼条件条，见文档「自组装筛选条」）。传了组件才出钮，组件收到 `{ column, data, header, rules, onChange, texts }`。
- 三态双模：`sort` / `filters` / `visibleColumns` 传 `undefined` 走内部态（初值取 `default*`），传值即受控；`on*Change` 两种模式都回调，内部态也先回写再回调
- 列字段消费：`sortable` 出排序钮、`filterable` 出筛选钮（须配 `filter` 组件位）；`filterType` 缺省——`options` 非空为 `"enum"`，其余 `"text"`（`"date"` / `"number"` 必须显式声明，不靠推断）；`options` 是值清单字典（本地传去重全集、远程传枚举字典）；`filterFetcher` 是文字列的远程候选（`{ keyword, page, size }` → `{ list, total }`，用户定 2026-12-10）；`compare` 作排序自定义比较器
- 表头两行制（用户定 2026-12-10）：`head.content` = 标题 `<span data-head-label>`（单行截断）+ 操作行 `<div data-head-action>`（`classNames.headActions`）内「排序钮 + 筛选钮」；两钮都没有时不出操作行，头格自然退回单行
- 排序钮形态：非枚举列（无 `options`）是循环钮——点标题或点钮按 `升 → 降 → 无` 循环；枚举列开排序面板——顶部正序 / 倒序两枚快捷钮（字典序、清自定义顺序），下方枚举值逐行可拖（`sequenceList` / `sequenceRow`，`GripVertical` 拖柄），拖动落下即写 `{ key, direction: "asc", sequence }`
- 排序执行：`sequence` 存在按序列下标作 rank（序列外的值排尾、按字典序）；否则取列 `compare`，缺省按 `String(row[key])` 的 `Intl.Collator(numeric)` 比较；`desc` 反向
- 筛选执行：`applyFilters(rows, filters)`（`utils/filter-query.ts` 纯函数，规则间 AND）；`remoteFilters` 为真时跳过
- 列显隐：工具栏「列显隐」Popover（`columnsPanel`）逐列 `ValueRow` 勾选，全部列按 `key` 写入/移出 `visibleColumns`；至少保留一列（清空请求被忽略）；渲染只出可见列——colgroup、列宽权重、`min-width`、空态 `colSpan` 全部按可见列算
- 工具栏：`toolbar` 或 `toolbarExtra` 任一存在即渲染 `classNames.toolbar` 行——列显隐钮在左（`toolbar: false` 时不渲染），`toolbarExtra` 在右；列显隐仍可受控使用，只是没有内置入口
- 表头 `th` 附加属性（`renderHeadCell` 发出）：排序中出 `aria-sort` 与 `data-sorted`；可点击排序（非枚举且 `sortable`）出 `data-sortable`；有面板且该列 `filterable` 才出 `data-filterable`、有规则出 `data-filtered`
- 文案默认（`DEFAULT_TEXTS`）：`filterColumnLabel` "Filter"、`sortAscendingText` "Sort ascending"、`sortDescendingText` "Sort descending"、`searchValuesText` "Search values"、`selectAllValuesText` "(Select All)"、`selectedValuesText` "Selected"、`clearSelectedText` "Clear"、`removeValueText` "Remove"、`clearColumnText` "Clear filter"、`columnsLabel` "View"、`sequenceHandleText` "Drag to reorder"、`customOrderText` "Custom order"、`greaterThanText` ">"、`greaterThanOrEqualText` "≥"、`lessThanText` "<"、`lessThanOrEqualText` "≤"、`addConditionText` "Add condition"、`removeConditionText` "Remove condition"、`sortTabText` / `filterTabText` 保留键位（本版无 tab 面板，不消费）；面板用的文案由面板自己读同一份 `texts`
- 排序钮 / 拖柄 / 面板内控件全部走原生可聚焦元素，Tab 序自然；表头点击排序只绑 `<th>` onClick，事件目标在操作行内时不触发

## 导出

- `DataTable` 成品、`DataTableProps` 类型（含 `filter` 组件位）
