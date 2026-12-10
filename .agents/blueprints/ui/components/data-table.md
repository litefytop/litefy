# DataTable 骨架（app/ui/components/data-table.tsx）

- 职责（用户定 2026-12-10 重建，筛选方案 A 定稿；同日数字筛选改条件行）：数据表格成品，复用 `components/table.tsx` 的引擎 `TableGrid` 与共享类型（`TableColumn` / `SortState` / `TableTexts` / `TableClassNames` / `TableProps`，正本见 table.md）。本文件只叠加数据操作——两行表头（标题行 + 排序/筛选钮行）、方案 A 确认式列筛选面板、排序（枚举列带自定义顺序）、列显隐工具栏与 `toolbarExtra` 槽；DatePicker / Popover / filter-query / ButtonRoot 依赖只在本文件引入，Table-only 引入不背这些。
- v1 范围：行选择、列拖动、自动折叠不在本次重建（`table.md` 的 `SELECTION_KEY` / `INTERACTIVE_ROW_SELECTOR` 等挂点保留给后续）；`remoteFilters` 保留——为真时关内置执行，规则仍由面板编辑并回调，过滤由消费方经 `onFiltersChange` + 自备 `data` 接管。

## 结构 / 槽位

- props（继承 Table 全部 props，另加）：排序 `sort` / `onSortChange`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；工具栏 `toolbar`（默认 `true`，出列显隐钮）/ `toolbarExtra`；文案 `texts`（`Partial<TableTexts>`，英文缺省）
- 三态双模：`sort` / `filters` / `visibleColumns` 传 `undefined` 走内部态（初值取 `default*`），传值即受控；`on*Change` 两种模式都回调，内部态也先回写再回调
- 列字段消费：`sortable` 出排序钮、`filterable` 出筛选钮；`filterType` 缺省——`options` 非空为 `"enum"`，其余 `"text"`（`"date"` / `"number"` 必须显式声明，不靠推断）；`options` 是值清单字典（本地传去重全集、远程传枚举字典），不传时本地按数据去重（排序、上限 500 条）；`filterFetcher` 是文字列的远程候选（`{ keyword, page, size }` → `{ list, total }`，用户定 2026-12-10），给了就交给服务端分页；`compare` 作排序自定义比较器
- 表头两行制（用户定 2026-12-10）：`head.content` = 标题 `<span data-head-label>`（单行截断）+ 操作行 `<div data-head-action>`（`classNames.headActions`）内「排序钮 + 筛选钮」；两钮都没有时不出操作行，头格自然退回单行
- 筛选触发钮：`<button type="button">` 承载 `ListFilter`，`aria-label` = `${texts.filterColumnLabel} ${header}`，带 `aria-expanded` / `data-open` / `data-filtered`（该列有规则）/ `data-sorted`（该列排序中）；点击 stopPropagation
- 筛选面板（方案 A）：列头 Popover，草稿态——底部 `Reset` 只清草稿，`Apply` 才把草稿写入规则；面板按列型分四种值区（用户定 2026-12-10，数字列同日改条件行）：文字列 `MultiCombobox`（`value` / `onValueChange` 绑草稿，`options` 取 `options` 否则数据去重值，`fetcher` 取 `filterFetcher`，`pageSize` 50，文案走 `selectedValuesText` / `clearSelectedText` / `removeValueText` / `searchValuesText`）；枚举列搜索框（`valueSearch` + `panelInput`）+ 值勾选清单（`valueList` / `valueRow`，`ValueRow` 原语，点文案即勾选）；数字列条件行清单（`numberList` / `numberRow`，见下条）；日期列 `DatePicker mode="range"`（`date` 控制槽）+ 今天 / 未来 7 天 / 本月快捷项
- 数字条件行（用户定 2026-12-10，同日补 ≥ / ≤）：每行 = 操作符选择器（原生 `<select>`，四项——`>` / `≥` / `<` / `≤` 对应 `gt` / `gte` / `lt` / `lte`，缺省选项直接用数学符号——免国际化，`greaterThanText` / `greaterThanOrEqualText` / `lessThanText` / `lessThanOrEqualText` 可覆盖成文字，`panelInput` 着装）+ 数字输入（`type="number"`，`panelInput` 着装）+ 行尾移除钮（`X` 图标，`texts.removeConditionText` 作可访问名）；每操作符至多一行，「添加条件」（`Plus` 图标 + `texts.addConditionText`，`addCondition` 槽）只补未用的操作符，满四行不再出钮；大于族与小于族各落一条即等价区间，不再设 `between` 操作符，所有数字条件都是「选择器 + 单值」同款格式（用户定 2026-12-10）
- 数字规则：`Apply` 逐行落规则——值为合法数字的行写 `{ id: filter-${field}-gt | -gte | -lt | -lte, operator, value: 字符串 }`（每操作符至多一条，规则间 AND，大于族 + 小于族齐备即区间）；无有效行即删该列规则；非数字输入的行忽略不落；回显——面板打开 / Reset 时读该列 `gt` / `gte` / `lt` / `lte` 规则还原成条件行，无规则时以一行空条件起步
- 值清单规则（文字 / 枚举列）：勾选集合 = 该列 `is` 规则的值；点 `Apply` 写成 `{ id: filter-${field}-is, operator: "is", value: string[] }`，空集合即删该列规则；搜索只滤显示项、不滤数据
- 日期规则：两端齐落 `between` + `[start, end]`、只有起点落 `after`、只有终点落 `before`（`applyFilters` 的 `between` 必须两端齐备，日期字符串不能走数值比较）；id `filter-${field}-date`；规则反向回显成草稿区间
- 排序钮形态：非枚举列（无 `options`）是循环钮——点标题或点钮按 `升 → 降 → 无` 循环；枚举列开排序面板——顶部正序 / 倒序两枚快捷钮（字典序、清自定义顺序），下方枚举值逐行可拖（`sequenceList` / `sequenceRow`，`GripVertical` 拖柄），拖动落下即写 `{ key, direction: "asc", sequence }`
- 排序执行：`sequence` 存在按序列下标作 rank（序列外的值排尾、按字典序）；否则取列 `compare`，缺省按 `String(row[key])` 的 `Intl.Collator(numeric)` 比较；`desc` 反向
- 筛选执行：`applyFilters(rows, filters)`（`utils/filter-query.ts` 纯函数，规则间 AND）；`remoteFilters` 为真时跳过；数字列一条字段可挂多条规则（`gt` / `lt` 各一），其余列型仍一列一条
- 列显隐：工具栏「列显隐」Popover（`columnsPanel`）逐列 `ValueRow` 勾选，全部列按 `key` 写入/移出 `visibleColumns`；至少保留一列（清空请求被忽略）；渲染只出可见列——colgroup、列宽权重、`min-width`、空态 `colSpan` 全部按可见列算
- 工具栏：`toolbar` 或 `toolbarExtra` 任一存在即渲染 `classNames.toolbar` 行——列显隐钮在左（`toolbar: false` 时不渲染），`toolbarExtra` 在右；列显隐仍可受控使用，只是没有内置入口
- 表头 `th` 附加属性（`renderHeadCell` 发出）：排序中出 `aria-sort` 与 `data-sorted`；可点击排序（非枚举且 `sortable`）出 `data-sortable`；可筛列出 `data-filterable`、有规则出 `data-filtered`
- 文案默认（`DEFAULT_TEXTS`）：`filterColumnLabel` "Filter"、`sortAscendingText` "Sort ascending"、`sortDescendingText` "Sort descending"、`searchValuesText` "Search values"、`selectAllValuesText` "(Select All)"、`selectedValuesText` "Selected"、`clearSelectedText` "Clear"、`removeValueText` "Remove"、`clearColumnText` "Clear filter"、`columnsLabel` "View"、`sequenceHandleText` "Drag to reorder"、`customOrderText` "Custom order"、`greaterThanText` ">"、`greaterThanOrEqualText` "≥"、`lessThanText` "<"、`lessThanOrEqualText` "≤"、`addConditionText` "Add condition"、`removeConditionText` "Remove condition"、`sortTabText` / `filterTabText` 保留键位（本版无 tab 面板，不消费）
- 排序钮 / 拖柄 / 面板内控件全部走原生可聚焦元素，Tab 序自然；表头点击排序只绑 `<th>` onClick，事件目标在操作行内时不触发

## 导出

- `DataTable` 成品、`DataTableProps` 类型
