# ListBox 皮肤（app/ui/skins/listbox.tsx）

- 导出：`ListBox`、`OrderedListBox`，以及供宿主装配的 `listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` / `listBoxItemClasses` / `listBoxOptionHoverClasses`。Cascader、Combobox、Command、Select、MultiSelect、FilterCombobox 一律改引 `listBox*` 前缀，不再使用 `list*` 名称。

1. 视口：滚动半 + 框半——直角框（用户定 2026-12-10：列表与表格类容器一律不带圆角——紧凑行档上圆角太窄，需额外补偿内间距，不适合这种场景；table 与筛选面板同口径）+ `border-frame` 描边；滚动隐藏滚动条，内嵌 ol / ul 重置列表标记。宿主已画框（Popover / Dialog / Cascader）只组合滚动半（`listBoxViewportClasses`），不带框；`bare` 就是这条的口子：皮肤 `ListBox` / `OrderedListBox` 接 `bare?: boolean`（默认 false），为真时视口基串取 `listBoxViewportClasses` 而非 `listBoxClasses.viewport`，无框、无阴影，其余槽位不变。独立 ListBox / OrderedListBox 默认 `lg` 28rem，宽度档走独立 `width` prop 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem，根 `w-full min-w-0` 并按档位封顶，父容器更窄时收缩；皮肤将消费者 `className` 与 `classNames.viewport` 经 `cn` 合并后交给骨架，其余槽走状态合并。
2. 根：去列表标记；有序变体（`data-[ordered]`）换十进制标号 + `ps-6`；禁用行按 `data-disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，点击与键盘激活由骨架 JavaScript 守卫阻断，不使用 inert 或 `pointer-events: none`。
3. 行：regular 档 `px-3 py-snug`——行保持块布局（内容任意），44 下限由 padding 反解行盒而非 min-height（min-height 会把单行顶居中）；`text-sm` + `font-field`；行分隔 `border-b-hair` 发丝档（一边 0 一边整划，末行无线）；hover 与键盘高亮共用导出的 `listBoxOptionHoverClasses`（`accent` 背景档并写它的配对前景）；独立列表的选中信号即 `data-[highlighted=true]`（骨架 aria-selected 随高亮），选中行走阅读面品牌字方案（用户定 2026-12-05，与 toc / tree 同配方）：不铺包裹底——`data-[highlighted=true]:bg-transparent` 并以 `data-[highlighted=true]:hover:bg-transparent` 钉住，清掉共享高亮的 accent 底（`cn` 同变体合并去掉共享 `bg-accent`，hover 钉住骑同一变体使悬停不夺回）；文字昼夜均读品牌亮字 `data-[highlighted=true]:text-primary` 并钉 hover（`data-[highlighted=true]:hover:text-primary`——同变体合并去掉共享 `text-accent-foreground` 两钉）。普通 hover 保持 accent 配方不变。宿主菜单（Select / MultiSelect / Command）不经此通道，仍吃共用 accent 配方。禁用态由 ListBox 自答。
4. 紧凑档位 `size`：`"regular"`（默认）与 `"compact"` 两档。compact 是密集行档——行 `px-2 py-1`（28px 行高，padding 反解同 regular 机制）、去行分隔线（组内不画 `border-b-hair`，末行无线随之消失）、组头同紧凑 `px-2 py-1`；hover / 键盘高亮、选中品牌字方案、禁用机制与宽度车道全部沿用 regular。紧凑档服务表格布局旁的密集面板（筛选面板、列选择器一类），宿主仍可用 `bare` 决定是否自带框。
5. 组头：底色条（底色方案自答）+ `py-snug` 与行同高（44 命中梯，同高不同权）+ `text-sm leading-5`（与行同节奏，不另设小字号）+ `control-label`（label 比交互正文大，字族字重双轴区分） + `foreground` 文字色，同款下分隔。
6. 空态：`foreground` 小字，`px-3 py-2`。
7. 组合导出：`listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` 供 Cascader、Combobox、Command 等宿主装配；`listBoxOptionHoverClasses` 供 ListBox、Select、MultiSelect、Command 共用 hover 与键盘高亮配色。
8. 专属令牌：无。
（neo 阴影）独立框半挂 shadow-frame——宿主内嵌的视口半不带框不受影响，minimal 无此工具类不渲染。
