# 筛选面板全量成品（app/ui/skins/data-table-filter-full.tsx）

做什么：工厂绑定日期 / 文字两槽的完整筛选面板——等效拆分前的完整能力面；只要枚举与数字筛选就用核心 DataTableFilter，不为两个子能力付闭包体积。

## 组合

- [data-table-filter](./data-table-filter.md) — 使用其 `createDataTableFilter` 工厂
- [data-table-filter-date](./data-table-filter-date.md) — 使用其 `DataTableFilterDateSlot`
- [data-table-filter-text](./data-table-filter-text.md) — 使用其 `DataTableFilterTextSlot`

## 步骤

1. 工厂绑定：`createDataTableFilter({ date, text })` 一次成件，`/* @__PURE__ */` 标注保摇树——不用全量的消费者不会把两槽拉进闭包。
2. 边界：本文件只做装配，无外观无逻辑；增量能力（新槽）走工厂再注册。