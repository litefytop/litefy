# DataTableFilter 皮肤（app/ui/skins/data-table-filter.tsx）

1. 成品 `DataTableFilter`：包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger / panel / panelInput / valueSearch / valueList / numberList / numberRow / addCondition / conditionRow / panelFooter`，并把三个控制槽整注入——`checkbox` 走 `checkboxCompactPartClasses`（值清单勾选盒密度）、`multiCombobox` 走 `multiComboboxClassNames`（文字列值区是内嵌骨架 MultiCombobox，不注入就无样式）、`date` 走 `datePickerSkinProps` + `w-full`（日期列值区直挂 DatePicker，不裸奔）。
2. 面板紧凑档（用户定 2026-12-11 从 data-table 迁来）：`popoverClasses.content` + `w-72 space-y-2 rounded-none p-2`，并压双令牌 `[--height-control:1.75rem] [--height-field:1.75rem]`，令牌只在面板内生效、不外溢到页面。
3. 触发钮：直接引 `skins/data-table.tsx` 的 `dataTableHeadButtonClasses`，与列头排序钮同一串——两枚钮同尺寸、同 hover、同 `data-open` / `data-filtered` 强化，肉眼看不出是两条链路。
4. 值搜索 `valueSearch` 节（`pb-2` 发丝分隔）+ 裸 `<input type="search">` 走 `panelInput`：`h-7 w-full rounded-none border-hair border-border bg-background px-2 text-sm shadow-frame`（骨架不内嵌 skin Input，裸输入律；紧凑档由令牌与无圆角表达）。值列表 `valueList`：`max-h-52` 内滚，行走 `valueRow`（由表格皮肤提供，见 `skins/data-table.md` 第 6 条），文字列的值区不套 `valueSearch` / `valueList`（避免双滚动）。
5. 日期列值区 `conditionRow`：`border-b-hair pb-2`，直挂 DatePicker（`date` 控制槽给出 `w-full` 与 calendar 子皮肤）。
6. 数字条件行：`numberList`（`flex flex-col gap-y-2 border-b-hair pb-2`）+ `numberRow`（`flex items-center gap-x-1.5`，非按钮子项均分宽度）；选择器与数字输入都用 `panelInput`；行尾移除钮用 `trigger` 串；「添加条件」用 `addCondition`——`h-7` 透明底文字钮、`text-muted-foreground`、hover 转前景、`[&_svg]:size-3.5`。
7. 面板底部 `panelFooter`：`flex items-center justify-between border-t-hair pt-2`；Reset 走 `[data-variant=text]` 文字钮（透明底、`text-muted-foreground`、hover 转前景），Apply 走描边钮（`h-7`、发丝边、`bg-background`、`shadow-frame`、hover `accent`）——两钮样式由 footer 的后代选择器统一给出，骨架只引 headless ButtonRoot。
8. 专属令牌：无（第 2 条的双令牌为面板局部覆写）。
