# DataTable 皮肤（app/ui/skins/data-table.tsx）

做什么：DataTable 皮肤——包装 data-table 骨架，类注入 = `tableClasses`（正本在 `skins/table.tsx`）叠数据操作槽 `headActions` / `headLabel` / `filterButton` / `sortGroup` / `sortButton` / `sequenceList` / `sequenceRow` / `valueRow` / `dragHandle` / `columnsRow` / `columnsRowLabel` / `toolbar` / `columnsButton` / `columnsPanel`；`checkbox` 槽整包装 `checkboxPartClasses`；`ellipsis` 槽整包装 `ellipsisPartClasses`。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [checkbox](./checkbox.md) — 使用其 `checkboxPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [data-table](../components/data-table.md) — 使用其 `DataTable`、`DataTableProps`
- [ellipsis](./ellipsis.md) — 使用其 `ellipsisPartClasses`
- [popover](./popover.md) — 使用其 `popoverClasses`
- [table](../components/table.md) — 使用其 `TableClassNames`
- [table](./table.md) — 使用其 `tableClasses`、`tableRootClasses`

## 步骤

1. 成品 `DataTable`：包装 data-table 骨架，类注入 = `tableClasses` 叠数据操作槽；`checkbox` 槽整包装 `checkboxPartClasses`（标准 44px 档）；`ellipsis` 槽整包装 `ellipsisPartClasses`。
2. 依赖边界：筛选面板皮肤拆到 `skins/data-table-filter.tsx`，本文件**不引** `date-picker` / `multi-combobox` 皮肤，`TableClassNames` 不承载 `date` / `multiCombobox` / `panelInput` / `valueSearch` / `valueList` / `numberList` / `numberRow` / `addCondition` / `conditionRow` / `panelFooter` / `filterPanel`（归 `DataTableFilterClassNames`），不用面板的宿主不连日期、组合框一起下载。
3. 条件换行表头：`headCell` 去掉定高（`border-0 px-3 py-1`），高度由内容行撑开；`headContent` 横向可换行（`flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5`）；`headLabel` 继承 `tableClasses`（单行不折行、不截断）；`headActions` 横排（`flex shrink-0 items-center gap-x-0.5`），带 `data-head-break` 时 `basis-full` 独占第二行（`data-[head-break]:basis-full`）——单钮与标题同行，排序与筛选并存才换行。可点击排序（`data-sortable`）只换 `cursor-pointer` + `hover:bg-accent`，不发排序图标。
4. 列头两枚 icon 钮（排序 / 筛选）共用导出常量 `dataTableHeadButtonClasses`：`inline-flex size-6 shrink-0 ... rounded-sm p-0 text-inherit opacity-60 hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5`；`data-[filtered]` / `data-[sorted]` / `data-[open]` 恒 `opacity-100` 并转 `text-foreground`。筛选面板皮肤引这条常量。
5. 排序面板（本文件持有）：`popoverClasses.content` 整取 + `w-72` + `rounded-none` + `p-2` + `space-y-2`；排序快捷行 `sortGroup` 右对齐两枚 icon 钮，快捷钮 `sortButton` 整取 `buttonVariants.text` + `pure-icon`（44px 方形命中区）。序列列表 `sequenceList`：`max-h-52` 内滚、`p-1`；序列行 `sequenceRow`：`min-h-control select-none cursor-grab px-2 gap-x-2 hover:bg-accent`，拖柄 `GripVertical` 走 `dragHandle`（44px 方形、`typo-secondary`、读 `foreground`）。
6. 列显隐 / 列顺序：工具栏 `toolbar`——`density-compact flex flex-wrap items-center gap-2 pb-2`（工具区控件随作用域落 32px / 触控 44px；筛选控件一行放不下即折成多行，不挤压成单行横向滚动），`[&>[data-toolbar-extra]]:ms-auto` 推外挂内容到右缘，`min-w-0` + `max-w-full` 让折行后的外挂内容收进容器宽度、不撑出横向滚动；列显隐钮 `columnsButton` 整取 `buttonVariants.outline`；面板 `columnsPanel` 整取 Popover 配方 + `w-56 p-1` + `max-h-72 overflow-y-auto overscroll-contain`。行容器 `columnsRow`：`flex min-h-control items-center gap-x-1 rounded-md pe-1 hover:bg-accent`；行内 `ValueRow` 走 `columnsRowLabel`：`flex min-h-control min-w-0 flex-1 cursor-pointer items-center gap-x-2 rounded-md px-2 py-1 text-sm text-foreground has-[:checked]:font-strong`（整行 label，hover 只归行容器）。
7. 拖拽观感（列顺序与枚举序列共用）：`dragHandle` = `inline-flex size-control shrink-0 cursor-grab touch-none items-center justify-center rounded-md typo-secondary hover:text-foreground active:cursor-grabbing focus-visible:focus-ring [&_svg]:size-4`；拖动中行 `data-[dragging]:bg-accent` + `data-[dragging]:text-accent-fg`；插入位 `data-[drop=before]:shadow-[inset_0_2px_0_0_var(--color-primary)]` / `data-[drop=after]:shadow-[inset_0_-2px_0_0_var(--color-primary)]`。
8. 专属令牌：无。