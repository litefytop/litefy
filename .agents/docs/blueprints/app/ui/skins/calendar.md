# Calendar 皮肤（app/ui/skins/calendar.tsx）

做什么：Calendar 皮肤——`rounded-lg` 圆角、`border` 描边、`background` 背景色 + `shadow-surface` 阴影、`foreground` 文字色，`p-3` 内边距、纵向紧贴节奏；宽度占满宿主容器并按网格自然宽封顶（`w-full`，上限 `7 × --width-control + 6 × --spacing`），窄容器随之收缩、不设横向最小宽；宿主已画框（DatePicker 面板）走无框变体。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [calendar](../components/calendar.md) — 使用其 `Calendar`、`CalendarProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`

## 步骤

1. 框体：`rounded-lg` + `border` + `background` + `shadow-surface` + `foreground`，`p-3`，纵向紧贴节奏（禁纵向间距）；宽上限 `7 × --width-control + 6 × --spacing`；无框变体只留纵向排布与节奏，不套第二层框。
2. 头部：两端对齐；前后翻页钮复用按钮框与 text 角色底（透明背景），44 方格（`size-control`，`pure-icon` utility 作答），chevron 16（`size-4`）。
3. 标题钮：按钮文字底，`h-control` + `px-2` 由按钮帧自带，叠 `text-sm` 最重字重；悬停吃 `accent` 背景档并写 `accent-fg`，激活（`data-[active=true]`）换 `primary` 对。
4. 网格：一套网格类服务日 / 月 / 年三视图，零间隙（无 gap、无格间净距），格子经网格默认 stretch 占满 1fr 轨道（不写 `w-full`）；轨道宽即 `--width-control`，命中区恰为 44×44；周历 `grid-cols-7` 均分，月 / 年层（`data-[cols=3]`）换 3 列。
5. 星期表头：`h-8` 居中，`text-xs` + `font-label tracking-label case-label`，`foreground`。
6. 日期格：44×44 命中区（`min-h-control` + 网格 stretch 占满轨道）；零间隙相邻相接；共用布局 `flex min-h-control 居中 rounded-none text-sm font-field tabular-nums select-none` + `focus-visible:focus-ring-inset`。状态由槽位函数互斥选择：`disabled` 优先返回独立禁用类串（`rounded-none`、`bg-disabled`、`text-disabled-fg`、`cursor-not-allowed`）；`active` 覆盖为 `bg-primary text-primary-fg`，单值选中与区间 start / end / between 外观完全一致；`outsideMonth` 用 `bg-muted text-muted-fg`，激活时由主色覆盖；其余正常格背景透明、文字继承 `foreground`，悬停 `accent` 背景 + `accent-fg`，激活格不挂 hover。所有日期格无圆角，圆角只由日历外容器承担。键盘导航是骨架的 roving tabindex；焦点环内画（见 `schemes.md`「共享角色类」第 5 条），聚焦足迹不超 44×44。
7. **恒定高度契约**：三视图总高度恒等——日视图恒渲染 6 行周（骨架职责）；月 / 年网格带 `data-view`，经 `gridClasses` 的任意变体 `flex flex-col h-[calc(6*var(--width-control)+2rem)]` 钉在日面板网格体高度（星期行 2rem + 6 × 44px）、行 `flex-1` 均分拉伸、格子随 stretch 填满。
8. 另导出 `calendarPopoverWidthClasses` / `calendarPanelWidthClasses` 供 `DatePicker`（single / range）的 top-layer 面板使用：面板定宽 `7 × --width-control`，弹层 `w-max` + `max-w-[calc(100vw_-_1rem)] overflow-x-auto`；不设 20rem 帽。
9. 专属令牌：无。