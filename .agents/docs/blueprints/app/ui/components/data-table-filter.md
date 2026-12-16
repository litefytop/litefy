# DataTableFilter 骨架（app/ui/components/data-table-filter.tsx）

做什么：列头筛选面板（用户定 2026-12-11 从 data-table 拆出为独立条目）——确认式草稿面板，列头漏斗打开，`Apply` 才把草稿写成规则；底部 `Reset` 一键清空该列规则并关面板，单个删除走条件行移除钮（用户定 2026-12-16）。四种列型的能力全住本模块，不再有可注入的子能力槽。

## 组合

- [button](./button.md) — 使用其 `ButtonRoot`
- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`
- [date-math](../utils/date-math.md) — 使用其 `addDays`、`currentDate`、`endOfMonth`、`parseISODate`、`startOfMonth`、`toISODate`
- [date-picker](./date-picker.md) — 使用其 `DatePicker`、`DatePickerPreset`、`DateRange`、`DatePickerClassNames`
- [filter-query](../utils/filter-query.md) — 使用其 `FilterOperator`、`FilterRule`
- [multi-combobox](./multi-combobox.md) — 使用其零件 `MultiComboboxRoot` / `MultiComboboxSearch` / `MultiComboboxList` / `MultiComboboxHints` / `MultiComboboxSelected` 与 `MultiComboboxClassNames`
- [use-multi-combobox](../utils/use-multi-combobox.md) — 使用其 `useMultiCombobox`、`MultiComboboxFetcher`
- [popover](./popover.md) — 使用其 `Popover`
- [table](./table.md) — 使用其 `TableFilterFetcher`、`TableColumn`、`TableTexts`

## 步骤

- 定位：组合层条目，不是皮肤变体（本库 variant = 皮肤层 line / browser）。皮肤见 `skins/data-table-filter.md`。
- 依赖边界：`filter-query` 只 `import type`，运行时零依赖；`data-table.tsx` 只以 `import type` 取 `DataTableFilterProps`，运行时零依赖。值区两个编辑器（DatePicker / 文字列 `TextValueEditor`）静态引入，日期与文字列恒可用。

### 结构 / 槽位

- props `DataTableFilterProps<T>`：`column`（`TableColumn<T>`）、`data`（只读行集，用于本地去重取候选值）、`header`（列名字符串，进无障碍名称）、`rules` / `onChange`（规则受控）、`texts`（`TableTexts`，与表格共用一份）、`classNames`（`DataTableFilterClassNames`，面板专属槽）
- 值区按 `column.filterType` 分派，草稿状态全归本模块持有：日期 `range`、文字 / 枚举 `draft`、数字 `conditions`
- 日期列：`classNames.conditionRow` 容器里直接渲染 `DatePicker mode="range"`，快捷项（今天 / 未来 7 天 / 本月）由 `datePresets()` 现算传入，槽类名走 `classNames.date`
- 文字列（用户定 2026-12-16：原子拼装，不再内嵌面板组件）：内部件 `TextValueEditor` 用 `useMultiCombobox` 状态原子 + MultiCombobox 零件（Root / Search / List / Hints / Selected）自拼值区——`pageSize` 50、候选取 `column.options ?? values`、`fetcher` 取 `column.filterFetcher`、文案由 `TableTexts` 映射，槽类名走 `classNames.text`；草稿 / Apply 语义仍归本模块
- 枚举列：搜索框（`valueSearch` + `panelInput`）+ 值勾选清单（`valueList` / `valueRow`，`FilterValueRow`，整行是 Checkbox 的原生 label，点文案即勾选）；搜索只滤显示项、不滤数据
- 数字列条件行（用户定 2026-12-10，同日补 ≥ / ≤）：每行 = 操作符选择器（原生 `<select>`，`>` / `≥` / `<` / `≤` 对应 `gt` / `gte` / `lt` / `lte`，缺省用数学符号免国际化，`greaterThanText` 等可覆盖）+ 数字输入（`type="number"`）+ 行尾移除钮（`texts.removeConditionText`）；每操作符至多一行，「添加条件」只补未用的操作符，满四行不再出钮；目标操作符已被占则两行对调
- 值候选：`column.options` 非空直接用；否则扫 `data` 去重后按 `Intl.Collator(numeric)` 排序
- 面板外壳：`Popover` + `ListFilter` 触发钮，`aria-label` = `${texts.filterColumnLabel} ${header}`，`data-filtered` 标该列已有规则；`classNames.trigger` / `classNames.panel` 只认面板自己的槽（不从表格槽借）
- 规则写法：文字 / 枚举 `is` + 值数组（排序后落盘，空集合即删该列规则）；数字逐行落 `gt` / `gte` / `lt` / `lte`（值为合法数字才落，非数字行忽略，无有效行即删）；日期两端齐落 `between` + `[start, end]`、只有起点落 `after`、只有终点落 `before`；id 统一 `filter-${field}-${operator}`，同列旧规则先被替换（`withColumnRules`）
- 回显：面板打开时从 `rules` 还原——文字 / 枚举读 `is` 值数组、日期读 `between` / `before` / `after` 还原区间、数字读四操作符还原条件行（无规则时以一行空条件起步）；`Reset` 不回显，直接清空该列规则并关面板
- 全部控件走原生可聚焦元素（`select` / `input` / `button`），Tab 序自然

### 导出

- `DataTableFilter`、`DataTableFilterProps`、`DataTableFilterClassNames`（`date` / `text` 两个嵌套槽分别对应 DatePicker 与 MultiCombobox 的槽类型）