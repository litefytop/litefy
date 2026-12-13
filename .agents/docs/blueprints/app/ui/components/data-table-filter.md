# DataTableFilter 骨架（app/ui/components/data-table-filter.tsx）

做什么：DataTableFilter 骨架——职责（用户定 2026-12-11 从 data-table 拆出为独立条目；同日二次拆分定稿「子能力可注入」）：列头筛选面板的确认式草稿面板——列头漏斗打开，底部 `Reset` 只清草稿、`Apply` 才把草稿写成规则。

## 组合

- [button](./button.md) — 使用其 `ButtonRoot`
- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`
- [date-math](../utils/date-math.md) — 使用其 `parseISODate`、`toISODate`
- [date-picker](./date-picker.md) — 使用其 `DateRange`、`DatePickerClassNames`
- [filter-query](../utils/filter-query.md) — 使用其 `FilterOperator`、`FilterRule`
- [popover](./popover.md) — 使用其 `Popover`
- [table](./table.md) — 使用其 `TableFilterFetcher`、`TableColumn`、`TableTexts`

## 步骤

- 职责（用户定 2026-12-11 从 data-table 拆出为独立条目；同日二次拆分定稿「子能力可注入」）：列头筛选面板的确认式草稿面板——列头漏斗打开，底部 `Reset` 只清草稿、`Apply` 才把草稿写成规则。核心承载枚举列搜索 + 勾选与数字列「选择器 + 单值」条件行；日期列区间选择器与文字列多值组合框降级为可选子能力槽（`date` / `text`），未注入时该列型回退枚举勾选值区。
- 依赖边界：核心只引 Popover / ButtonRoot / Checkbox / ListFilter 图标 / date-math（`parseISODate` / `toISODate` 区间 ↔ 规则换算，1KB 级工具）；`filter-query` 只 `import type`（FilterOperator / FilterRule），运行时零依赖。DatePicker 与 MultiCombobox 移入子能力件，核心对两者静态零依赖——不用子能力的宿主不为它们付费。`data-table.tsx` 只以 `import type` 取 `DataTableFilterProps`，运行时零依赖。
- 子能力件 = 同名 headless + 皮肤对：`components/data-table-filter-text.tsx` 配 `skins/data-table-filter-text.tsx`、`components/data-table-filter-date.tsx` 配 `skins/data-table-filter-date.tsx`——注册表各自成组件条目（url + skin），`add` 装得走 dependence（独立皮肤条目不追骨架相对导入，故槽渲染器必须有骨架层）；`range` / `value` 草稿状态归核心持有，槽是无状态渲染器，槽类型由核心导出、子能力件 `import type` 取。
- 定位：组合层条目，不是皮肤变体（本库 variant = 皮肤层 line / browser）。皮肤见 `skins/data-table-filter.md`。

### 结构 / 槽位

- props `DataTableFilterProps<T>`：`column`（`TableColumn<T>`）、`data`（只读行集，用于本地去重取候选值）、`header`（列名字符串，进无障碍名称）、`rules` / `onChange`（规则受控）、`texts`（`TableTexts`，与表格共用一份）、`classNames`（`DataTableFilterClassNames`，面板专属槽）、两个可选子能力槽（见下）
- 子能力槽（可选，`ComponentType`，由皮肤工厂绑定）：
  - `date?: ComponentType<DateFilterSlotProps>`：日期列值区渲染器。槽 props = `{ range: DateRange; onRangeChange(range: DateRange): void; className?: string; classNames?: DatePickerClassNames }`——纯渲染器，区间草稿状态归核心持有（打开回显、`Reset`、`Apply` 全在核心），槽只负责画 `DatePicker mode="range"` 与快捷项；`DateRange` / `DatePickerClassNames` 由核心 `import type` 自 date-picker
  - `text?: ComponentType<TextFilterSlotProps>`：文字列值区渲染器。槽 props = `{ value: string[]; onValueChange(next: string[]): void; options: string[]; fetcher?: FilterFetcher（`column.filterFetcher` 原型）; classNames?: Record<string, string>; texts: { selectedLabel; clearText; removeLabel; searchText; emptyText } }`——`MultiCombobox` 的绑定细节（`pageSize` 50、文案映射）全部内化为槽的实现
- 回退（未注入子能力）：日期 / 文字列按枚举列渲染值区——值取 `valuesOf`（数据去重，空串跳过，上限 500 条），勾选落 `is` 规则；开发期 `console.warn` 提示注入对应子能力（模块级一次性标记防刷屏）；`filterFetcher` 仅在文字槽注入后生效，回退形态不消费
- 值候选：`column.options` 非空直接用；否则扫 `data` 去重后按 `Intl.Collator(numeric)` 排序
- 面板外壳：`Popover` + `ListFilter` 触发钮，`aria-label` = `${texts.filterColumnLabel} ${header}`，`data-filtered` 标该列已有规则；`classNames.trigger` / `classNames.panel` 只认面板自己的槽（不再从表格槽借）
- 枚举列：搜索框（`valueSearch` + `panelInput`）+ 值勾选清单（`valueList` / `valueRow`，`ValueRow` 原语，点文案即勾选）；搜索只滤显示项、不滤数据
- 数字列条件行（用户定 2026-12-10，同日补 ≥ / ≤）：每行 = 操作符选择器（原生 `<select>`，`>` / `≥` / `<` / `≤` 对应 `gt` / `gte` / `lt` / `lte`，缺省用数学符号免国际化，`greaterThanText` 等可覆盖）+ 数字输入（`type="number"`）+ 行尾移除钮（`texts.removeConditionText`）；每操作符至多一行，「添加条件」只补未用的操作符，满四行不再出钮；目标操作符已被占则两行对调
- 规则写法：文字 / 枚举 `is` + 值数组（排序后落盘，空集合即删该列规则）；数字逐行落 `gt` / `gte` / `lt` / `lte`（值为合法数字才落，非数字行忽略，无有效行即删）；日期两端齐落 `between` + `[start, end]`、只有起点落 `after`、只有终点落 `before`；id 统一 `filter-${field}-${operator}`，同列旧规则先被替换（`withColumnRules`）
- 回显：面板打开或 `Reset` 时从 `rules` 还原——文字列读 `is` 值数组、日期列读 `between` / `before` / `after` 还原区间、数字列读四操作符还原条件行（无规则时以一行空条件起步）
- 全部控件走原生可聚焦元素（`select` / `input` / `button`），Tab 序自然

### 导出

- 核心（`components/data-table-filter.tsx`）：`DataTableFilter`、`DataTableFilterProps`、`DataTableFilterClassNames`（`multiCombobox` / `date` 两槽移出，归子能力件自身 props）、`DateFilterSlotProps`、`TextFilterSlotProps`
- 槽骨架（`components/data-table-filter-text.tsx` / `-date.tsx`）：`DataTableFilterText` / `DataTableFilterDate`——无状态渲染器，皮肤注入样式
