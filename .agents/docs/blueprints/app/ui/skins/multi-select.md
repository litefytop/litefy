# MultiSelect 皮肤（app/ui/skins/multi-select.tsx）

做什么：MultiSelect 皮肤——触发 button 包在 headless `Field` 内——Field 根类 `fieldClasses`（`fieldBaseClasses` + 描边 `rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`）叠 `min-h-field cursor-pointer flex-wrap gap-1 px-2`，支持内容换行；缺省宽度 `w-full min-w-0 max-w-[20rem]`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`、`SlotState`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [multi-select](../components/multi-select.md) — 使用其 `MultiSelect`、`MultiSelectProps`

## 步骤

1. 触发件：同「做什么」；禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。
2. 浮动标签形态（判据 `label !== undefined`）：`Field.label` 叠 `fieldFloatingLabelClasses`，禁用叠 `text-disabled-fg`；值文案 `triggerValue` 空档 `data-empty:opacity-0` 让位（padding 恒定，浮起零位移），已选非零时文案为 `${count} selected`；悬浮由 Field `data-float` 判定——已选非零 / 面板展开即悬挂，否则落回值线当空态文案（不接受 `placeholder`）。
3. 面板：`content` 自带完整浮层配方——`rounded-md` + `border-frame` + `accent` + `shadow-elevated` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`（见 `schemes.md`「浮层与面板」第 1 条）；列表只留滚动界（`max-h-96 overflow-y-auto outline-none`）；宽度经 `matchWidth` 锁触发器，受 `max-w-[min(20rem,calc(100vw_-_1rem))]` 封顶。
4. 分组头：`px-3 py-snug` + `text-sm leading-5` + `control-label` + `foreground`。
5. 选项行：`flex` + `px-3 py-snug` + `font-field`，键盘高亮（`data-[highlighted=true]`）吃 `listBoxOptionActiveClasses`（`accent` 底 + `accent-fg`，不写 `hover:` 半边）；选中（`data-[selected=true]`）加重字重 + 尾部 Check 图标（`text-primary-independent`）；禁用按 `data-[disabled=true]` 选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂 hover 类。
6. 键盘提示车道：面板列表下方 footer 提示行——`footer` / `hint` / `hintKey` 三槽本文件内联自答（footer 顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏；`hint` 行串 `items-center gap-x-2 text-xs text-foreground`；`hintKey` `kbd bg-muted text-muted-fg`）；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Toggle"、`esc` 配 "Close"（骨架渲染，aria-hidden 装饰行）。
7. 专属令牌：无。