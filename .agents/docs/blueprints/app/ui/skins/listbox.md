# ListBox 皮肤（app/ui/skins/listbox.tsx）

做什么：ListBox 皮肤——`ListBox`，以及宿主装配件 `listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` / `listBoxItemClasses` / `listBoxRowClasses` / `listBoxPanelRowClasses` / `listBoxOptionActiveClasses` / `listBoxItemDisabledClasses` / `listBoxVirtualRowClasses`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [listbox](../components/listbox.md) — 使用其 `ListBox`、`ListBoxProps`

## 步骤

- 导出 `ListBox` 及上述 `listBox*` 装配件；Cascader、Combobox、Command、Select、MultiSelect、FilterCombobox 一律引 `listBox*` 前缀。
1. 视口：滚动半 + 框半——直角框（列表与表格类容器一律不带圆角）+ `border-frame` 描边；滚动隐藏滚动条，内嵌 ol / ul 重置列表标记；视口默认自带 `max-h-64`（16rem）封顶、超出在视口内滚动（用户定 2026-12-18，原在 Popover 侧），宿主需要他高时在自身视口串覆写（如 Cascader `max-h-56`、DateTimePicker 时间列 `max-h-none`）。宿主已画框（Popover / Dialog / Cascader）只组合滚动半（`listBoxViewportClasses`）；`bare` 布尔（默认 false）为真时视口基串取 `listBoxViewportClasses` 而非 `listBoxClasses.viewport`，无框无阴影。独立 ListBox 默认 `lg` 28rem，`width` prop 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem，根 `w-full min-w-0` 按档封顶；消费者 `className` 与 `classNames.viewport` 经 `cn` 合并交骨架。
2. 根：去列表标记；禁用行按 `data-disabled` 选独立禁用类串（禁用色 + `cursor-not-allowed`），点击与键盘激活由骨架 JS 守卫阻断，不用 inert 或 `pointer-events: none`。
3. 高亮一条车道：
   - `listBoxOptionActiveClasses`：只写 `data-[highlighted=true]`（`accent` 背景 + `accent-fg`）——全库唯一高亮配方；指针接管由骨架内建，任何宿主都不写 `hover:` 半边。
   - `listBoxPanelRowClasses`：`listBoxRowClasses` + 上面那条（`listBoxClasses.item` 即它）；宿主不得自拼高亮串，只在需要时叠布局类。
   - 独立列表行：键盘高亮与指针 hover 共吃共享 accent 车道；接管列表（默认）hover 由骨架写同一 `highlightIndex`，`pointerHighlight={false}` 的阅读型列表保留 `hover:` 半边。`listBoxItemDisabledClasses` 为禁用行车道。
4. 行：regular 档 `px-3 py-snug`——行保持块布局，44 下限由 padding 反解而非 min-height；`text-sm` + `font-field`；行分隔 `border-b-hair`（末行无线）；虚拟滚动行用 `listBoxVirtualRowClasses`（`flex h-[45px] items-center`）——固定 45px 豁免密度令牌（凡虚拟滚动行高一律固定值，与骨架 `rowHeight` 默认 45 同步），Combobox 面板 `virtual` 模式用它替换 `listBoxPanelRowClasses`，非虚拟列表仍走 `py-snug` 内容驱动高度。
5. 紧凑档位 `size`：`"regular"`（默认）与 `"compact"`。compact：行 `px-2 py-1`（28px）、去行分隔线、组头同紧凑 `px-2 py-1`；高亮车道、阅读档、禁用与宽度车道沿用 regular；宿主仍可用 `bare`。
6. 组头：底色条 + `py-snug`（44 命中梯）+ `text-sm leading-5` + `font-label tracking-label case-label` + `foreground`，同款下分隔。
7. 空态：`foreground` 小字，`px-3 py-2`。
8. 组合导出：`listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` 供宿主装配；`listBoxPanelRowClasses` 供只改布局的宿主叠用；`listBoxOptionActiveClasses` 只给自绘列表行的宿主（Select、MultiSelect、FilterCombobox）取用。
9. 专属令牌：无。
10. 键盘提示车道：无（独立列表在文档流中不设提示，见 `schemes/kbd.md` 第 4 条）。
（neo 阴影）独立框半挂 `shadow-frame`，宿主内嵌视口半不带框不受影响。