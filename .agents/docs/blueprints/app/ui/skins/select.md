# Select 皮肤（app/ui/skins/select.tsx）

做什么：Select 皮肤——触发件（用户定 2026-12-09 字段框 Field；2026-12-11 焦点环改键盘车道 + 补展开态）：触发 button 包在 headless `Field` 内——外框类在本文件就地组装（壳三槽归 field 皮肤，用户定 2026-12-14；`fieldClassesByState(disabled, "keyboard")` 打底：`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`；键盘聚焦才出 `focus-ring`，鼠标点开不出环；可用态补 `cursor-pointer` 与 `has-[[data-open]]:border-primary` 展开态）；`h-control` 命中、`w-full min-w-0` 缺省宽度、触发钮自身 `outline-none`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldClassesByState`、`compactHeightClasses`、`fieldSuffixOverlayClasses`、`fieldSuffixOverlayCompactClasses`、`fieldChromeClasses`、`fieldFloatingLabelClasses`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [select](../components/select.md) — 使用其 `Select`、`SelectClassNames`、`SelectProps`

## 步骤

1. 触发件（用户定 2026-12-09 字段框 Field；2026-12-11 焦点环改键盘车道 + 补展开态）：触发 button 包在 headless `Field` 内——外框类在本文件就地组装（壳三槽归 field 皮肤，用户定 2026-12-14；`fieldClassesByState(disabled, "keyboard")` 打底：`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`；键盘聚焦才出 `focus-ring`，鼠标点开不出环；可用态补 `cursor-pointer` 与 `has-[[data-open]]:border-primary` 展开态）；`h-control` 命中、`w-full min-w-0` 缺省宽度、触发钮自身 `outline-none`。空态文字由沉底标签承担（触发钮不接受 `placeholder`），值区无文字时与正常态同档前景。禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。窄格不走本文件的无后缀变体（2026-12-13 撤）：值要读全又容不下后缀时改用 `DropdownSelect`（蓝图见 skins/dropdown-select.md），字段形态的右侧预留恒为后缀让位。
2. 值与箭头（用户定 2026-12-10 后缀盒改穿透覆层，2026-12-11 归并到壳体槽；2026-12-14 壳槽归 field）：值截断（ellipsis + nowrap），值区 padding 恒定（浮起零位移，用户定 2026-12-09 聚焦不抖），空档 `data-empty:opacity-0` 让位；`suffix` 槽取 field 的覆层车道（`fieldSuffixOverlayClasses` / compact 档 `fieldSuffixOverlayCompactClasses`），`chevron`（`data-[open=true]:rotate-180` + 展开转 `primary`）本文件自答，本文件不再引壳体文件。
3. 浮动标签形态（判据 `label` 非空）：`Field.label` 叠 `fieldFloatingLabelClasses`（skins/field.md 共享串——MUI outlined notch 浮层，纯浮层由 `bg-background` 遮出豁口），禁用叠 `text-disabled-fg`；悬浮由 Field `data-float` 统一判定——有选中值 / 面板展开即悬挂，否则落回值线当空态文案。
4. 面板：外层浮层 `max-h-64 overflow-hidden flex-col` + 展开态才挂 `[&:popover-open]:flex`（闭合的 popover 靠 UA `display:none` 隐藏，常驻 `flex` 工具类会盖掉 UA 规则让面板常开）锁总高——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距自带圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条）；内层列表滚动区 `min-h-0 flex-1 overflow-y-auto outline-none`（`list` 槽）承担选项滚动；总高把底部提示行算在内，footer 换行增高只压缩列表视口、不撑破面板。宽度锁触发器（`data-float-match-width`）；非锚定面板的下限走固定档：DropdownSelect 面板 `min-w-40`（10rem，用户定 2026-12-14 撤 `matchMinWidth` 运行时机制——锚宽下限让位给「固定档 + 随内容自适应」，`matchWidth` 精确同宽不受影响）；消费方经 `classNames.panel` 的 `min-w-*`（twMerge 同组去重）或 `styles.panel` 的 `minWidth`（内联优先）整体接管。
5. 组标签：`h-control` 固定 44px（与选项行等高，flex 居中）+ `control-text` 整档捆绑 + `foreground`，`px-3`。
6. 选项行（用户定 2026-12-11 高亮单源）：`h-control` 固定 44px（flex 居中）+ `px-3` + `text-sm`；高亮只吃 `listBoxOptionActiveClasses`（`data-[highlighted=true]` 一条道，`accent` 背景 + 配对前景 `accent-fg`）——**不挂 `hover:` 半边**：指针移动由骨架写同一个高亮（ui/components/select.md），CSS 再写 hover 会让"键盘停在 A、指针悬在 B"两行同亮；选中（`data-[selected=true]`）只加最重字重不加色；禁用（`data-[disabled=true]`）选择独立禁用类串，禁用色与 `cursor-not-allowed`，不挂高亮类、指针也不接管（骨架守卫），动作由骨架 JS 阻断。
7. 空态：`foreground` 小字。
8. 组合导出：`selectClasses`（全槽）供需要同观感触发件 / 面板 / 选项的宿主直递复用；`selectSkinProps({ size, disabled, className, classNames })` 是控制槽整注入形态（`className` = 壳体 field 串——与 Input 对齐，消费方 `className` 落外壳、内部槽走 `classNames`，用户定 2026-12-14；`classNames` = 全槽）。壳体三槽归 field 皮肤（用户定 2026-12-14）：只缺外框/箭头的宿主用 field 的 `fieldClassesByState` / 覆层车道自行装配，别为三个槽整包拉入本文件。
9. 专属令牌：无。触发件不设 hover 描边：字段壳家族（Input / Textarea / Select）一律透明面、无 hover 态，单体加 hover 会与同族输入件脱节；"键盘与 hover 互斥"在触发件上无从发生，互斥只落在第 6 条。
10. 紧凑档位 `size`（用户定 2026-12-10；着装对齐 data-table `panelInput`——无圆角档）：`"regular"`（默认）与 `"compact"` 两档。壳体组装处就地承担 compact 差异——高度经 field 的共享 `compactHeightClasses` 就地重答 `[--height-control:var(--height-compact)] [--height-field:var(--height-compact)]`（用户定 2026-12-14：数值高度类在构建里排在皮肤类之后压不过基串，不写 `min-h-7 h-7` 字面值，也不写 1.75rem 字面值）+ 着装 `rounded-none border-hair bg-background shadow-frame`；本文件只管触发钮左内距 `ps-2` 与右内距 `pe-7`（后缀让位）与面板浮在 field 之外须自答——`w-auto min-w-40 rounded-none p-1`（去宽度锁：固定下限 + 随内容自适应——筛选面板等紧凑布局里触发器可能只有半行宽，锁死会把选项压窄；无圆角即免圆角补偿内边距），选项行与组标签 `h-7`；浮动标签补 `translate-y-1`（静置落在 28px 行的值线上，浮起豁口不变）；禁用走既有独立类串机制。
11. 键盘提示车道（用户定 2026-12-16：回面板底部固定 footer，不随列表滚动，允许换行）：`footer` 槽 = 底部提示行（`shrink-0 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1` + `pointer-coarse:hidden max-sm:hidden`——触屏与窄屏整条隐藏）；`hint` 槽 = 提示组行串（`flex items-center gap-x-2 text-xs text-foreground`）；`hintKey` 槽 = 键帽（kbd 共享类打底 + muted 配色，与 dialog / command 键帽各自作答）。不设 tooltip 浮泡，本组件不带 tooltip 依赖。窄选择器走 `DropdownSelect`（面板固定下限 `min-w-40`，提示最窄也只折两行），不压窄 Select 硬撑。
12. 按钮触发形态不在本文件（用户定 2026-12-13）：`DropdownSelect` 独立成 `skins/dropdown-select.tsx`（蓝图见 skins/dropdown-select.md），单向从本文件取 `selectClasses` 浮层槽。本文件不得为它导入 `button`——Select 的按需闭包只留 `field` / `listbox` / `floating-position`（壳体文件与提示共享文件已消除，用户定 2026-12-14）。
