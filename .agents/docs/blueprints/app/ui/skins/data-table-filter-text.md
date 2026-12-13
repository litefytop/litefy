# 文字筛选槽皮肤（app/ui/skins/data-table-filter-text.tsx）

做什么：文字列子能力槽的皮肤——`multiComboboxClassNames` 整注入（输入常驻 → 候选 → 已选三段版式）；由工厂 `createDataTableFilter({ text })` 绑进面板。

## 组合

- [data-table-filter-text](../components/data-table-filter-text.md) — 使用其 `DataTableFilterText` 骨架
- [data-table-filter](./data-table-filter.md) — 使用其 `TextFilterSlotProps` 类型
- [multi-combobox](./multi-combobox.md) — 使用其 `multiComboboxClassNames`
- [cn](../utils/cn.md) — 使用其 `mergeSlots`

## 步骤

1. 注入：`mergeSlots(multiComboboxClassNames, classNames)`——默认三段版式打底、消费方 overrides 后到；骨架的五键文案映射与绑定逻辑原样透传。