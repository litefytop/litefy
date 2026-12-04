# DatePicker 骨架（app/ui/components/date-picker.tsx）

- 职责：按钮触发器 + 单日历面板的日期选择器：`mode="single"` 点一次选一天，`mode="range"` 点两次选出起止区间。不可输入——键入解析整套已随合并删除（用户定 2026-12-01：区间不可输入则单日也不输入，DateRangePicker 整体并入本组件）。

## 行为 / 状态

- `mode`：`"single"`（默认）/ `"range"`；值统一用 `Date` 对象——单日 `Date | null`，区间 `DateRange`（`{ start: Date | null; end: Date | null }`，本组件导出的接口，不依赖 filter-query 的 ISO 字符串 `DateRangeValue`，Filter 自行 `toISODate` / `parseISODate` 转换）
- `value` / `defaultValue` / `onValueChange`：受控非受控皆可；`onValueChange` 单日提交回调 `Date`、清空回调 `null`，区间完成回调 `DateRange`、清空回调 `{ start: null, end: null }`
- 触发器：`PickerRoot` 内单个 `<button type="button">`（`aria-haspopup="dialog"` + `aria-expanded` + `aria-controls`），日历图标 + 显示文本（`text` 槽 truncate）；点击开合面板；`trailing` prop 渲染为触发按钮右侧的流内 span（Filter 单日清除钮挂这里），默认不渲染——行尾日历图标是旧输入框形态遗产，合并后触发器内已有前导图标，不得复活（2026-12-01 删 `DEFAULT_TRAILING`）
- 显示文本：单日 `toISODate(value)` 或占位（缺省 `"Select a date"`）；区间两端齐备 `start separator end`、单端单侧、空值占位（缺省 `"Select a date range"`）；`separator` 缺省 `–`
- 暂存态：`selected`（单日）/ `selectedRange`（区间）+ `hoveredDate`（区间悬停预览）+ `picking`（区间等待端）+ `view` / `visibleMonth`；受控值经 signature（ISO 串 / `start|end` 串）变化同步暂存态并回起点月
- 单日提交 `commitSingle`：写 `selected` / `visibleMonth`、回 days 视图、关闭、`onValueChange(date)`
- 区间状态机 `handleSelect`：`picking === "start"` 或已有终点 → 写起点、`picking = "end"`；日期早于起点 → 重置为新起点；否则 `commitRange`（起点 = 已选起点 ?? 本次）、回 `picking = "start"` 并关闭。已有起点无终点时再打开自动从终点续选（`openPicker`）
- 区间悬停预览：`selectedRange` 无终点且有起点时以 `hoveredDate` 合成 `previewRange` 传 `Calendar.range`；移出网格清空
- 区间内置清除钮：面板打开时渲染（`trailingClose` 槽，`clearText` 为 `aria-label`），点击 `clearValue` 清值且面板保持打开；起点晚于终点在面板底部 `invalid` 槽行内提示（`role="alert"`，`invalidText`）——只提示不阻断
- 键盘（触发按钮上）：外部 `onKeyDown` 先行 → `Backspace` 清值 → `Escape` 关闭 → `ArrowDown` 打开 → `usePanelFocus`（utils/use-panel-focus）面板打开时 ArrowDown/ArrowUp 聚焦首/尾可聚焦项；面板内 Escape 经 PickerContent 关闭
- `Calendar`（components/calendar.tsx）：受控 `visibleMonth` / `view`、`onChange=handleSelect`、`firstDayOfWeek` 默认 0、`isDateDisabled` / `weekdayLabels` / `monthLabels` 透传；区间模式另传 `range=previewRange` 与 `onHoverDateChange`
- 浮层：`PickerContent`（`matchWidth={false}`）+ `useFloatingPanel`（restoreFocus）；`data-float-*` 定位协议归 utils/floating-position
- 槽位：`classNames.root/trigger/icon/text/trailing/trailingClose/popover/panel/invalid/calendar`；`styles` 同名（无 trailingClose / calendar）；`className` 与 `classNames.root` 合并
- data 属性：根元素 `data-open` / `data-invalid` / `data-incomplete`（区间单侧缺值）/ `data-disabled`
- 禁用遵循 `ui/schemes.md`「皮肤行为契约」第 1 条：disabled 同时传触发按钮、内置清除钮与 Calendar，open、清空、选择与键盘处理均由 JS 阻断

## 不做

- 文本键入与解析（年 / 年月跳视图）——不可输入的按钮触发器，输入语义归 Input
- 相隔天数后缀（2026-12-01 撤销，派生信息不挂行尾）
- 折行响应式布局（恒为单行触发器）
