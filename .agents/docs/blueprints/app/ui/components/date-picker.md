# DatePicker 骨架（app/ui/components/date-picker.tsx）

做什么：按钮触发器 + 单日历面板的日期选择器：`mode="single"` 点一次选一天，`mode="range"` 点两次选出起止区间。不可输入——键入解析整套已随合并删除（用户定 2026-12-01：区间不可输入则单日也不输入，DateRangePicker 整体并入本组件）。面板顶部可选渲染快捷区间行（`presets`，用户定 2026-12-07）。

## 组合

- [calendar](./calendar.md) — 使用其 `CalendarClassNames`、`CalendarRange`、`CalendarView`、`Calendar`
- [date-math](../utils/date-math.md) — 使用其 `currentDate`、`isSameDate`、`startOfMonth`、`toISODate`
- [field](./field.md) — 使用其 `Field`
- [popover](./popover.md) — 使用其 `PopoverContent`（面板外壳、开合、焦点归还与定位）

## 步骤

### 行为 / 状态

- `mode`：`"single"`（默认）/ `"range"`；值统一用 `Date` 对象——单日 `Date | null`，区间 `DateRange`（`{ start: Date | null; end: Date | null }`，本组件导出的接口，不依赖 filter-query 的 ISO 字符串 `DateRangeValue`，消费方自行 `toISODate` / `parseISODate` 转换）
- `value` / `defaultValue` / `onValueChange`：受控非受控皆可；`onValueChange` 单日提交回调 `Date`、清空回调 `null`，区间完成回调 `DateRange`、清空回调 `{ start: null, end: null }`
- 触发器：headless `Field` 内单个 `<button type="button">`（`aria-haspopup="dialog"` + `aria-expanded` + `aria-controls`），显示文本（`text` 槽 truncate，占满左侧）在前、日历图标（`icon` 槽）收在按钮右端——图标不占前缀位，浮动标签才能落值线（用户定 2026-12-12）；点击开合面板；`trailing` prop 与内置清除钮一起渲染进 Field `suffix`（`suffix` 槽包一层，含 `trailing` / `trailingClose`），默认不渲染；区间有值（`clearable`）时清除钮替代日历图标位——`icon` 槽不渲染，`trailingClose` 在 `suffix` 槽占同一右端方盒，空值时恢复日历图标（用户定 2026-12-17）
- 字段与空态：`label` 走 Field 浮动标签，`filled = Boolean(displayText)`、`focused = open`；**不提供 placeholder**（用户定 2026-12-12：field 与 placeholder 冲突），空值只有标签；无 `label` 时触发按钮以 `aria-label` 兜底（"Select a date" / "Select a date range"），可见文本为空
- 显示文本：单日 `toISODate(value)`；区间两端齐备 `start separator end`、单端单侧；空值为空串（不是占位文案）；`separator` 缺省 `–`
- 暂存态：`selected`（单日）/ `selectedRange`（区间）+ `hoveredDate`（区间悬停预览）+ `picking`（区间等待端）+ `view` / `visibleMonth`；受控值经 signature（ISO 串 / `start|end` 串）变化同步暂存态并回起点月
- 单日提交 `commitSingle`：写 `selected` / `visibleMonth`、回 days 视图、关闭、`onValueChange(date)`
- 区间状态机 `handleSelect`：`picking === "start"` 或已有终点 → 写起点、`picking = "end"`；日期早于起点 → 重置为新起点；否则 `commitRange`（起点 = 已选起点 ?? 本次）、回 `picking = "start"` 并关闭。已有起点无终点时再打开自动从终点续选（`openPicker`）
- 区间悬停预览：`selectedRange` 无终点且有起点时以 `hoveredDate` 合成 `previewRange` 传 `Calendar.range`；移出网格清空
- 区间内置清除钮：区间模式有值（起点或终点任一存在）时渲染（`trailingClose` 槽，`clearText` 为 `aria-label`），替代右端日历图标而不是并排多一个按钮（用户定 2026-12-17）；点击 `clearValue` 清值，面板开合状态不变；起点晚于终点在面板底部 `invalid` 槽行内提示（`role="alert"`，`invalidText`）——只提示不阻断
- 快捷区间（`presets`，用户定 2026-12-07；形态三次定稿——**日历旁挂 list + 紧凑档**，弃用菜单优先两段态）：
  - `DatePickerPreset = { label: string; value: Date | DateRange }`（本组件导出）；`mode` 与值形态不匹配的项点击时忽略（single 只认 `Date`，range 只认 `DateRange`）
  - 传入非空 `presets` 时面板渲染为**单层双列**：左 list 竖排快捷项行 + 右日历，同显一屏（AntD 式，用户定：菜单优先两段态选错要两跳，弃）；点快捷项提交：single 走 `commitSingle`，range 走 `commitRange` + `picking` 回 `"start"` + 关面板（`commitRange` 不关面板，快捷项自行关闭）；自定义选择就是直接点日历，无「自定义」行、无阶段状态机（用户定 2026-12-12：快捷项少时两级只多一次点击，还把点两下选区间的主路径藏进第二层）
  - **紧凑档**：双列容器局部覆写 `[--width-control:2.0625rem]`（33px）——日历格子与 list 行高同缩到 33（44×44 是移动端触控标准，桌面指针输入 33 够用，用户定 2026-12-07）；未传 `presets` 时日历维持 44×44
  - **窄屏单列**（`max-sm`，用户定 2026-12-12）：布局与档位都由皮肤层接管——容器转 `flex-col`、list 折到日历上方占满整行并改横排 chip 条、`--width-control` 回方案正本 `var(--height-control)`（44 触控档）；骨架不感知断点，仍按同一套槽位渲染
  - 快捷项语义换算（今天 / 本月等 → 起止日期）由消费方算好传入，本组件只认 `Date` / `DateRange`
  - 选中态：当前值与快捷项逐端 `isSameDate` 相等（区间两端齐备且相等）时该行发 `data-selected` + `aria-pressed`，行尾渲染 `Check` 勾；`invalid` 错误行渲染在快捷容器之下、横贯面板
  - `disabled` 阻断点击；键盘：list DOM 在日历之前，`usePanelFocus` 面板打开时首焦点落第一颗快捷钮
  - 未传 `presets`：行为与旧版完全一致，直接出日历
- 键盘（触发按钮上）：外部 `onKeyDown` 先行 → `Backspace` 清值 → `Escape` 关闭 → `ArrowDown` 打开 → 本文件私有内核 `usePanelFocus`（用户定 2026-12-16 从 utils 并入，单消费方不建独立 hook）面板打开时 ArrowDown/ArrowUp 聚焦首/尾可聚焦项；面板内 Escape 经 `PopoverContent` 关闭
- `Calendar`（components/calendar.tsx）：受控 `visibleMonth` / `view`、`onChange=handleSelect`、`firstDayOfWeek` 默认 0、`isDateDisabled` / `weekdayLabels` / `monthLabels` 透传；区间模式另传 `range=previewRange` 与 `onHoverDateChange`
- 浮层：`PopoverContent`（`open` / `onOpenChange` 受控、`placement={{ matchWidth: false }}`、`autofocus={false}`、`restoreFocus`）——开合、外部点击、焦点归还与 `data-float-*` 定位协议都由它承担，组件不再自持 `useFloatingPanel`；日期面板不是输入框下拉，不抢首焦点，键盘从触发按钮经 `usePanelFocus` 进入面板
- 槽位：`classNames.root/trigger/icon/text/label/suffix/trailing/trailingClose/presets/presetList/preset/popover/panel/invalid/calendar`；`styles` 同名（无 suffix / trailingClose / calendar）；`className` 与 `classNames.root` 合并。`presets` 是快捷容器（桌面双列、窄屏单列），`presetList` 是快捷项列表（桌面左列竖排、窄屏横排 chip 条），`preset` 是行（窄屏描边 chip）
- data 属性：根元素 `data-open` / `data-invalid` / `data-incomplete`（区间单侧缺值）/ `data-disabled`；快捷行 `data-selected`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：disabled 同时传触发按钮、内置清除钮、快捷行与 Calendar，open、清空、选择与键盘处理均由 JS 阻断

### 不做

- 文本键入与解析（年 / 年月跳视图）——不可输入的按钮触发器，输入语义归 Input
- 快捷项语义（「今天」「本月」等相对日期换算）——本组件只收 `Date` / `DateRange`，换算归消费方（date-math 现算）
- 两级面板（先列快捷项、点「自定义」再进日历）——用户定 2026-12-12，快捷项与日历恒同显一屏
- 相隔天数后缀（2026-12-01 撤销，派生信息不挂行尾）
- 骨架内断点判断与响应式布局（只做单行触发器；窄屏单列完全归皮肤层）
