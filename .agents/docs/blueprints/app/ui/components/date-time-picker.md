# DateTimePicker 骨架（app/ui/components/date-time-picker.tsx）

做什么：按钮触发器 + 日历 + 时 / 分双列的完整日期时间选择器；`value` 为原生 `Date | null`，面板内左侧选日期、右侧选小时与分钟，任一选择立即提交并保持面板开启；同时导出 DICOM 纯数字时间格式化函数 `toDicomDateTime`。边界：不做区间、秒选择、文本键入、快捷预置与 DICOM 解析。

## 组合

- [calendar](./calendar.md) — 使用其 `Calendar`、`CalendarClassNames`、`CalendarView`
- [listbox](./listbox.md) — 使用其 `ListBox` 渲染小时 / 分钟两列
- [field](./field.md) — 使用其 `Field`
- [popover](./popover.md) — 使用其 `PopoverContent`
- [button](./button.md) — 使用其 `Button`
- [date-math](../utils/date-math.md) — 使用其 `currentDate`、`dateFromParts`、`startOfMonth`、`toISODate`

## 步骤

### 行为 / 状态

- 值：`value` / `defaultValue` / `onValueChange` 受控非受控皆可；值为 `Date | null`——本地时区墙钟，提交时构造 `new Date(y, m, d, hours, minutes, 0, 0)`（秒与毫秒归零）；清空回调 `null`。
- 导出：`DateTimePicker`、`DateTimePickerProps`、`DateTimePickerClassNames`、`DateTimePickerStyles`、`toDicomDateTime`。`toDicomDateTime(date)` 返回本地时间的 14 位纯数字 `YYYYMMDDHHMMSS`（DICOM DT 去掉小数秒与时区段）；秒取 `date.getSeconds()`，本组件提交的值秒恒为 `00`。
- 触发器：headless `Field` 内单个 `<button type="button">`（`aria-haspopup="dialog"` + `aria-expanded` + `aria-controls`），显示文本（`text` 槽 truncate）在前、日历图标（`icon` 槽）在右端；`trailing` 与内置清除钮渲染进 Field `suffix`（`suffix` 槽包 `trailing` / `trailingClose`）；有值（`clearable`）时清除钮（`clearText` 为 `aria-label`，默认 `Clear`）替代图标位——`icon` 不渲染，空值恢复日历图标。
- 字段与空态：`label` 走 Field 浮动标签，`filled = Boolean(displayText)`、`focused = open`；不提供 `placeholder`，空值只有标签；无 `label` 时触发按钮 `aria-label` 兜底（`Select date and time`）。
- 显示文本：`toISODate(value)` 与两位补零的 `HH:mm` 以空格拼接（24 小时制，`YYYY-MM-DD HH:mm`）；空值为空串。
- 暂存态：`selectedDate`（日期，`dateFromParts` 正午）+ `hours`（0–23）+ `minutes`（0–59）+ `view` / `visibleMonth`；初始与外部受控值同步，签名取 `value.getTime()`——有值取年 / 月 / 日与时分并回到该月，空值清回 `selectedDate = null`、`hours = 0`、`minutes = 0`。
- 日期选择 `handleSelect(date)`：写 `selectedDate = dateFromParts(y, m, d)`、`visibleMonth = startOfMonth(date)`，以当前 `hours` / `minutes` 合成提交；面板保持打开。
- 小时列为 `0–23`；分钟列按 `minuteStep` 生成（默认 1，取整数钳到 1–60，`0, step, … < 60`）；点选小时 / 分钟更新 draft 并以 `selectedDate ?? currentDate()` 作日期合成提交（未选日期时先选时间以今天为日期，同时把 `selectedDate` 记为今天）；面板保持打开。
- 清空 `clearValue`：有值时 draft 复位（`selectedDate = null`、`hours = 0`、`minutes = 0`）、非受控内部值置 `null`、`onValueChange(null)`；面板开合不变。
- 面板：`PopoverContent`（`open` / `onOpenChange` 受控、`anchorName`、`placement={{ matchWidth: false }}`、`autofocus={false}`、`restoreFocus`、Escape 经其关闭）内：主体容器 `body`（桌面横排两栏、窄屏单列归皮肤）——左侧 `Calendar`（受控 `visibleMonth` / `view`、`onChange=handleSelect`、`onVisibleMonthChange`、`onViewChange`、`isDateDisabled`、`firstDayOfWeek` 默认 0、透传 `weekdayLabels` / `monthLabels`；根类走 `panel` 槽、`CalendarClassNames` 走 `calendar` 槽）+ 右侧 `time` 区：小时 / 分钟各一列，每列 `timeColumn` 包表头 `timeHeader`（`aria-hidden`，文案 `hourLabel` 默认 `Hour`、`minuteLabel` 默认 `Minute`）与 `ListBox`（`aria-label` 取同文案；`items` 为数字数组、`renderItem` 两位补零、`isSelected` 对应当前时 / 分、`onSelect` 选择、`isItemDisabled` 在 `disabled` 时全真；视口槽走 `timeList`、列表根槽走 `timeListRoot`、行槽走 `timeOption`）。
- 时间区为两条窄列（小时、分钟），列高恒 6 个选项格（与日历 6 行周等高），列头与日历星期行平齐，列内自身滚动；不滚动面板本身（不做打开时把选中项滚入视野）。
- 键盘（触发按钮上）：外部 `onKeyDown` 先行 → `Backspace` 有值清空 → `Escape` 关闭 → `ArrowDown` 打开 → 打开时私有内核 `usePanelFocus` 以 `ArrowDown` / `ArrowUp` 聚焦面板首 / 尾可聚焦项；面板内 Escape 经 `PopoverContent` 关闭；`ListBox` 内 `ArrowUp` / `ArrowDown` 移动高亮、`Enter` / `Space` 选中；日历方向键归 `Calendar`。
- 槽位：`classNames.root/trigger/icon/text/label/suffix/trailing/trailingClose/popover/body/panel/calendar/time/timeColumn/timeHeader/timeList/timeListRoot/timeOption`；`styles.root/trigger/icon/text/trailing/popover/body/panel/time/timeColumn/timeHeader/timeList/timeListRoot/timeOption`（无 `suffix` / `trailingClose` / `calendar` 样式槽）；`className` 与 `classNames.root` 合并。
- data 属性：根 `data-open` / `data-invalid` / `data-disabled`；时 / 分选项行经 `ListBox` 自带 `data-selected` / `data-highlighted` / `data-disabled`。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：`disabled` 同时传触发钮、清除钮、`Calendar` 与两列 `ListBox`（`isItemDisabled` 全真），打开、清空、选择与键盘处理由 JS 阻断。

### 不做

- 日期区间 / 起止时间；秒选择列
- 文本键入与解析；DICOM 字符串解析（只提供 `toDicomDateTime` 单向格式化）
- 快捷预置（presets）；周 / 月等其它原生时间类型
- 时区偏移与小数秒输出（固定本地时间 14 位）
- 骨架内断点判断与响应式布局（窄屏单列归皮肤）