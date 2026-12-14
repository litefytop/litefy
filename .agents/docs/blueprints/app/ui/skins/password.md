# Password 皮肤（app/ui/skins/password.tsx）

做什么：Password 皮肤——壳（用户定 2026-12-09 字段框 Field）：headless `Field` 字段框，类串 `fieldClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，定义见 `skins/field.md`）；`relative` 由壳自带，是浮层标签与开关的定位锚点（此组合必有开关，无需条件判断）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`、`fieldInputClasses` 等
- [password](../components/password.md) — 使用其 `Password`、`PasswordProps`

## 步骤

1. 壳（用户定 2026-12-09 字段框 Field）：headless `Field` 字段框，类串 `fieldClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，定义见 `skins/field.md`）；`relative` 由壳自带，是浮层标签与开关的定位锚点（此组合必有开关，无需条件判断）。`label` → `Field.label` 浮层（浮起嵌进上边线豁口），输入区 → `Field.children`，开关 → `Field.suffix`；悬浮由 Field `data-float`（聚焦于输入或开关、有内容即 `up`）统一判定。禁用观感由 `fieldDisabledClasses`（透明面 + 禁用文字色）承担。
2. 内层输入：字段输入串 + `appearance-none`——原生 reveal 消音；显形由骨架的 tooltip 接线（浮泡展开/收起）决定，不再挂 `peer`。
3. 显隐开关：`rounded-sm` 图标钮 + `px-3` 呼吸 + 文字色继承壳（用户定 2026-11-28 插件透明融入壳面，撤销 `foreground` 自绘），可见盒为字段高度的正方体（`min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px`：44 档 44×44、33 档 33×33，用户定 2026-12-09），出血到字段壳外缘而不撑高壳，图标居中；hover 吃 `accent` 背景档（并写它的配对前景 `accent-foreground`），禁用挂 `pointer-events-none`（原生 `disabled` 保留），禁用颜色由壳承担，指针命中禁用外壳；一字段一指针目标，可见盒即命中盒，不再依赖伪元素外扩。
4. 开关图标：`size-4` 默认图标档。
5. 浮动提示：Tooltip 浮泡承接（用户定 2026-12-14；提示串归消费方，同日变量文件消除）——`hint` 槽取本皮肤内联的 tooltip 浮泡串（行布局 `items-center gap-x-2 text-xs text-foreground`、popover UA 盒清零、`hidden pointer-fine:min-sm:[&:popover-open]:flex` 显形条件；定位由骨架的零尺寸锚点 + `data-float-side="top"` / `align="end"` / `gap=8` 交给 floating-position，右缘对齐壳右缘、底边距壳顶 8px，与原 `absolute -top-7 right-0` 一致）；`hintKey` 槽取本皮肤内联的键帽配色 `kbd bg-muted text-muted-foreground`（kbd 形体引共享 `kbd` 类，schemes/kbd.md 律：界面展示键盘按键一律 `kbd`，禁手搓键帽）。
6. 组合导出：`passwordShellClasses` / `passwordPartClasses` 供 FormItem 装配。
7. 专属令牌：无。
