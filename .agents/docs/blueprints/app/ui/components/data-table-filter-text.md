# 文字筛选槽骨架（app/ui/components/data-table-filter-text.tsx）

做什么：数据表文字列的子能力槽骨架，导出 `DataTableFilterText`——把 MultiCombobox 绑进筛选面板的值区（pageSize 50），文案映射在此收口，值草稿状态归核心持有。

## 组合

- [multi-combobox](./multi-combobox.md) — 使用其 `MultiCombobox`
- [data-table-filter](./data-table-filter.md) — 使用其 `TextFilterSlotProps` 类型

## 步骤

- 绑定：value / onValueChange / options / fetcher / classNames 直传 MultiCombobox，`pageSize: 50` 固定。
- 文案映射：核心的 `texts` 五键（selectedLabel / clearText / removeLabel / searchText / emptyText）逐键转发，MultiCombobox 其余文案键不暴露——面板只答这五个。
- 边界：样式归皮肤层（`skins/data-table-filter-text.md`），骨架零外观。