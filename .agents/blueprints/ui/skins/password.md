# Password 皮肤（app/ui/skins/password.tsx）

1. 壳：共享字段框（Input 的 `fieldGroupClasses`）+ 帧描边串 `fieldFrameClasses`（`rounded-md border-frame border-border borderless:border-0`，定义见 `ui/skins/input.md` 第 8 条——Password 无 fieldset、无压线浮动标签，圆角与描边留在壳上；fieldset 缺口式重构后壳描边不再随 `fieldGroupClasses` 自带）+ `relative`——浮动提示的常驻锚点（此组合必有开关，无需条件判断）。禁用档同叠 `fieldFrameClasses`，禁用观感由 `fieldGroupDisabledClasses` 承担。
2. 内层输入：字段输入串 + `appearance-none peer`——原生 reveal 消音，提示靠 `peer-focus-visible` 显形。
3. 显隐开关：`rounded-sm` 图标钮 + `px-3` 呼吸 + 文字色继承壳（用户定 2026-11-28 插件透明融入壳面，撤销 `foreground` 自绘），可见盒 44×44（`size-11 -my-px`，出血到字段壳外缘而不撑高壳），图标居中；hover 吃 `accent` 背景档（并写它的配对前景 `accent-foreground`），禁用挂 `pointer-events-none`（原生 `disabled` 保留），禁用颜色由壳承担，指针命中禁用外壳；一字段一指针目标，可见盒即命中盒，不再依赖伪元素外扩。
4. 开关图标：`size-4` 默认图标档。
5. 浮动提示：定位壳 + 键帽两层——壳只答定位与显隐（`absolute -top-7 right-0 z-10`，整条默认隐藏，仅细指针且非窄屏（`pointer-fine:min-sm`）恢复 `flex` 显形，粗指针与窄屏完全不出现，桌面随输入框聚焦 opacity 显形），不带气泡面；键帽经 `hintKey` 槽引共享 `kbd` 类（`schemes/kbd.md` 律：界面展示键盘按键一律 `kbd`，禁手搓键帽；FilterCombobox `hintKey` 先例）。
6. 组合导出：`passwordShellClasses` / `passwordPartClasses` 供 FormItem 装配。
7. 专属令牌：无。
