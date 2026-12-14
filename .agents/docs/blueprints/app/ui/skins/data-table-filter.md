# DataTableFilter 皮肤（app/ui/skins/data-table-filter*.tsx）

做什么：DataTableFilter 皮肤——`skins/data-table-filter.tsx` 核心成品（组件条目 `data-table-filter` 的皮肤）：包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger` / `panel` / `panelInput` / `valueSearch` / `valueList` / `numberList` / `numberRow` / `addCondition` / `conditionRow` / `panelFooter`，`checkbox` 控制槽整注入 `checkboxCompactPartClasses`（值清单勾选盒密度）；导出 `DataTableFilter`（未绑定子能力，date / text 列走回退值区）与 `createDataTableFilter({ date?, text? })` 工厂——工厂把子能力槽绑成满足 `DataTableFilterProps<T>` 的组件（宿主须提升为模块级常量，勿在渲染中内联调用）；工厂对两个子能力件只 `import type`，静态零依赖。

## 组合

- [checkbox](./checkbox.md) — 使用其 `checkboxCompactPartClasses`
- [cn](../utils/cn.md) — 使用其 `mergeSlots`
- [data-table-filter](../components/data-table-filter.md) — 使用其 `DataTableFilter`、`DataTableFilterClassNames`、`DataTableFilterProps`、`DateFilterSlotProps` 等
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

拆分定稿（用户定 2026-12-11 二次拆分）：面板拆为核心 + 两个可选子能力 + 全量成品共四个条目，闭包各自独立——只用枚举 / 数字筛选的页面不付 DatePicker 与 MultiCombobox 的体积；全量成品等效拆分前面板。
## 条目

1. `skins/data-table-filter.tsx` 核心成品（组件条目 `data-table-filter` 的皮肤）：包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger` / `panel` / `panelInput` / `valueSearch` / `valueList` / `numberList` / `numberRow` / `addCondition` / `conditionRow` / `panelFooter`，`checkbox` 控制槽整注入 `checkboxCompactPartClasses`（值清单勾选盒密度）；导出 `DataTableFilter`（未绑定子能力，date / text 列走回退值区）与 `createDataTableFilter({ date?, text? })` 工厂——工厂把子能力槽绑成满足 `DataTableFilterProps<T>` 的组件（宿主须提升为模块级常量，勿在渲染中内联调用）；工厂对两个子能力件只 `import type`，静态零依赖。
2. `skins/data-table-filter-text.tsx` `DataTableFilterTextSlot`（组件条目 `data-table-filter-text` 的皮肤）：多值检索子能力渲染器——包装 `components/data-table-filter-text.tsx` 槽骨架，`MultiCombobox` + `multiComboboxClassNames` 整注入；`pageSize` 50 与 `fetcher` 透传在骨架层，文案映射（`selectedValuesText` / `clearSelectedText` / `removeValueText` / `searchValuesText`）在骨架层完成。
3. `skins/data-table-filter-date.tsx` `DataTableFilterDateSlot`（组件条目 `data-table-filter-date` 的皮肤）：日期区间子能力渲染器——包装 `components/data-table-filter-date.tsx` 槽骨架，`datePickerSkinProps` + `w-full`（日期列值区不裸奔）；今天 / 未来 7 天 / 本月快捷项（date-math 现算）随槽骨架迁移。
4. `skins/data-table-filter-full.tsx` `DataTableFilterFull`：工厂绑定两槽的静态成品（`createDataTableFilter({ date: DataTableFilterDateSlot, text: DataTableFilterTextSlot })`），等效拆分前的完整面板；rich demo（`data-table/filter.tsx`）与文档页用法节用它。纯皮肤条目（无同名骨架，同 card 律），`dependence` 指向 `data-table-filter` / `data-table-filter-text` / `data-table-filter-date` 三条目——独立皮肤条目的皮肤间相对导入经 dependence 解析，整链装得走。

### 面板样式细则（照搬既有口径，不改）

- 面板紧凑档（用户定 2026-12-11 从 data-table 迁来）：`popoverClasses.content` + `w-72 space-y-2 rounded-none p-2`，并经 field 的共享 `compactHeightClasses` 齐压高度令牌（用户定 2026-12-14 收口为方案令牌 `--height-compact`），令牌只在面板内生效、不外溢到页面。
- 触发钮：直接引 `skins/data-table.tsx` 的 `dataTableHeadButtonClasses`，与列头排序钮同一串——两枚钮同尺寸、同 hover、同 `data-open` / `data-filtered` 强化。
- 值搜索 `valueSearch` 节（`pb-2` 发丝分隔）+ 裸 `<input type="search">` 走 `panelInput`：`h-7 w-full rounded-none border-hair border-border bg-background px-2 text-sm shadow-frame`（骨架不内嵌 skin Input，裸输入律），占位符走 `placeholder:text-inherit`（读宿主继承的前景色，不另铺次要文本色）；值列表 `valueList`：`max-h-52` 内滚，行走 `valueRow`（由表格皮肤提供，见 `skins/data-table.md` 第 6 条），文字列的值区不套 `valueSearch` / `valueList`（避免双滚动）。
- 日期列值区 `conditionRow`：`border-b-hair pb-2`，直挂子能力槽渲染的 DatePicker。
- 数字条件行：`numberList`（`flex flex-col gap-y-2 border-b-hair pb-2`）+ `numberRow`（`flex items-center gap-x-1.5`，非按钮子项均分宽度）；选择器与数字输入都用 `panelInput`；行尾移除钮用 `trigger` 串；「添加条件」用 `addCondition`——`h-7` 透明底文字钮、`typo-secondary`、`[&_svg]:size-3.5`（面板画布上没有次要背景，读 `foreground`，也不挂 hover 文字色，用户定 2026-12-12）。
- 面板底部 `panelFooter`：`flex items-center justify-between border-t-hair pt-2`；Reset 走 `[data-variant=text]` 文字钮、Apply 走描边钮，两钮样式由 footer 后代选择器统一给出，骨架只引 headless ButtonRoot；footer 文字钮同样读 `foreground`。
- 专属令牌：无（双令牌为面板局部覆写）。

### 体积验收（temp/registry-size.mjs，口径 = 条目 url+skin 运行时相对导入闭包，已剔 import type）

- 核心条目 ≤ 80KB / ≤ 22 文件（popover + checkbox + button + chrome + date-math + 图标）；
- `data-table-filter-text` ≈ 30KB（multi-combobox 闭包）；`data-table-filter-date` ≈ 94KB（date-picker 闭包）；
- `data-table-filter-full` ≈ 162KB（与拆分前持平，拆分前的体积由「选择注入」的页面免付）。
