# Field 皮肤（app/ui/skins/field.tsx）

做什么：Field 皮肤——根 `fieldFrameBaseClasses` = `fieldBaseClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame`）+ `rounded-md border-frame border-border borderless:border-0 text-foreground shadow-none`——`relative` 是浮层与三槽的定位锚点（皮肤不另写 `relative` 于子槽）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](../components/field.md) — 使用其 `Field`、`FieldProps`

## 步骤

本文件承载字段框外观（用户定 2026-12-09：字段框独立成 Field，fieldset 式；类串正本全在本文件，六个字段控件装配 headless `Field`）。字段模式不再用 placeholder：值区类串只保留一档，裸用输入的原生 placeholder 由输入元素自身透视（用户定 2026-12-09）。

1. 定位与帧：根 `fieldFrameBaseClasses` = `fieldBaseClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame`）+ `rounded-md border-frame border-border borderless:border-0 text-foreground shadow-none`——`relative` 是浮层与三槽的定位锚点（皮肤不另写 `relative` 于子槽）。**透明面**：只保留描边，不写 `bg-background`、不写 `shadow-frame`。
2. 焦点环两条车道（用户定 2026-12-11，`ui-rules` 可操作第 5 条落地）：
   - `fieldClasses`（默认 `"focus-within"` 车道，输入类件走这条）：`focus-within:focus-ring field-invalid group cursor-text`——指针聚焦也出环，输入类件点击即聚焦，环是聚焦的唯一提示，不能省。
   - `fieldKeyboardClasses`（`"keyboard"` 车道，Select / NativeSelect / Cascader 触发件已接，其余触发类件仍走默认车道、迁移另议）：`has-[:focus-visible]:focus-ring group cursor-text`——只认键盘聚焦（`has-[:focus-visible]` 与 checkbox / radio / switch / card-select 同车道），鼠标点开不出环；破坏性环同车道自答 `data-[invalid=true]:border-destructive-independent data-[invalid=true]:has-[:focus-visible]:focus-ring-destructive`，**不吃** `field-invalid`（那条的破坏性环钉在 `:focus-within`，指针聚焦也会红）。
   - 两条车道共用帧基串，禁用走 `fieldDisabledClasses`（`cursor-not-allowed select-none text-disabled-fg`，不写 `bg-disabled` 填充块、不保留任何焦点环车道）。
   - **焦点环单源（用户定 2026-12-12）**：用了 `Field` 的控件，聚焦样式只由字段框画——框内任何元素（输入、触发钮、清除钮、chip）一律 `outline-none` / `focus:outline-hidden`，不得再挂 `focus-ring` / `focus-visible:focus-ring`，否则出现双层环。Cascader 已接键盘车道（触发类件），其触发钮全部 `outline-none`。
3. 三槽：`prefix` / `suffix` 用 `inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center px-3` 透明融入、出血到框外缘不撑高（首末件不单独定圆角）；用户定 2026-12-09：前后缀至少是字段高度的正方体——高 44 即 44×44、高 33 即 33×33，尺寸读 `--height-field`，不写死 44；值区（children 输入区）用 `min-w-0 grow basis-0 self-stretch`。值区 padding 恒定（用户定 2026-12-09：点击聚焦不得抖动——浮起瞬间不给值区临时加 padding，文字与前缀从头到尾钉在值线同一位置，浮起的只有 absolute 标签，MUI outlined 同款几何）。**suffix 覆层车道**（用户定 2026-12-14：壳三槽归 field）：`fieldSuffixOverlayClasses`（`pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3`，Select / NativeSelect 箭头覆层盒，绝对定位贴 end 缘不吃 `-my-px`）与 compact 档 `fieldSuffixOverlayCompactClasses`（随 28px 壳缩为 `min-w-7`）。
4. 浮动标签（共享串 `fieldFloatingLabelClasses`，正本在本文件；MUI outlined 式 notch，用户定 2026-12-09：浮起后垂直居中嵌进上边线，不再悬在框内上方）：`absolute start-3 top-0 z-10 origin-left text-sm leading-5` + `translate-y-3`（44px 框内下行时与输入文字同行，(44−20)/2=12px）+ `transition-[translate,scale,padding] duration-sm ease-frame` + `group-data-[float=up]:-translate-y-2.5 group-data-[float=up]:scale-75`（scale-75 后半高 7.5px，translate −10px 使文字垂直中心落在 y=0 边线上）+ `group-data-[float=up]:bg-background group-data-[float=up]:px-1.5`（bg 遮出边线豁口、px 让文字不贴豁口边）。悬浮真值只读 headless `Field` 的 `data-float`（前缀 / 聚焦 / 内容任一成立即 `up`），皮肤不另算。标签落回值线时就是唯一的空态文案。禁用叠 `text-disabled-fg`。bg 假定页面底为 `background`（各方案字段壳整面同底，neo-brutalist 壳面也挂 `bg-background`，无接缝）。子组件统一取 `fieldLabelClasses(disabled?)`（排版 + 浮层定位 + 禁用色一条出，不在各皮肤各拼一份，杜绝漏配）。
5. 组合导出：`fieldBaseClasses` / `fieldFrameBaseClasses` / `fieldClasses` / `fieldKeyboardClasses` / `fieldClassesByState(disabled, ring?)`（`ring` 取 `"focus-within"`（默认）/ `"keyboard"`，见第 2 条）/ `fieldDisabledClasses` / `fieldFrameClasses` / `fieldAddonClasses` / `fieldTrailingClasses` / `fieldSuffixOverlayClasses` / `fieldSuffixOverlayCompactClasses`（第 3 条 suffix 覆层车道）/ `fieldInputLayoutClasses` / `fieldInputClasses` / `fieldInputDisabledClasses` / `fieldContentClasses` / `fieldPartClasses`（槽位合并表）/ `fieldChromeClasses`（description / error chrome，自 skins/form.tsx 迁入；error 串为 `absolute inset-0` 错误覆层，锚点必须是字段根——由 FieldShell 把覆层作为 `Field` 的孩子渲染，见 components/field.md，不设独立错误行，聚焦即隐）/ `fieldFloatingLabelClasses` / `fieldLabelClasses` / `Field`（独立可用皮肤：根类串 + label 自动接浮层类）供 Input / Textarea / NumberField / Password / Select / MultiSelect / NativeSelect 装配；combobox / date-picker / filter-combobox 经 `fieldClassesByState` / `fieldBaseClasses` / `fieldFrameClasses` 复用帧。值区单档：无 `fieldInputLabelClasses` / `fieldInputDisabledLabelClasses` 之类的 label 专用档；旧浮动提示串 `fieldHintClasses` 已随 peer 显形机制撤销（用户定 2026-12-14，提示归 Tooltip 浮泡）。
6. 专属令牌：无。
