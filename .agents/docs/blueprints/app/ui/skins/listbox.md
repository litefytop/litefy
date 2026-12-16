# ListBox 皮肤（app/ui/skins/listbox.tsx）

做什么：ListBox 皮肤——`ListBox`、`OrderedListBox`，以及供宿主装配的 `listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` / `listBoxItemClasses` / `listBoxRowClasses` / `listBoxPanelRowClasses` / `listBoxOptionActiveClasses` / `listBoxItemDisabledClasses`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [listbox](../components/listbox.md) — 使用其 `ListBox`、`OrderedListBox`、`ListBoxProps`、`OrderedListBoxProps`

## 步骤

- 导出：`ListBox`、`OrderedListBox`，以及供宿主装配的 `listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` / `listBoxItemClasses` / `listBoxRowClasses` / `listBoxPanelRowClasses` / `listBoxOptionActiveClasses`。Cascader、Combobox、Command、Select、MultiSelect、FilterCombobox 一律改引 `listBox*` 前缀，不再使用 `list*` 名称。

1. 视口：滚动半 + 框半——直角框（用户定 2026-12-10：列表与表格类容器一律不带圆角——紧凑行档上圆角太窄，需额外补偿内间距，不适合这种场景；table 与筛选面板同口径）+ `border-frame` 描边；滚动隐藏滚动条，内嵌 ol / ul 重置列表标记。宿主已画框（Popover / Dialog / Cascader）只组合滚动半（`listBoxViewportClasses`），不带框；`bare` 就是这条的口子：皮肤 `ListBox` / `OrderedListBox` 接 `bare?: boolean`（默认 false），为真时视口基串取 `listBoxViewportClasses` 而非 `listBoxClasses.viewport`，无框、无阴影，其余槽位不变。独立 ListBox / OrderedListBox 默认 `lg` 28rem，宽度档走独立 `width` prop 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem，根 `w-full min-w-0` 并按档位封顶，父容器更窄时收缩；皮肤将消费者 `className` 与 `classNames.viewport` 经 `cn` 合并后交给骨架，其余槽走状态合并。
2. 根：去列表标记；有序变体（`data-[ordered]`）换十进制标号 + `ps-6`；禁用行按 `data-disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，点击与键盘激活由骨架 JavaScript 守卫阻断，不使用 inert 或 `pointer-events: none`。
3. 高亮一条车道（用户定 2026-12-12：全部统一，不再按宿主分道）：
   - `listBoxOptionActiveClasses`：只写 `data-[highlighted=true]`（`accent` 背景 + 配对前景 `accent-fg`）——全库唯一高亮配方。指针接管由骨架内建（`.agents/docs/blueprints/app/ui/components/listbox.md`），所以任何宿主都不写 `hover:` 半边、也不再各挑一条道；旧的两条车道与「面板宿主自己拼行串」的做法作废。
   - `listBoxPanelRowClasses`：`listBoxRowClasses` + 上面那条，面板宿主直取（`listBoxClasses.item` 即它——宿主整包透传 `listBoxClasses` 也不会丢高亮）；宿主不得再自拼高亮串，只在需要改布局时叠布局类。
   - 独立列表行（用户定 2026-12-16 修订，收编 2026-12-05 阅读档）：键盘高亮与指针 hover 共吃共享 accent 车道，隐形键盘档取消；接管列表（默认）hover 由骨架指针接管写同一 `highlightIndex`，`pointerHighlight={false}` 的阅读型列表保留 hover: 半边作指针反馈。`listBoxItemDisabledClasses` 为禁用行车道，供兄弟皮肤装配行槽复用。
4. 行：regular 档 `px-3 py-snug`——行保持块布局（内容任意），44 下限由 padding 反解行盒而非 min-height（min-height 会把单行顶居中）；`text-sm` + `font-field`；行分隔 `border-b-hair` 发丝档（一边 0 一边整划，末行无线）；高亮观感按第 3 条（面板档铺 `accent` 底、阅读档读品牌字）。禁用态由 ListBox 自答。
5. 紧凑档位 `size`：`"regular"`（默认）与 `"compact"` 两档。compact 是密集行档——行 `px-2 py-1`（28px 行高，padding 反解同 regular 机制）、去行分隔线（组内不画 `border-b-hair`，末行无线随之消失）、组头同紧凑 `px-2 py-1`；高亮车道、阅读档、禁用机制与宽度车道全部沿用 regular。紧凑档服务表格布局旁的密集面板（筛选面板、列选择器一类），宿主仍可用 `bare` 决定是否自带框。
6. 组头：底色条（底色方案自答）+ `py-snug` 与行同高（44 命中梯，同高不同权）+ `text-sm leading-5`（与行同节奏，不另设小字号）+ `control-label`（label 比交互正文大，字族字重双轴区分） + `foreground` 文字色，同款下分隔。
7. 空态：`foreground` 小字，`px-3 py-2`。
8. 组合导出：`listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` 供 Cascader、Combobox、Command 等宿主装配（`listBoxClasses.item` 已是面板行串）；`listBoxPanelRowClasses` 供只改布局的宿主直接叠用；`listBoxOptionActiveClasses` 只给自绘列表行、不吃 ListBox 骨架的宿主（Select、MultiSelect、FilterCombobox）取用——它仍与 `listBoxPanelRowClasses` 同源，不得另写第二套高亮。
9. 专属令牌：无。
10. 键盘提示车道：无（用户定 2026-12-11）——独立列表在文档流中不设提示（跟随聚焦项的动态锚点脆弱且跳动；提示车道只存在于浮动面板与字段壳内，显形律见 schemes/kbd.md 第 4 条）。
（neo 阴影）独立框半挂 shadow-frame——宿主内嵌的视口半不带框不受影响，minimal 无此工具类不渲染。
