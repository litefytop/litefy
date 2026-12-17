# DatePicker 骨架（app/ui/components/date-picker.tsx）

做什么：按钮触发器 + 单日历面板的日期选择器：`mode="single"` 点一次选一天，`mode="range"` 点两次选起止区间；不可输入；面板顶部可选渲染快捷区间行（`presets`）。

## 组合

- [calendar](./calendar.md) — 使用其 `CalendarClassNames`、`CalendarRange`、`CalendarView`、`Calendar`
- [date-math](../utils/date-math.md) — 使用其 `currentDate`、`isSameDate`、`startOfMonth`、`toISODate`
- [field](./field.md) — 使用其 `Field`
- [popover](./popover.md) — 使用其 `PopoverContent`（面板外壳、开合、焦点归还与定位）

## 步骤

### 行为 / 状态

- `mode`：`"single"`（默认）/ `"range"`；值用 `Date`——单日 `Date | null`，区间 `DateRange`（`{ start: Date | null; end: Date | null }`，本组件导出；消费方自行转换 ISO 串）。
- `value` / `defaultValue` / `onValueChange` 受控非受控皆可；单日提交回调 `Date`、清空回调 `null`；区间完成回调 `DateRange`、清空回调 `{ start: null, end: null }`。
- 触发器：headless `Field` 内单个 `<button type="button">`（`aria-haspopup="dialog"` + `aria-expanded` + `aria-controls`），显示文本（`text` 槽 truncate）在前、日历图标（`icon` 槽）在右端（不占前缀位，浮动标签才能落值线）；`trailing` 与内置清除钮渲染进 Field `suffix`（`suffix` 槽包 `trailing` / `trailingClose`），默认不渲染；区间有值（`clearable`）时清除钮替代日历图标位——`icon` 不渲染，`trailingClose` 在 `suffix` 占同一右端方盒，空值恢复日历图标。
- 字段与空态：`label` 走 Field 浮动标签，`filled = Boolean(displayText)`、`focused = open`；不提供 `placeholder`，空值只有标签；无 `label` 时触发按钮 `aria-label` 兜底（"Select a date" / "Select a date range"）。
- 显示文本：单日 `toISODate(value)`；区间两端齐备 `start separator end`、单端单侧；空值为空串；`separator` 缺省 `–`。
- 暂存态：`selected`（单日）/ `selectedRange`（区间）+ `hoveredDate`（区间预览）+ `picking`（区间等待端）+ `view` / `visibleMonth`；受控值经 signature（ISO 串 / `start|end`）变化同步并回起点月。
- 单日提交 `commitSingle`：写 `selected` / `visibleMonth`、回 days 视图、关闭、`onValueChange(date)`。
- 区间状态机 `handleSelect`：`picking === "start"` 或已有终点 → 写起点、`picking = "end"`；日期早于起点 → 重置为新起点；否则 `commitRange`（起点 = 已选起点 ?? 本次）、`picking = "start"`、关闭。有起点无终点时再打开自动从终点续选（`openPicker`）。
- 区间悬停预览：有起点无终点时以 `hoveredDate` 合成 `previewRange` 传 `Calendar.range`；移出网格清空。
- 区间内置清除钮：区间模式有值（任一端）时渲染（`trailingClose` 槽，`clearText` 为 `aria-label`），替代右端日历图标；点击 `clearValue` 清值，面板开合不变；起点晚于终点在面板底部 `invalid` 槽（`role="alert"`，`invalidText`）只提示不阻断。
- 快捷区间 `presets`：
  - `DatePickerPreset = { label: string; value: Date | DateRange }`（本组件导出）；`mode` 与值形态不匹配的项忽略（single 只认 `Date`，range 只认 `DateRange`）。
  - 非空 `presets` 时面板为单层双列：左 list 竖排快捷项 + 右日历同屏；点快捷项提交（single 走 `commitSingle`，range 走 `commitRange` + `picking = "start"` + 关面板）；无「自定义」行、无阶段状态机。
  - 紧凑档：双列容器局部覆写 `[--width-control:2.0625rem]`（33px）——日历格子与 list 行高同缩到 33；未传 `presets` 时日历维持 44×44。
  - 窄屏单列（`max-sm`）由皮肤接管：容器 `flex-col`、list 折到日历上方横排 chip 条、`--width-control` 回 `var(--height-control)`（44）；骨架不感知断点。
  - 快捷项语义换算归消费方；选中态：当前值与快捷项逐端 `isSameDate` 相等时行发 `data-selected` + `aria-pressed`，行尾渲染 `Check`；`invalid` 行在快捷容器之下横贯面板。
  - `disabled` 阻断点击；list DOM 在日历前，`usePanelFocus` 打开时首焦点落第一颗快捷钮；未传 `presets` 时行为同无 presets。
- 键盘（触发按钮上）：外部 `onKeyDown` 先行 → `Backspace` 清值 → `Escape` 关闭 → `ArrowDown` 打开 → 私有内核 `usePanelFocus` 面板打开时 ArrowDown / ArrowUp 聚焦首 / 尾可聚焦项；面板内 Escape 经 `PopoverContent` 关闭。
- `Calendar`：受控 `visibleMonth` / `view`、`onChange=handleSelect`、`firstDayOfWeek` 默认 0、`isDateDisabled` / `weekdayLabels` / `monthLabels` 透传；区间另传 `range=previewRange` 与 `onHoverDateChange`。
- 浮层 `PopoverContent`（`open` / `onOpenChange` 受控、`placement={{ matchWidth: false }}`、`autofocus={false}`、`restoreFocus`）承担开合、外部点击、焦点归还与 `data-float-*` 定位；不自持 `useFloatingPanel`；面板不抢首焦点。
- 槽位：`classNames.root/trigger/icon/text/label/suffix/trailing/trailingClose/presets/presetList/preset/popover/panel/invalid/calendar`；`styles` 同名（无 `suffix` / `trailingClose` / `calendar`）；`className` 与 `classNames.root` 合并。`presets` 快捷容器、`presetList` 快捷项列表、`preset` 行（窄屏描边 chip）。
- data 属性：根 `data-open` / `data-invalid` / `data-incomplete` / `data-disabled`；快捷行 `data-selected`。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：disabled 同时传触发钮、清除钮、快捷行与 Calendar，open、清空、选择与键盘处理由 JS 阻断。

### 不做

- 文本键入与解析（输入语义归 Input）
- 快捷项语义换算（只收 `Date` / `DateRange`）
- 两级面板（快捷项与日历恒同屏）
- 相隔天数后缀
- 骨架内断点判断与响应式布局（窄屏单列归皮肤）