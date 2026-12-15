# DataTableFilter 皮肤（app/ui/skins/data-table-filter.tsx）

做什么：DataTableFilter 皮肤——包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger` / `panel` / `panelInput` / `valueSearch` / `valueList` / `numberList` / `numberRow` / `addCondition` / `conditionRow` / `panelFooter`，`checkbox` 控制槽整注入 `checkboxDensePartClasses`，两个内嵌值区在渲染时注入自己的槽类名：日期走 `datePickerSkinProps({ classNames, className: "w-full" })`，文字走 `multiComboboxClassNames` 叠加用户槽。导出单一成品 `DataTableFilter`。

## 组合

- [checkbox](./checkbox.md) — 使用其 `checkboxDensePartClasses`
- [cn](../utils/cn.md) — 使用其 `mergeSlots`
- [data-table-filter](../components/data-table-filter.md) — 使用其 `DataTableFilter`、`DataTableFilterClassNames`、`DataTableFilterProps`
- [date-picker](./date-picker.md) — 使用其 `datePickerSkinProps`
- [multi-combobox](./multi-combobox.md) — 使用其 `multiComboboxClassNames`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

### 条目

- 唯一条目 `skins/data-table-filter.tsx`（组件条目 `data-table-filter` 的皮肤）：四种列型一次接齐，不再有核心 / 子能力 / 全量四条目之分，也没有 `createDataTableFilter` 工厂。日期与文字两块的槽类名在渲染时合并——日期要按实例深合并 `calendar` 等嵌套槽，因此不接受模块级静态绑定。

### 面板样式细则（照搬既有口径，不改）

- 面板紧凑档（用户定 2026-12-11 从 data-table 迁来）：`popoverClasses.content` + `w-72 space-y-2 rounded-none p-2`，并经 field 的共享 `compactHeightClasses` 齐压高度令牌（用户定 2026-12-14 收口为方案令牌 `--height-compact`），令牌只在面板内生效、不外溢到页面。
- 触发钮：直接引 `skins/data-table.tsx` 的 `dataTableHeadButtonClasses`，与列头排序钮同一串——两枚钮同尺寸、同 hover、同 `data-open` / `data-filtered` 强化。
- 值搜索 `valueSearch` 节（`pb-2` 发丝分隔）+ 裸 `<input type="search">` 走 `panelInput`：`h-7 w-full rounded-none border-hair border-border bg-background px-2 text-sm shadow-frame`（骨架不内嵌 skin Input，裸输入律），占位符走 `placeholder:text-inherit`（读宿主继承的前景色，不另铺次要文本色）；值列表 `valueList`：`max-h-52` 内滚，行走 `valueRow`（由表格皮肤提供，见 `skins/data-table.md` 第 6 条），文字列的值区不套 `valueSearch` / `valueList`（避免双滚动）。
- 日期列值区 `conditionRow`：`border-b-hair pb-2`，内嵌 DatePicker 由 `datePickerSkinProps` + `w-full` 承外观（日期列值区不裸奔）；快捷项（今天 / 未来 7 天 / 本月）由骨架现算传入。
- 文字列值区：内嵌 `MultiCombobox`，整注入 `multiComboboxClassNames`（输入常驻 → 候选 → 已选三段版式），用户 `classNames.text` 在其上叠加。
- 数字条件行：`numberList`（`flex flex-col gap-y-2 border-b-hair pb-2`）+ `numberRow`（`flex items-center gap-x-1.5`，非按钮子项均分宽度）；选择器与数字输入都用 `panelInput`；行尾移除钮用 `trigger` 串；「添加条件」用 `addCondition`——`h-7` 透明底文字钮、`typo-secondary`、`[&_svg]:size-3.5`（面板画布上没有次要背景，读 `foreground`，也不挂 hover 文字色，用户定 2026-12-12）。
- 面板底部 `panelFooter`：`flex items-center justify-between border-t-hair pt-2`；Reset 走 `[data-variant=text]` 文字钮、Apply 走描边钮，两钮样式由 footer 后代选择器统一给出，骨架只引 headless ButtonRoot；footer 文字钮同样读 `foreground`。
- 专属令牌：无（双令牌为面板局部覆写）。

### 体积口径

- 面板条目现在带全四种列型：`data-table-filter` 的闭包含 DatePicker（日历）与 MultiCombobox 两棵子树（用户定 2026-12-15：不再按子能力拆件，四列型合一个面板）。