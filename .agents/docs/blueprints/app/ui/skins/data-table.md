# DataTable 皮肤（app/ui/skins/data-table.tsx）

做什么：DataTable 皮肤——包装 data-table 骨架，类注入 = `tableClasses`（共享观感正本在 `skins/table.tsx`，蓝图见 table.md）叠数据操作槽 `headActions` / `headLabel` / `filterButton` / `sortGroup` / `sortButton` / `sequenceList` / `sequenceRow` / `valueRow` / `dragHandle` / `columnsRow` / `columnsRowLabel` / `toolbar` / `columnsButton` / `columnsPanel`；`checkbox` 槽整包装 `checkboxPartClasses`（标准 44px 档）；`ellipsis` 槽整包装 `ellipsisPartClasses`。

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

1. 成品 `DataTable`：包装 data-table 骨架，类注入 = `tableClasses`（共享观感正本在 `skins/table.tsx`，蓝图见 table.md）叠数据操作槽 `headActions` / `headLabel` / `filterButton` / `sortGroup` / `sortButton` / `sequenceList` / `sequenceRow` / `valueRow` / `dragHandle` / `columnsRow` / `columnsRowLabel` / `toolbar` / `columnsButton` / `columnsPanel`；`checkbox` 槽整包装 `checkboxPartClasses`（标准 44px 档）；`ellipsis` 槽整包装 `ellipsisPartClasses`。
2. 依赖边界（用户定 2026-12-11）：筛选面板皮肤拆到 `skins/data-table-filter.tsx`，本文件**不再**引 `date-picker` / `multi-combobox` 皮肤，`TableClassNames` 也不再承载 `date` / `multiCombobox` / `panelInput` / `valueSearch` / `valueList` / `numberList` / `numberRow` / `addCondition` / `conditionRow` / `panelFooter` / `filterPanel` 这些面板专属槽——它们归 `DataTableFilterClassNames`。这样不用面板的宿主不会连日期、组合框一起下载。
3. 两行表头（用户定 2026-12-10）：`headCell` 去掉定高（`border-0 px-3 py-1`），高度由两行内容撑开；`headContent` 改纵排（`flex min-w-0 flex-col items-start gap-y-0.5`）；`headLabel` 单行截断；`headActions` 横排两钮（`flex items-center gap-x-0.5`）。可点击排序（`data-sortable`）只换指针与 hover 底色（`cursor-pointer` + `hover:bg-accent`），不发排序图标。
4. 列头两枚 icon 钮（排序 / 筛选）共用一条导出常量 `dataTableHeadButtonClasses`：`inline-flex size-6 shrink-0 ... rounded-sm p-0 text-inherit opacity-60 hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5`；`data-[filtered]` / `data-[sorted]` / `data-[open]` 恒 `opacity-100` 并转 `text-foreground`——列已筛 / 已排 / 面板打开在收起表头上仍可辨。筛选面板皮肤引这条常量，保证两枚钮外观一致。
5. 排序面板（本文件仍持有）：`popoverClasses.content` 整取 + `w-72` + `rounded-none` + `p-2` + `space-y-2`（无紧凑令牌覆写）；排序快捷行 `sortGroup` 右对齐两枚 icon 钮，快捷钮 `sortButton` 整取 `buttonVariants.text` + `pure-icon`（标准 44px 方形命中区，用户定 2026-12-16——面板内控件按自身标准档作答，不再借列头 24px icon 钮串）。序列列表 `sequenceList`：`max-h-52` 内滚、`p-1`；序列行 `sequenceRow`：`min-h-control select-none cursor-grab px-2 gap-x-2 hover:bg-accent`（整行可拖、文字不可选中——用户定 2026-12-16），拖柄 `GripVertical` 走 `dragHandle`（标准 44px 方形、`typo-secondary`，拖柄在面板画布上、无次要背景，读 `foreground`）。
6. 列显隐 / 列顺序：工具栏 `toolbar`——`flex items-center gap-2 pb-2`，`[&>[data-toolbar-extra]]:ms-auto` 把外挂内容推到右缘；列显隐钮 `columnsButton` 整取 `buttonVariants.outline`（标准 44px，与筛选器触发钮同款同高）；面板 `columnsPanel` 整取 Popover 配方 + `w-56 p-1` + `max-h-72 overflow-y-auto overscroll-contain`。行容器 `columnsRow`：`flex min-h-control items-center gap-x-1 rounded-md pe-1 hover:bg-accent`；行内 `ValueRow` 走 `columnsRowLabel`：`flex min-h-control min-w-0 flex-1 cursor-pointer items-center gap-x-2 rounded-md px-2 py-1 text-sm text-foreground has-[:checked]:font-strong`（整行 label，点文案即切换，选中加粗；hover 只归行容器，避免拖柄区不亮）。
7. 拖拽观感（列顺序与枚举序列共用）：`dragHandle` = `inline-flex size-control shrink-0 cursor-grab touch-none items-center justify-center rounded-md typo-secondary hover:text-foreground active:cursor-grabbing focus-visible:focus-ring [&_svg]:size-4`（标准 44px 命中区）；拖动中行 `data-[dragging]:bg-accent` + `data-[dragging]:text-accent-fg`（整行点亮，不降透明度，保持文字对比）；插入位 `data-[drop=before]:shadow-[inset_0_2px_0_0_var(--color-primary)]` / `data-[drop=after]:shadow-[inset_0_-2px_0_0_var(--color-primary)]`（内阴影画线，不挪版）。
8. 专属令牌：无（紧凑档已取消，不再有面板令牌覆写）。
