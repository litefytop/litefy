# Password 皮肤（app/ui/skins/password.tsx）

做什么：Password 皮肤——壳（用户定 2026-12-09 字段框 Field）：headless `Field` 字段框，类串 `fieldClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，定义见 `skins/field.md`）；`relative` 由壳自带，是浮层标签与开关的定位锚点（此组合必有开关，无需条件判断）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`、`fieldInputClasses` 等
- [hint](./hint.md) — 使用其 `hintFloatClasses`、`hintKeyClasses`
- [password](../components/password.md) — 使用其 `Password`、`PasswordProps`

## 步骤

1. 壳（用户定 2026-12-09 字段框 Field）：headless `Field` 字段框，类串 `fieldClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**——不写 `bg-background`、不写 `shadow-frame`，定义见 `skins/field.md`）；`relative` 由壳自带，是浮层标签与开关的定位锚点（此组合必有开关，无需条件判断）。`label` → `Field.label` 浮层（浮起嵌进上边线豁口），输入区 → `Field.children`，开关 → `Field.suffix`；悬浮由 Field `data-float`（聚焦于输入或开关、有内容即 `up`）统一判定。禁用观感由 `fieldDisabledClasses`（透明面 + 禁用文字色）承担。
2. 内层输入：字段输入串 + `appearance-none peer`——原生 reveal 消音，提示靠 `peer-focus-visible` 显形。
3. 显隐开关：`rounded-sm` 图标钮 + `px-3` 呼吸 + 文字色继承壳（用户定 2026-11-28 插件透明融入壳面，撤销 `foreground` 自绘），可见盒为字段高度的正方体（`min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px`：44 档 44×44、33 档 33×33，用户定 2026-12-09），出血到字段壳外缘而不撑高壳，图标居中；hover 吃 `accent` 背景档（并写它的配对前景 `accent-foreground`），禁用挂 `pointer-events-none`（原生 `disabled` 保留），禁用颜色由壳承担，指针命中禁用外壳；一字段一指针目标，可见盒即命中盒，不再依赖伪元素外扩。
4. 开关图标：`size-4` 默认图标档。
5. 浮动提示：定位壳 + 键帽两层，类串取共享正本——壳走 `hintFloatClasses`（skins/hint.md 浮动车道：`absolute -top-7 right-0`，整条默认隐藏，仅细指针且非窄屏（`pointer-fine:min-sm`）恢复 `flex` 显形，粗指针与窄屏完全不出现，桌面随输入框聚焦 opacity 显形），不带气泡面；键帽走 `hintKeyClasses`（skins/hint.md 配色正本，kbd 形体引共享 `kbd` 类，schemes/kbd.md 律：界面展示键盘按键一律 `kbd`，禁手搓键帽）。
6. 组合导出：`passwordShellClasses` / `passwordPartClasses` 供 FormItem 装配。
7. 专属令牌：无。
