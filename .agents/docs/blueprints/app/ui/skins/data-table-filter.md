# DataTableFilter 皮肤（app/ui/skins/data-table-filter.tsx）

做什么：DataTableFilter 皮肤——包装 `components/data-table-filter.tsx` 骨架，注入面板专属槽 `trigger` / `panel` / `panelInput` / `valueSearch` / `valueList` / `valueRow` / `numberList` / `numberRow` / `addCondition` / `removeCondition` / `conditionRow` / `panelFooter`，`checkbox` 控制槽整注入 `checkboxPartClasses`；两个内嵌值区在渲染时注入自己的槽类名：日期走 `datePickerSkinProps({ classNames, className: "w-full" })`，文字走 `multiComboboxClassNames` 叠加高度预算槽（候选视口定高 `h-40`、键盘提示行 `hidden`，文字列总高含 Reset / Apply 收进外层 `max-h-96`）再叠用户槽。导出单一成品 `DataTableFilter`。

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

- 唯一条目 `skins/data-table-filter.tsx`：四种列型一次接齐，没有 `createDataTableFilter` 工厂。日期与文字两块的槽类名在渲染时合并——日期按实例深合并 `calendar` 等嵌套槽，不接受模块级静态绑定。

### 面板样式细则

- 面板自答：`cn(popoverClasses.content, "w-72 space-y-2 rounded-none p-2")`——必须走 `cn` 消解（content 带 `w-fit`，裸拼接会被 `w-fit` 赢）。高度预算：外层 `max-h-96` + `overflow-auto`，四种列型内容都必须装进 384px。不覆写 `--height-control` 等几何令牌，面板内组件按标准 44px 档作答。
- 触发钮：本文件自答列头 icon 钮串 `dataTableHeadButtonClasses`（与 `skins/data-table.tsx` 各持一份，不互引），与列头排序钮同一串。
- 值搜索 `valueSearch` 节（`pb-2` 发丝分隔）+ 裸 `<input type="search">` 走 `panelInput`：`h-control w-full rounded-none border-hair border-border bg-background px-3 text-sm shadow-frame`，占位 `placeholder:text-inherit`；值列表 `valueList`：`max-h-56` 内滚，行走 `valueRow`（`min-h-control` 44px 行 + Checkbox 勾选行）；文字列的值区不套 `valueSearch` / `valueList`。
- 日期列值区 `conditionRow`：`border-b-hair pb-2`，内嵌 DatePicker 由 `datePickerSkinProps` + `w-full` 承外观；快捷项由骨架现算传入。
- 文字列值区：骨架 `text` 槽 = `mergeSlots(multiComboboxClassNames, { list: "h-40", footer: "hidden" }, classNames?.text)`——候选视口 `h-40`，提示行整条隐藏（`hidden` 经 `cn` 消解掉配方里的 `flex`）。
- 数字条件行：`numberList` + `numberRow`（非按钮子项均分宽度）+ `panelInput`；行尾移除钮 `removeCondition`（`buttonVariants.text` + `pure-icon`，44px 纯图标钮）；「添加条件」`addCondition`——`h-control` 透明底文字钮、`typo-secondary`、`[&_svg]:size-4`。
- 面板底部 `panelFooter`：`flex items-center justify-between border-t-hair pt-2`；Reset 走 `[data-variant=text]` 文字钮、Apply 走描边钮，两钮 `h-control` + `px-control-x` + `rounded-md`，样式由 footer 后代选择器统一给出，骨架只引 headless `Button`。
- 专属令牌：无。

### 体积口径

- 面板条目带全四种列型：闭包含 DatePicker 与 MultiCombobox 两棵子树。