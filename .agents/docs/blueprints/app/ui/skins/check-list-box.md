# CheckListBox 皮肤（app/ui/skins/check-list-box.tsx）

做什么：CheckListBox 皮肤——每行一个 Checkbox（复用 `checkboxClasses` 整套 part 串），行自带横向内间距（用户定 2026-12-10：对齐 listBox 行档，regular `px-3`、compact `px-2`，禁用行同距；hover 铺满整行，内容缩进），行 hover 铺 `accent` 背景档并写配对前景（`hover:bg-accent hover:text-accent-foreground`），行间不画分隔线；选择即勾选，点行任意处切换（Checkbox label 命中区自答）。

## 组合

- [checkbox](../components/checkbox.md) — 使用其 `CheckboxGroup`、`CheckboxOptionConfig`
- [checkbox](./checkbox.md) — 使用其 `checkboxClasses`、`checkboxCompactPartClasses`、`checkboxPartClasses`、`CheckboxSize`
- [cn](../utils/cn.md) — 使用其 `mergeSlots`、`cn`
- [listbox](./listbox.md) — 使用其 `listBoxFrameClasses`、`listBoxViewportClasses`

## 步骤

纯皮肤组合件（无自有骨架）：复用骨架成品 `CheckboxGroup` 承载多选语义与真实 input，外壳借 `listBox` 视口车道承担框与滚动。导出封装组件 `CheckListBox` 与类型 `CheckListBoxProps`、`CheckListBoxOptionConfig`。

1. 形态：带勾选框的行式多选清单——每行一个 Checkbox（复用 `checkboxClasses` 整套 part 串），行自带横向内间距（用户定 2026-12-10：对齐 listBox 行档，regular `px-3`、compact `px-2`，禁用行同距；hover 铺满整行，内容缩进），行 hover 铺 `accent` 背景档并写配对前景（`hover:bg-accent hover:text-accent-foreground`），行间不画分隔线；选择即勾选，点行任意处切换（Checkbox label 命中区自答）。
2. 视口：默认独立形态自带框——`listBoxViewportClasses` + `listBoxFrameClasses`，框为直角（用户定 2026-12-10：列表与表格类容器不带圆角，紧凑清单不为圆角补偿内间距），宽度走内容容器车道 `w-full min-w-0 max-w-[20rem]`；`bare`（默认 false）为真时取滚动半不带框，供 Popover / Dialog 宿主内嵌（行内间距随行保留，额外留白由宿主承担）；内部超出滚动（`max-h` 由消费方经 `className` 给，组件不设默认限高）。
3. 尺寸档位 `size`：`"regular"`（默认）与 `"compact"` 两档，透传给每行 Checkbox——regular 用 44 命中行常规方框，compact 用 Checkbox 紧凑档（14px 直角方框、28px 行）。rows 之间禁纵向间距；`size` 由消费方显式传（shadcn 口径不做全局作用域，如 filter-lab 值清单传 `size="compact"`）。
4. API：`options`（label / value / disabled，同 CheckboxGroup 选项结构）、`value` / `defaultValue` / `onChange`（受控或非受控的 `string[]`）、`disabled`、`bare`、`size`、`className`（折进视口）、`classNames.viewport`（折进视口，其余槽走 Checkbox 通道）。
5. 键盘提示车道：无（用户定 2026-12-11）——方向键导航由骨架 CheckboxGroup 自带（↑↓←→ 循环移焦点，见 components/checkbox.md），但清单在文档流中不设提示（显形律见 schemes/kbd.md 第 4 条）。
6. 专属令牌：无。
