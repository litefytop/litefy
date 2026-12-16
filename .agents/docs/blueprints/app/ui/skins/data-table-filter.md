# DataTableFilter 皮肤（app/ui/skins/data-table-filter.tsx）

做什么：DataTableFilter 皮肤——包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger` / `panel` / `panelInput` / `valueSearch` / `valueList` / `valueRow` / `numberList` / `numberRow` / `addCondition` / `removeCondition` / `conditionRow` / `panelFooter`，`checkbox` 控制槽整注入 `checkboxPartClasses`（标准 44px 档），两个内嵌值区在渲染时注入自己的槽类名：日期走 `datePickerSkinProps({ classNames, className: "w-full" })`，文字走 `multiComboboxClassNames` 叠加高度预算槽（用户定 2026-12-16：候选视口定高 `h-40`——短列表留白、高度不随候选增减变化，键盘提示行 `hidden`，文字列总高含 Reset / Apply 收进外层 `max-h-96`，面板只剩已选 chip 行一条横向滚动、几何全程不动）再叠加用户槽。导出单一成品 `DataTableFilter`。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [checkbox](./checkbox.md) — 使用其 `checkboxPartClasses`
- [cn](../utils/cn.md) — 使用其 `mergeSlots`
- [data-table-filter](../components/data-table-filter.md) — 使用其 `DataTableFilter`、`DataTableFilterClassNames`、`DataTableFilterProps`
- [date-picker](./date-picker.md) — 使用其 `datePickerSkinProps`
- [multi-combobox](./multi-combobox.md) — 使用其 `multiComboboxClassNames`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

### 条目

- 唯一条目 `skins/data-table-filter.tsx`（组件条目 `data-table-filter` 的皮肤）：四种列型一次接齐，没有 `createDataTableFilter` 工厂。日期与文字两块的槽类名在渲染时合并——日期要按实例深合并 `calendar` 等嵌套槽，因此不接受模块级静态绑定。

### 面板样式细则

- 面板自答（紧凑档已取消，不再压令牌）：`cn(popoverClasses.content, "w-72 space-y-2 rounded-none p-2")`——必须走 `cn` 消解（用户定 2026-12-16）：content 里带着 `w-fit`，裸模板拼接时两 widths 并存、级联里 `w-fit` 赢，面板宽随内容漂移；`cn` 后 `w-72` 定宽。高度预算：外层 `max-h-96` + `overflow-auto`，四种列型的内容都必须装进 384px，谁加行谁先算账。不覆写 `--height-control` 等几何令牌，面板内每个组件按自己的标准 44px 档作答。
- 触发钮：本文件自答列头 icon 钮串 `dataTableHeadButtonClasses`，与列头排序钮同一串——两枚钮同尺寸、同 hover、同 `data-open` / `data-filtered` 强化（与 `skins/data-table.tsx` 各持一份，不互引）。
- 值搜索 `valueSearch` 节（`pb-2` 发丝分隔）+ 裸 `<input type="search">` 走 `panelInput`：`h-control w-full rounded-none border-hair border-border bg-background px-3 text-sm shadow-frame`（骨架不内嵌 skin Input，裸输入律），占位符走 `placeholder:text-inherit`；值列表 `valueList`：`max-h-56` 内滚，行走 `valueRow`（`min-h-control` 44px 行 + 常规 Checkbox 勾选行），文字列的值区不套 `valueSearch` / `valueList`。
- 日期列值区 `conditionRow`：`border-b-hair pb-2`，内嵌 DatePicker 由 `datePickerSkinProps` + `w-full` 承外观；快捷项（今天 / 未来 7 天 / 本月）由骨架现算传入。
- 文字列值区（用户定 2026-12-16：原子拼装）：骨架 `text` 槽 = `mergeSlots(multiComboboxClassNames, { list: "h-40", footer: "hidden" }, classNames?.text)`——面板里候选视口压到 `h-40`（外层 `max-h-96` 高度预算），提示行整条隐藏（`hidden` 经 `cn` 消解掉配方里的 `flex`），零件拼装见 components/data-table-filter.md 的 `TextValueEditor`。
- 数字条件行：`numberList` + `numberRow`（非按钮子项均分宽度）+ `panelInput`；行尾移除钮走 `removeCondition`（`buttonVariants.text` + `pure-icon`，44px 方形纯图标钮）；「添加条件」用 `addCondition`——`h-control` 透明底文字钮、`typo-secondary`、`[&_svg]:size-4`。
- 面板底部 `panelFooter`：`flex items-center justify-between border-t-hair pt-2`；Reset 走 `[data-variant=text]` 文字钮、Apply 走描边钮，两钮 `h-control` + `px-control-x` + `rounded-md`，样式由 footer 后代选择器统一给出，骨架只引 headless ButtonRoot。
- 专属令牌：无。

### 体积口径

- 面板条目现在带全四种列型：`data-table-filter` 的闭包含 DatePicker（日历）与 MultiCombobox 两棵子树（用户定 2026-12-15：不再按子能力拆件，四列型合一个面板）。