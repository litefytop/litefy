# 日期筛选槽皮肤（app/ui/skins/data-table-filter-date.tsx）

做什么：日期列子能力槽的皮肤——`datePickerSkinProps` 注入日期选择器外观，外加 `w-full` 防值区裸奔；由工厂 `createDataTableFilter({ date })` 绑进面板。

## 组合

- [data-table-filter-date](../components/data-table-filter-date.md) — 使用其 `DataTableFilterDate` 骨架
- [data-table-filter](./data-table-filter.md) — 使用其 `DateFilterSlotProps` 类型
- [date-picker](./date-picker.md) — 使用其 `datePickerSkinProps`
- [cn](../utils/cn.md) — 使用其 `cn`

## 步骤

1. 注入：`classNames` 经 `datePickerSkinProps` 折算成日期选择器的段位类名映射，`cn("w-full", className)` 保槽占满值区——骨架的区间逻辑、快捷项均原样透传。