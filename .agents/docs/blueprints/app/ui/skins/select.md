# Select 皮肤（app/ui/skins/select.tsx）

做什么：Select 皮肤——触发件（用户定 2026-12-09 字段框 Field；2026-12-11 焦点环改键盘车道 + 补展开态）：触发 button 包在 headless `Field` 内——外框类由 `select-shell.ts` 的 `selectShellSlots` 给出（`fieldClassesByState(disabled, "keyboard")` 打底：`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`；键盘聚焦才出 `focus-ring`，鼠标点开不出环；可用态补 `cursor-pointer` 与 `has-[[data-open]]:border-primary` 展开态）；`h-control` 命中、`w-full min-w-0` 缺省宽度、触发钮自身 `outline-none`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`
- [hint](./hint.md) — 使用其 `hintFooterClasses`、`hintKeyClasses`、`hintRowClasses`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [select-shell](./select-shell.md) — 使用其 `selectChevronClasses`、`selectShellSlots`、`SelectSize`
- [select](../components/select.md) — 使用其 `Select`、`SelectClassNames`、`SelectProps`

## 步骤

1. 触发件（用户定 2026-12-09 字段框 Field；2026-12-11 焦点环改键盘车道 + 补展开态）：触发 button 包在 headless `Field` 内——外框类由 `select-shell.ts` 的 `selectShellSlots` 给出（`fieldClassesByState(disabled, "keyboard")` 打底：`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`；键盘聚焦才出 `focus-ring`，鼠标点开不出环；可用态补 `cursor-pointer` 与 `has-[[data-open]]:border-primary` 展开态）；`h-control` 命中、`w-full min-w-0` 缺省宽度、触发钮自身 `outline-none`。空态文字由沉底标签承担（触发钮不接受 `placeholder`），值区无文字时与正常态同档前景。禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。窄格不走本文件的无后缀变体（2026-12-13 撤）：值要读全又容不下后缀时改用 `DropdownSelect`（蓝图见 skins/dropdown-select.md），字段形态的右侧预留恒为后缀让位。
2. 值与箭头（用户定 2026-12-10 后缀盒改穿透覆层，2026-12-11 归并到壳体槽）：值截断（ellipsis + nowrap），值区 padding 恒定（浮起零位移，用户定 2026-12-09 聚焦不抖），空档 `data-empty:opacity-0` 让位；`suffix` 与 `chevron` 两槽取自 `select-shell.ts`（律见 skins/select-shell.md 第 5 / 6 条，展开时箭头随描边转 `primary`），本文件不再自带这两串。
3. 浮动标签形态（判据 `label` 非空）：`Field.label` 叠 `fieldFloatingLabelClasses`（skins/field.md 共享串——MUI outlined notch 浮层，纯浮层由 `bg-background` 遮出豁口），禁用叠 `text-disabled-foreground`；悬浮由 Field `data-float` 统一判定——有选中值 / 面板展开即悬挂，否则落回值线当空态文案。
4. 面板：宽度锁触发器（`data-float-match-width`）+ `max-h-64` 滚动浮层——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距自带圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条）。
5. 组标签：`h-control` 固定 44px（与选项行等高，flex 居中）+ `control-text` 整档捆绑 + `foreground`，`px-3`。
6. 选项行（用户定 2026-12-11 高亮单源）：`h-control` 固定 44px（flex 居中）+ `px-3` + `text-sm`；高亮只吃 `listBoxOptionActiveClasses`（`data-[highlighted=true]` 一条道，`accent` 背景 + 配对前景 `accent-foreground`）——**不挂 `hover:` 半边**：指针移动由骨架写同一个高亮（ui/components/select.md），CSS 再写 hover 会让"键盘停在 A、指针悬在 B"两行同亮；选中（`data-[selected=true]`）只加最重字重不加色；禁用（`data-[disabled=true]`）选择独立禁用类串，禁用色与 `cursor-not-allowed`，不挂高亮类、指针也不接管（骨架守卫），动作由骨架 JS 阻断。
7. 空态：`foreground` 小字。
8. 组合导出：`selectClasses`（全槽）供需要同观感触发件 / 面板 / 选项的宿主直递复用；`selectSkinProps({ size, disabled, className, classNames })` 是控制槽整注入形态（`className` = 触发钮串、`classNames` = 全槽）。只缺外框/箭头三槽的宿主改走 `select-shell.ts`，别为三个槽整包拉入本文件。
9. 专属令牌：无。触发件不设 hover 描边：字段壳家族（Input / Textarea / Select）一律透明面、无 hover 态，单体加 hover 会与同族输入件脱节；"键盘与 hover 互斥"在触发件上无从发生，互斥只落在第 6 条。
10. 紧凑档位 `size`（用户定 2026-12-10；着装对齐 data-table `panelInput`——无圆角档）：`"regular"`（默认）与 `"compact"` 两档。外壳三槽处由 `select-shell.ts` 第 3–4 条承担 compact 差异；本文件只管触发钮左内距 `ps-2` 与右内距 `pe-7`（后缀让位）与面板浮在 field 之外须自答——`w-auto rounded-none p-1`（去宽度锁改 `matchMinWidth`：面板不小于触发器、随内容自适应——筛选面板等紧凑布局里触发器可能只有半行宽，锁死会把选项压窄；无圆角即免圆角补偿内边距），选项行与组标签 `h-7`；浮动标签补 `translate-y-1`（静置落在 28px 行的值线上，浮起豁口不变）；禁用走既有独立类串机制。
11. 键盘提示车道（用户定 2026-12-11）：面板底部 footer 提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（骨架渲染，缺省英文文案，Command footer 同款惯例，aria-hidden 装饰行）；紧凑档同车道不另设。
12. 按钮触发形态不在本文件（用户定 2026-12-13）：`DropdownSelect` 独立成 `skins/dropdown-select.tsx`（蓝图见 skins/dropdown-select.md），单向从本文件取 `selectClasses` 浮层槽。本文件不得为它导入 `button`——Select 的按需闭包只留 `field` / `select-shell` / `listbox` / `hint` / `floating-position`。
