# DatePicker 皮肤（app/ui/skins/date-picker.tsx）

做什么：DatePicker 皮肤——字段根走 `fieldClassesByState(disabled, "keyboard")`（只认键盘 `:focus-visible` 出环，指针点开不出环，正本见 `skins/field.md` 第 2 条）+ `cursor-pointer` + `has-[[data-open]]:border-primary`——**焦点环只由字段框画一道**，内部触发按钮 `outline-none`；浮动标签 `label` 走 `"block select-none text-sm control-label"` + `fieldFloatingLabelClasses`。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [calendar](./calendar.md) — 使用其 `calendarClasses`、`calendarInPanelClasses`、`calendarPanelWidthClasses`、`calendarPopoverWidthClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`
- [date-picker](../components/date-picker.md) — 使用其 `DatePicker`、`DatePickerClassNames`、`DatePickerProps`
- [field](./field.md) — 使用其 `fieldClassesByState`、`fieldFloatingLabelClasses`
- [popover](./popover.md) — 使用其 `popoverPanelLayoutClasses`

## 步骤

1. 组合：内部单个触发按钮（`trigger`：flex-1 撑满，`text` truncate 在前、日历图标盒 `icon`（字段高度正方体）收在按钮右端）→ Field `suffix` 槽包行尾节点 `trailing` 与区间内置清除钮 `trailingClose`（`buttonInlineClasses` 小图标钮，`min-h/min-w` 取 `--height-field`，区间有值时替代日历图标位；无 hover，照 field.md 第 3 条）；面板半（名 `popover`）接 `popoverPanelLayoutClasses` 叠 `calendarPopoverWidthClasses` + `p-3`；日历整包接 `calendarClasses`；区间错误行 `invalid`（`text-xs text-destructive-independent`）。禁用档 `rootDisabledClasses` 走 `fieldClassesByState(true)` + `cursor-not-allowed`。
2. **宽度契约**：字段根默认 `w-full min-w-0 max-w-[20rem]`。骨架传 `matchWidth={false}`；内部日历定宽 `7 × var(--width-control)`，弹层 `w-max` + `max-w-[calc(100vw_-_1rem)] overflow-x-auto`；绝不跟随锚字段宽度。无 `presets` 时格子恒 44×44；传入 `presets` 走紧凑档——双列容器局部覆写 `[--width-control:2.0625rem]`（33px）；窄屏（`max-sm`，视口 < 40rem）改单列纵向并把档位回 44。
3. 单框原则：弹层画框，内嵌日历走无框半（`calendarInPanelClasses`）+ 定宽（`calendarPanelWidthClasses`），内边距由弹层承担。
4. 快捷区间（`presets` / `presetList` / `preset` 槽）：容器 `presets`——`[--width-control:2.0625rem] max-sm:[--width-control:var(--height-control)] flex flex-row flex-wrap items-start gap-x-3 max-sm:flex-col max-sm:gap-y-3`；列表 `presetList`——桌面 `flex w-28 min-w-28 shrink-0 flex-col items-stretch`，窄屏 `max-sm:w-full max-sm:min-w-0 max-sm:flex-row max-sm:gap-x-1.5 max-sm:overflow-x-auto`；行 `preset`——桌面 `flex min-h-(--width-control) w-full cursor-pointer items-center gap-x-2 rounded px-2 text-left text-sm text-foreground hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:text-disabled-fg [&_svg]:size-4`，窄屏 `max-sm:w-auto max-sm:shrink-0 max-sm:justify-center max-sm:whitespace-nowrap max-sm:rounded-sm max-sm:border-control max-sm:border-border max-sm:px-3`；选中态 `data-[selected=true]:font-strong` + 行尾 `Check` 勾（骨架条件渲染）。日历与快捷项同屏。
5. 专属令牌：无。
6. 导出 `datePickerClasses`（正常态整包，含 `label` / `suffix` 槽）、`datePickerFieldSkin(disabled?)`（替换 root / trigger / icon / trailingClose 串）与 `datePickerSkinProps({ disabled, className, classNames })`（字段壳整包 + `calendar` 子皮肤 `mergeStateSlots(calendarClasses, override)`）；`DatePicker` 皮肤本体经它取串；single 与 range 共用同组槽位串。内嵌 headless DatePicker 的组合皮肤必须用 `datePickerSkinProps` 整包注入，只注字段壳会让日历层拿不到类。
7. 断点只用 `max-sm`（40rem），不引 container query。
8. 原 DateRangePicker 皮肤已并入本文件，`dateRangePickerClasses` / `dateRangePickerFieldSkin` 已删除。