# Select 皮肤（app/ui/skins/select.tsx）

做什么：Select 皮肤——触发 button 包在 headless `Field` 内，外框类在本文件就地组装（`fieldClassesByState(disabled, "keyboard")` 打底：`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`；键盘聚焦才出 `focus-ring`；可用态补 `cursor-pointer` 与 `has-[[data-open]]:border-primary` 展开态）；`h-control` 命中、`w-full min-w-0` 缺省宽度、触发钮自身 `outline-none`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldClassesByState`、`compactHeightClasses`、`fieldSuffixOverlayClasses`、`fieldSuffixOverlayCompactClasses`、`fieldChromeClasses`、`fieldFloatingLabelClasses`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [select](../components/select.md) — 使用其 `Select`、`SelectClassNames`、`SelectProps`

## 步骤

1. 触发件：空态文字由沉底标签承担（触发钮不接受 `placeholder`），值区无文字时与正常态同档前景；禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。字段形态右侧预留恒为后缀让位；值要读全又容不下后缀的窄格改用 `DropdownSelect`（skins/dropdown-select.md）。
2. 值与箭头：值截断（ellipsis + nowrap），值区 padding 恒定，空档 `data-empty:opacity-0` 让位；`suffix` 槽取 field 的覆层车道（`fieldSuffixOverlayClasses` / compact 档 `fieldSuffixOverlayCompactClasses`），`chevron`（`data-[open=true]:rotate-180` + 展开转 `primary`）本文件自答。
3. 浮动标签（判据 `label` 非空）：`Field.label` 叠 `fieldFloatingLabelClasses`，禁用叠 `text-disabled-fg`；悬浮由 Field `data-float` 判定——有选中值 / 面板展开即悬挂，否则落回值线当空态文案。
4. 面板：`max-h-64 overflow-hidden flex-col` + 展开态才挂 `[&:popover-open]:flex` 锁总高——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距 `p-[calc(var(--radius-md)/2)]`；内层 `list` 槽 `min-h-0 flex-1 overflow-y-auto outline-none` 承担滚动、占满浮层，无底部提示行。宽度锁触发器（`data-float-match-width`）；非锚定面板下限走固定档：DropdownSelect 面板 `min-w-40`（`matchWidth` 精确同宽不受影响）；消费方经 `classNames.panel` 的 `min-w-*` 或 `styles.panel` 的 `minWidth` 接管。
5. 组标签：`h-control` 固定 44px + `text-label leading-label font-label tracking-label case-label` + `foreground`，`px-3`。
6. 选项行：`h-control` 固定 44px + `px-3` + `text-sm`；高亮只吃 `listBoxOptionActiveClasses`（`data-[highlighted=true]` 一条道，`accent` 背景 + `accent-fg`）——**不挂 `hover:` 半边**；选中（`data-[selected=true]`）只加最重字重不加色；禁用（`data-[disabled=true]`）选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂高亮类、指针不接管。
7. 空态：`foreground` 小字。
8. 组合导出：`selectClasses`（全槽）；`selectSkinProps({ disabled, className, classNames, variant })` 控制槽整注入（`className` = 触发钮类串，叠在既有 `triggerClasses` 之后并交给 headless 的 `Button.className`，可覆盖高度 / 内距 / 字号；`classNames` = 全槽，其中 `classNames.field` 管字段壳；`variant` 缺省 `"default"`，`"flat"` 走 `fieldClassesByState(disabled, "keyboard", variant)`、`fieldLabelClasses(disabled, undefined, variant)` 与 `fieldChromeClassesFrom(variant)`）。壳体三槽归 field 皮肤；只缺外框 / 箭头的宿主用 field 的 `fieldClassesByState` / 覆层车道自行装配。
9. 专属令牌：无。触发件不设 hover 描边（字段壳家族一律透明面无 hover）。
10. 紧凑档位 `size`：`"regular"`（默认）与 `"compact"`。壳体组装处就地承担 compact：高度经 `compactHeightClasses` 重答 `[--height-control:var(--height-compact)] [--height-field:var(--height-compact)]` + `rounded-none border-hair bg-background shadow-frame`；触发钮左内距 `ps-2`、右内距 `pe-7`；面板 `w-auto min-w-40 rounded-none p-1`（去宽度锁，无圆角即免圆角补偿）；选项行与组标签 `h-7`；浮动标签补 `translate-y-1`；禁用走既有独立类串。
12. 按钮触发形态不在本文件：`DropdownSelect` 独立成 `skins/dropdown-select.tsx`，单向从本文件取 `selectClasses` 浮层槽；本文件不得为它导入 `button`，按需闭包只留 `field` / `listbox` / `floating-position`。