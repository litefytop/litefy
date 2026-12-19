# Field 皮肤（app/ui/skins/field.tsx）

做什么：Field 皮肤——根 `fieldFrameBaseClasses` = `fieldBaseClasses`（`relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame`）+ `rounded-md border-frame border-border borderless:border-0 text-foreground shadow-none`——`relative` 是浮层与三槽的定位锚点（子槽不另写 `relative`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](../components/field.md) — 使用其 `Field`、`FieldProps`

## 步骤

1. 定位与帧：字段框独立成 Field，类串正本全在本文件，六个字段控件装配 headless `Field`；字段模式不用 placeholder（裸用输入的原生 placeholder 由输入元素自身透视）。**背景面**：`bg-background` 跟随画布底色，在 `muted` 等次要容器里保持可辨（用户定 2026-12-17）；只保留描边，不写 `shadow-frame`。
2. 焦点环两条车道：
   - `fieldClasses`（默认 `"focus-within"` 车道，输入类件走这条）：`focus-within:focus-ring field-invalid group cursor-text`——指针聚焦也出环。
   - `fieldKeyboardClasses`（`"keyboard"` 车道，Select / NativeSelect / Cascader 触发件已接）：`has-[:focus-visible]:focus-ring group cursor-text`——只认键盘聚焦；破坏性环同车道自答 `data-[invalid=true]:border-destructive-independent data-[invalid=true]:has-[:focus-visible]:focus-ring-destructive`，不吃 `field-invalid`。
   - 两车道共用帧基串；禁用走 `fieldDisabledClasses`（`cursor-not-allowed select-none bg-disabled text-disabled-fg`，不保留焦点环车道）。
   - **焦点环单源**：用了 `Field` 的控件，聚焦样式只由字段框画——框内任何元素合计一律 `outline-none` / `focus:outline-hidden`，不得再挂 `focus-ring` / `focus-visible:focus-ring`。
3. 三槽：`prefix` / `suffix` 用 `inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center px-3` 透明融入、出血到框外缘不撑高；前后缀至少是字段高度的正方体，尺寸读 `--height-field`；**前后缀内一切控件无 hover 外观反馈**（用户定 2026-12-17）：不写任何 `hover:` 变体，只保留 `cursor-pointer` 与字段根单源焦点环；值区用 `min-w-0 grow basis-0 self-stretch`，padding 恒定（浮起不加 padding，浮起的只有 absolute 标签）。**suffix 覆层车道**：`fieldSuffixOverlayClasses`（`pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3`）与 compact 档 `fieldSuffixOverlayCompactClasses`（`min-w-7`）。
4. 浮动标签（共享串 `fieldFloatingLabelClasses`，正本在本文件）：`absolute start-3 top-0 z-10 origin-left text-sm leading-5` + 落底档 `translate-y-[var(--padding-snug)]`（单行框按 `--height-control` 垂直居中，任意密度 / 粗指针档同源）+ `transition-[translate,scale,padding] duration-sm ease-frame` + `group-data-[float=up]:z-20 group-data-[float=up]:-translate-y-2.5 group-data-[float=up]:scale-75` + `group-data-[float=up]:bg-background group-data-[float=up]:px-1.5`。悬浮真值只读 headless `Field` 的 `data-float`（前缀 / 聚焦 / 内容任一成立即 `up`），皮肤不另算；标签落回值线时即唯一空态文案；禁用叠 `text-disabled-fg`。子组件统一取 `fieldLabelClasses(disabled?, multiline?)`；多行域（Textarea）传 `multiline` 把落底档覆盖为 `translate-y-3`，与输入区 `py-3` 首行对齐。
5. 组合导出：`fieldBaseClasses` / `fieldFrameBaseClasses` / `fieldClasses` / `fieldKeyboardClasses` / `fieldClassesByState(disabled, ring?)`（`ring` 取 `"focus-within"`（默认）/ `"keyboard"`）/ `fieldDisabledClasses` / `fieldFrameClasses` / `fieldAddonClasses` / `fieldTrailingClasses` / `fieldSuffixOverlayClasses` / `fieldSuffixOverlayCompactClasses` / `fieldInputLayoutClasses` / `fieldInputClasses` / `fieldInputDisabledClasses` / `fieldContentClasses` / `fieldPartClasses` / `fieldChromeClasses`（description / error chrome；`error` 串为 `absolute inset-0` 错误覆层，覆盖值区、锚点必须是字段根；浮起档标签 `z-20` 压在覆层 `z-10` 之上守住豁口 notch，落底档保持 `z-10` 由覆层盖住；`root` 带 `group`、`labelTop` 为顶部标签槽）/ `fieldFloatingLabelClasses` / `fieldLabelClasses` / `fieldTopLabelClasses`（顶部标签：`block w-full ps-2 select-none text-sm control-label group-data-[disabled=true]:text-disabled-fg`，复用 `fieldChromeClasses.label` 同款字号与分组标题字重）/ `Field`（独立可用皮肤：根类串 + label 自动接浮层类）供 Input / Textarea / NumberField / Password / Select / MultiSelect / NativeSelect 装配；combobox / date-picker / filter-combobox 经 `fieldClassesByState` / `fieldBaseClasses` / `fieldFrameClasses` 复用帧；combobox 独立字段输入面同样挂 `bg-background`、禁用 `bg-disabled`。值区单档；旧 `fieldHintClasses` 已撤销（提示归 Tooltip）。
6. 专属令牌：无。