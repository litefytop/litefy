# DateTimePicker 皮肤（app/ui/skins/date-time-picker.tsx）

做什么：DateTimePicker 皮肤——字段根走 `fieldClassesByState(disabled, "keyboard")` + `cursor-pointer` + `has-[[data-open]]:border-primary`（焦点环只由字段框画一道，内部触发按钮 `outline-none`）；浮动标签走 `fieldLabelClasses`；弹层内左侧无框日历 + 右侧时 / 分双列，桌面走 33px 紧凑档，窄屏单列回 44px。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [calendar](./calendar.md) — 使用其 `calendarClasses`、`calendarInPanelClasses`、`calendarPanelWidthClasses`、`calendarPopoverWidthClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`
- [date-time-picker](../components/date-time-picker.md) — 使用其 `DateTimePicker`、`DateTimePickerClassNames`、`DateTimePickerProps`
- [field](./field.md) — 使用其 `fieldClassesByState`、`fieldLabelClasses`
- [popover](./popover.md) — 使用其 `popoverPanelLayoutClasses`

## 步骤

1. 字段壳与触发钮：`root` / `label` / `trigger` / `icon` / `text` / `suffix` / `trailing` / `trailingClose` 槽串与 DatePicker 同形（字段高正方体图标盒、`min-h-field` 触发钮、`buttonInlineClasses` 清除钮、无 hover）；清除钮有值时替代图标位。禁用档 `dateTimePickerFieldSkin(true)` 替换 `root` / `label` / `trigger` / `icon` / `trailingClose`（`fieldClassesByState(true)` + `cursor-not-allowed`、`text-disabled-fg`、`pointer-events-none`）。
2. **宽度契约**：字段根默认 `w-full min-w-0 max-w-[20rem]`；骨架传 `matchWidth={false}`；弹层 `popover` = `popoverPanelLayoutClasses` + `calendarPopoverWidthClasses` + `p-3`；主体 `body` 走双列紧凑档容器：`[--width-control:2.0625rem] flex flex-row items-start gap-x-3`（无断点覆写，全视口同一布局与尺寸；窄屏由弹层 `overflow-x-auto` 横向滚动）；日历根 `panel` = `calendarInPanelClasses` + `calendarPanelWidthClasses` + `gap-y-1`（无框 + 定宽 `7 × --width-control`）；不跟随锚字段宽度。
3. 时间区（窄条两列，列高 6 个选项格，列头对齐日历星期行，列内滚动）：`time` = `flex shrink-0 items-start gap-x-1.5 pt-[calc(var(--height-control)+var(--spacing))]`（顶距 = 日历标题行高 + 面板 `gap-y-1`，让列头落到日历星期行）；`timeColumn` = `flex min-w-0 flex-col gap-y-1`；`timeHeader` = `flex h-8 shrink-0 items-center justify-center text-xs font-label tracking-label case-label`（与日历星期行 `h-8` 同高对齐）；`timeList`（ListBox 视口）= `h-[calc(6*var(--width-control))] max-h-none w-11 shrink-0 overflow-auto overscroll-contain rounded-sm border-hair border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden outline-none focus-visible:focus-ring`（`h-[calc(6*var(--width-control))]` 钉 6 个选项格，等于日历 6 行周；`max-h-none` 覆写 ListBox 视口默认 `max-h-64`）；`timeListRoot`（`ul`）= `m-0 p-0 list-none`；`timeOption`（`li`）= `flex min-h-(--width-control) cursor-pointer items-center justify-center text-sm font-field tabular-nums select-none` + 指针悬停 / 键盘高亮 `not-data-[selected]:data-[highlighted=true]:bg-accent not-data-[selected]:data-[highlighted=true]:text-accent-fg`（`ListBox` 指针移动即写 `data-highlighted`，不另挂 `hover:`）+ 选中 `data-[selected]:bg-primary data-[selected]:text-primary-fg` + 禁用 `data-[disabled]:cursor-not-allowed data-[disabled]:bg-disabled data-[disabled]:text-disabled-fg`（选中项不吃高亮，状态成对书写）。
4. 单框原则：弹层画框，内嵌日历走无框半（`calendarInPanelClasses`）+ 定宽（`calendarPanelWidthClasses`），内边距由弹层承担。
5. 专属令牌：无。
6. 导出 `dateTimePickerClasses`（正常态整包，含 `label` / `suffix` 等槽）、`dateTimePickerFieldSkin(disabled?)`（替换 `root` / `label` / `trigger` / `icon` / `trailingClose` 串）、`dateTimePickerSkinProps({ disabled, className, classNames })`（字段壳整包 + `calendar` 子皮肤 `mergeStateSlots(calendarClasses, override)`）；`DateTimePicker` 皮肤本体经它取串。内嵌 headless DateTimePicker 的组合皮肤必须用 `dateTimePickerSkinProps` 整包注入，只注字段壳会让日历层拿不到类。
7. 无断点覆写（用户定 2026-12-18）：不写 `max-sm` 布局或令牌适配，全视口同一观感；窄屏超出由弹层 `calendarPopoverWidthClasses` 的 `overflow-x-auto` 横向滚动。
8. 禁用观感随 `dateTimePickerFieldSkin(true)`；时间列禁用态由 ListBox 选项的 `data-disabled` 串承担。