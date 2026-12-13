# MultiSelect 皮肤（app/ui/skins/multi-select.tsx）

做什么：MultiSelect 皮肤——触发件（用户定 2026-12-09 字段框 Field）：触发 button 包在 headless `Field` 内——Field 根类 `fieldClasses`（`fieldBaseClasses` + 描边 `rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，无浅灰填充块 + 阴影错误观感）叠 `min-h-field cursor-pointer flex-wrap gap-1 px-2`，支持内容换行；缺省宽度 `w-full min-w-0 max-w-[20rem]`（封顶 320px）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`、`SlotState`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`
- [hint](./hint.md) — 使用其 `hintFooterClasses`、`hintKeyClasses`、`hintRowClasses`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [multi-select](../components/multi-select.md) — 使用其 `MultiSelect`、`MultiSelectProps`

## 步骤

1. 触发件（用户定 2026-12-09 字段框 Field）：触发 button 包在 headless `Field` 内——Field 根类 `fieldClasses`（`fieldBaseClasses` + 描边 `rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，无浅灰填充块 + 阴影错误观感）叠 `min-h-field cursor-pointer flex-wrap gap-1 px-2`，支持内容换行；缺省宽度 `w-full min-w-0 max-w-[20rem]`（封顶 320px）。禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。
2. 浮动标签形态（判据 `label !== undefined`）：`Field.label` 叠 `fieldFloatingLabelClasses`（skins/field.md 共享串——MUI outlined 式 notch：浮起后垂直居中嵌进上边线，bg-background 遮出豁口），禁用叠 `text-disabled-foreground`；值文案 `triggerValue` 空档 `data-empty:opacity-0` 让位（trigger padding 恒定，浮起零位移，用户定 2026-12-09 聚焦不抖），已选非零时文案为 `${count} selected`；悬浮由 Field `data-float` 统一判定——已选非零 / 面板展开即悬挂，否则落回值线当空态文案（不接受 `placeholder`）。
3. 面板：`content` 自带完整浮层配方——`rounded-md` + `border-frame` + `accent` + `shadow-elevated` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条）；列表只留滚动界（`max-h-96 overflow-y-auto outline-none`）——不设自身内边距与圆角，行 hover 由面板内边距兜住不被角裁剪；宽度经 `matchWidth` 锁触发器（y 轴锚定同宽车道），受 `max-w-[min(20rem,calc(100vw_-_1rem))]` 封顶。
4. 分组头：`px-3 py-snug` 与行同高 + `text-sm leading-5` 与行同节奏 + `control-label`（比交互正文大） + `foreground`。
5. 选项行：`flex` + `px-3 py-snug` + `font-field`，键盘高亮（`data-[highlighted=true]`）吃 `listBoxOptionActiveClasses`（`accent` 底 + 配对前景 `accent-foreground`；指针移动即写同一高亮索引，不写 `hover:` 半边）；选中（`data-[selected=true]`）加重字重、尾部 Check 图标（`text-primary`）；禁用按 `data-[disabled=true]` 选择独立禁用类串，禁用色与 `cursor-not-allowed`，不挂 hover 类；动作由骨架 JS 守卫阻断。
6. 键盘提示车道（用户定 2026-12-11）：面板列表下方 footer 提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Toggle"、`esc` 配 "Close"（骨架渲染，缺省英文文案，Command footer 同款惯例，aria-hidden 装饰行）。
7. 专属令牌：无。
