# DatePicker 皮肤（app/ui/skins/date-picker.tsx）

1. 组合：字段根走字段族壳（`fieldGroupBaseClasses` + `fieldGroupFaceClasses`，与 Input 同底），内部单个触发按钮（`trigger`：flex-1 撑满 + 焦点环归壳 focus-within）+ 日历图标盒（`icon`，size-11）+ 显示文本（`text`，truncate）+ 行尾附加节点（`trailing`）与区间内置关闭钮（`trailingClose`，buttonInlineClasses 小图标钮 size-7）；面板半（此处名 `popover`——`panel` 已被内部日历占用）接 `pickerContentLayoutClasses` 叠 `calendarPopoverWidthClasses` + `p-3`；日历整包接 `calendarClasses`；区间错误行 `invalid`（text-xs text-destructive-independent）。
2. **宽度契约**：字段根默认 `w-full min-w-0 max-w-[20rem]`。骨架传 `matchPanelWidth={false}`，定位层不写内联宽度。内部日历定宽 `7 × var(--width-control)`（格子恒 44×44，视图切换宽度不变），弹层 `w-max` 贴合面板自然宽 + `max-w-[calc(100vw_-_1rem)] overflow-x-auto` 只做极窄视口兜底。绝不跟随锚字段宽度。
3. 单框原则：弹层画框，内嵌日历走无框半（`calendarInPanelClasses`）+ 定宽（`calendarPanelWidthClasses`），内边距由弹层承担。
4. 专属令牌：无。
5. 导出 `datePickerClasses`（正常态整包）、`datePickerFieldSkin(disabled?)`（按禁用态替换 root / trigger / icon / trailingClose 串，结构与正常态一致）与 `datePickerSkinProps({ disabled, className, classNames })`（**完整皮肤 props**——字段壳整包 + `calendar` 子皮肤 `mergeStateSlots(calendarClasses, override)`，消费方可整体覆写任意槽）；`DatePicker` 皮肤本体经它取串——single 与 range 共用同一组槽位串。内嵌 headless DatePicker 的组合皮肤（如 Filter）必须用 `datePickerSkinProps` 整包注入，只注字段壳会让日历层（header / nav / grid / week / day）拿不到类、渲染成零样式（用户定 2026-12-01 修复项）。
6. 本皮肤 2026-12-01 并入原 DateRangePicker 皮肤（按钮触发器形态），`dateRangePickerClasses` / `dateRangePickerFieldSkin` 随合并删除。
