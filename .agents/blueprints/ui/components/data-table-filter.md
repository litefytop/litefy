# DataTableFilter 骨架（app/ui/components/data-table-filter.tsx）

- 职责（用户定 2026-12-11 从 data-table 拆出）：列头筛选面板的确认式草稿面板——列头漏斗打开，底部 `Reset` 只清草稿、`Apply` 才把草稿写成规则。四种列型值区：文字列多值组合框、枚举列搜索 + 勾选、数字列「选择器 + 单值」条件行、日期列区间选择器。
- 依赖边界：本文件独占 DatePicker / MultiCombobox / Popover / date-math / filter-query 的规则助手。`data-table.tsx` 只以 `import type` 取 `DataTableFilterProps`，运行时零依赖；不传 `filter` 组件位的宿主因此不下载这些件。
- 定位：组合层条目，不是皮肤变体（本库 variant = 皮肤层 line / browser）。皮肤见 `skins/data-table-filter.md`。

## 结构 / 槽位

- props `DataTableFilterProps<T>`：`column`（`TableColumn<T>`）、`data`（只读行集，用于本地去重取候选值）、`header`（列名字符串，进无障碍名称）、`rules` / `onChange`（规则受控）、`texts`（`TableTexts`，与表格共用一份）、`classNames`（`DataTableFilterClassNames`，面板专属槽）
- 值候选：`column.options` 非空直接用；否则扫 `data` 去重（空串跳过，上限 500 条）后按 `Intl.Collator(numeric)` 排序
- 面板外壳：`Popover` + `ListFilter` 触发钮，`aria-label` = `${texts.filterColumnLabel} ${header}`，`data-filtered` 标该列已有规则；`classNames.trigger` / `classNames.panel` 只认面板自己的槽（不再从表格槽借）
- 文字列：`MultiCombobox` 绑草稿（`options` 取候选值，`fetcher` 取 `column.filterFetcher` 交服务端分页，`pageSize` 50，文案走 `selectedValuesText` / `clearSelectedText` / `removeValueText` / `searchValuesText`）
- 枚举列：搜索框（`valueSearch` + `panelInput`）+ 值勾选清单（`valueList` / `valueRow`，`ValueRow` 原语，点文案即勾选）；搜索只滤显示项、不滤数据
- 数字列条件行（用户定 2026-12-10，同日补 ≥ / ≤）：每行 = 操作符选择器（原生 `<select>`，`>` / `≥` / `<` / `≤` 对应 `gt` / `gte` / `lt` / `lte`，缺省用数学符号免国际化，`greaterThanText` 等可覆盖）+ 数字输入（`type="number"`）+ 行尾移除钮（`texts.removeConditionText`）；每操作符至多一行，「添加条件」只补未用的操作符，满四行不再出钮；目标操作符已被占则两行对调
- 规则写法：文字 / 枚举 `is` + 值数组（排序后落盘，空集合即删该列规则）；数字逐行落 `gt` / `gte` / `lt` / `lte`（值为合法数字才落，非数字行忽略，无有效行即删）；日期两端齐落 `between` + `[start, end]`、只有起点落 `after`、只有终点落 `before`；id 统一 `filter-${field}-${operator}`，同列旧规则先被替换（`withColumnRules`）
- 回显：面板打开或 `Reset` 时从 `rules` 还原——文字列读 `is` 值数组、日期列读 `between` / `before` / `after` 还原区间、数字列读四操作符还原条件行（无规则时以一行空条件起步）
- 全部控件走原生可聚焦元素（`select` / `input` / `button`），Tab 序自然

## 导出

- `DataTableFilter`、`DataTableFilterProps`、`DataTableFilterClassNames`
