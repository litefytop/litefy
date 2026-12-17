# DatePicker 皮肤（app/ui/skins/date-picker.tsx）

做什么：DatePicker 皮肤——字段根走 `fieldClassesByState(disabled, "keyboard")`（触发件车道：只认键盘 `:focus-visible` 出环，指针点开不出环，正本见 `.agents/docs/blueprints/app/ui/skins/field.md` 第 2 条）+ `cursor-pointer` + `has-[[data-open]]:border-primary`（面板打开时描边转主色，与 Select 同律）——**焦点环只由字段框画一道**（用户定 2026-12-12：禁止双层环），内部触发按钮 `outline-none`；浮动标签 `label` 走 `"block select-none text-sm control-label"` + `fieldFloatingLabelClasses`（禁用继承壳的 `text-disabled-fg`）。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [calendar](./calendar.md) — 使用其 `calendarClasses`、`calendarInPanelClasses`、`calendarPanelWidthClasses`、`calendarPopoverWidthClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`
- [date-picker](../components/date-picker.md) — 使用其 `DatePicker`、`DatePickerClassNames`、`DatePickerProps`
- [field](./field.md) — 使用其 `fieldClassesByState`、`fieldFloatingLabelClasses`
- [popover](./popover.md) — 使用其 `popoverPanelLayoutClasses`

## 步骤

1. 组合：字段根走 `fieldClassesByState(disabled, "keyboard")`（触发件车道：只认键盘 `:focus-visible` 出环，指针点开不出环，正本见 `.agents/docs/blueprints/app/ui/skins/field.md` 第 2 条）+ `cursor-pointer` + `has-[[data-open]]:border-primary`（面板打开时描边转主色，与 Select 同律）——**焦点环只由字段框画一道**（用户定 2026-12-12：禁止双层环），内部触发按钮 `outline-none`；浮动标签 `label` 走 `"block select-none text-sm control-label"` + `fieldFloatingLabelClasses`（禁用继承壳的 `text-disabled-fg`）。内部单个触发按钮（`trigger`：flex-1 撑满，显示文本 `text` truncate 在前、日历图标盒 `icon`（字段高度正方体）收在按钮右端——图标不做前缀，标签才能落值线）+ Field `suffix` 槽包行尾附加节点（`trailing`）与区间内置清除钮（`trailingClose`，buttonInlineClasses 小图标钮，`min-h/min-w` 取 `--height-field` 与 `icon` 槽同盒，区间有值时替代日历图标位）；面板半（此处名 `popover`——`panel` 已被内部日历占用）接 `popoverPanelLayoutClasses` 叠 `calendarPopoverWidthClasses` + `p-3`；日历整包接 `calendarClasses`；区间错误行 `invalid`（text-xs text-destructive-independent）。禁用档 `rootDisabledClasses` 走 `fieldClassesByState(true)` + `cursor-not-allowed`。
2. **宽度契约**：字段根默认 `w-full min-w-0 max-w-[20rem]`。骨架传 `matchWidth={false}`，定位层不写内联宽度。内部日历定宽 `7 × var(--width-control)`（视图切换宽度不变），弹层 `w-max` 贴合面板自然宽 + `max-w-[calc(100vw_-_1rem)] overflow-x-auto` 只做极窄视口兜底。绝不跟随锚字段宽度。无 `presets` 时格子恒 44×44（`--width-control` 取方案正本 `var(--height-control)`）；传入 `presets` 走紧凑档——双列容器局部覆写 `[--width-control:2.0625rem]`（33px，用户定 2026-12-07：list 行高与日历格子同缩，日历 7×33px + list 列约 7rem ≈ 24rem 总宽）；**窄屏（`max-sm`，视口 < 40rem）不再压缩，改单列纵向并把档位回 44**（用户定 2026-12-12）：双列需 24 + 112 + 12 + 231 ≈ 379px，375 视口只剩 359px，`flex-wrap` 折出「左上 112px 窄栏 + 下方日历」的畸形块，横向越界不是缩格子能治的；单列后弹层 308 + 24 = 332px，回 44 触控档仍放得下，320px 视口才落到横向滚动兜底。
3. 单框原则：弹层画框，内嵌日历走无框半（`calendarInPanelClasses`）+ 定宽（`calendarPanelWidthClasses`），内边距由弹层承担。
4. 快捷区间（`presets` / `presetList` / `preset` 槽，用户定 2026-12-07 三次定稿——**日历旁挂 list + 紧凑档**，弃菜单优先两段态；2026-12-12 补窄屏单列，仍不做两级）：容器 `presets`——`[--width-control:2.0625rem] max-sm:[--width-control:var(--height-control)] flex flex-row flex-wrap items-start gap-x-3 max-sm:flex-col max-sm:gap-y-3`（紧凑覆写 + 窄屏单列与 44 档回正）；列表 `presetList`——桌面左列 `flex w-28 min-w-28 shrink-0 flex-col items-stretch`，窄屏 `max-sm:w-full max-sm:min-w-0 max-sm:flex-row max-sm:gap-x-1.5 max-sm:overflow-x-auto`（横排 chip 条占满整行，超宽横向滚，日历宽度不受挤压）；行 `preset`——桌面 `flex min-h-(--width-control) w-full cursor-pointer items-center gap-x-2 rounded px-2 text-left text-sm text-foreground hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:text-disabled-fg [&_svg]:size-4`（行高随档位走，桌面 33），窄屏 `max-sm:w-auto max-sm:shrink-0 max-sm:justify-center max-sm:whitespace-nowrap max-sm:rounded-sm max-sm:border-control max-sm:border-border max-sm:px-3`（横排描边 chip，触控 44 高由 `min-h-(--width-control)` 承；移动端无 hover，命中边界只能靠描边显形）。选中态两档一致：`data-[selected=true]:font-strong` + 行尾 `Check` 勾（骨架条件渲染），不因断点改外观。日历整体与快捷项同显一屏，无「自定义」行、无阶段状态机。
5. 专属令牌：无。
6. 导出 `datePickerClasses`（正常态整包，含 `label` / `suffix` 槽）、`datePickerFieldSkin(disabled?)`（按禁用态替换 root / trigger / icon / trailingClose 串，结构与正常态一致）与 `datePickerSkinProps({ disabled, className, classNames })`（**完整皮肤 props**——字段壳整包 + `calendar` 子皮肤 `mergeStateSlots(calendarClasses, override)`，消费方可整体覆写任意槽）；`DatePicker` 皮肤本体经它取串——single 与 range 共用同一组槽位串，`presets` / `preset` 槽随 classNames 自然透传。内嵌 headless DatePicker 的组合皮肤（如重建的数据表格 date 槽）必须用 `datePickerSkinProps` 整包注入，只注字段壳会让日历层（header / nav / grid / week / day）拿不到类、渲染成零样式（用户定 2026-12-01 修复项）。
7. 断点只用 `max-sm`（40rem，与 command / data-table / hint 皮肤同一条窄屏线），不引 container query——弹层在 top layer，可用宽度跟视口走、不跟锚字段或宿主容器走。
8. 本皮肤 2026-12-01 并入原 DateRangePicker 皮肤（按钮触发器形态），`dateRangePickerClasses` / `dateRangePickerFieldSkin` 随合并删除。
