# ListBox 皮肤（app/ui/skins/listbox.tsx）

- 导出：`ListBox`、`OrderedListBox`，以及供宿主装配的 `listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` / `listBoxItemClasses` / `listBoxOptionHoverClasses`。Cascader、Combobox、Command、Select、MultiSelect、FilterCombobox 一律改引 `listBox*` 前缀，不再使用 `list*` 名称。

1. 视口：滚动半 + 框半——`rounded-md` + `border-frame` 描边；滚动隐藏滚动条，内嵌 ol / ul 重置列表标记。宿主已画框（Popover / Dialog / Cascader）只组合滚动半（`listBoxViewportClasses`），不带框。独立 ListBox / OrderedListBox 默认 `lg` 28rem，`size` 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem，根 `w-full min-w-0` 并按档位封顶，父容器更窄时收缩；皮肤将消费者 `className` 与 `classNames.viewport` 经 `cn` 合并后交给骨架，其余槽走状态合并。
2. 根：去列表标记；有序变体（`data-[ordered]`）换十进制标号 + `ps-6`；禁用行按 `data-disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，点击与键盘激活由骨架 JavaScript 守卫阻断，不使用 inert 或 `pointer-events: none`。
3. 行：`px-3 py-snug`——行保持块布局（内容任意），44 下限由 padding 反解行盒而非 min-height（min-height 会把单行顶居中）；`text-sm` + `font-field`；行分隔 `border-b-hair` 发丝档（一边 0 一边整划，末行无线）；hover 与键盘高亮共用导出的 `listBoxOptionHoverClasses`（`accent` 背景档并写它的配对前景）；独立列表的选中信号即 `data-[highlighted=true]`（骨架 aria-selected 随高亮），选中行走 fill 方案（用户定 2026-12-05）：`--primary-light` 浅色变体包裹选中行——亮档答同色相浅色 wash、暗档答暗档芯片（令牌随档自答，一类串两档通用），底色写 `data-[highlighted=true]:bg-primary-light` 并以 `data-[highlighted=true]:hover:bg-primary-light` 钉住（属性变体在编译序中晚于 hover 变体，悬停不夺底）；文字亮档随共享高亮档读 accent 前景墨色、暗档转品牌亮字 `dark:data-[highlighted=true]:text-primary` 并钉 hover（`dark:data-[highlighted=true]:hover:text-primary`——dark 变体在编译序中晚于共享 attr / hover 变体，无需更高特异度即稳赢）；fill 方案的配对关系（`primary-light` × `primary` / `foreground` 双伙伴）由 `scripts/check-color-pairing.mjs` 与 `scripts/check-color-pairs.mjs` 门禁核验。宿主菜单（Select / MultiSelect / Command）不经此通道，仍吃共用 accent 配方。禁用态由 ListBox 自答。
4. 组头：底色条（底色方案自答）+ `py-snug` 与行同高（44 命中梯，同高不同权）+ `text-sm leading-5`（与行同节奏，不另设小字号）+ `control-label`（label 比交互正文大，字族字重双轴区分） + `foreground` 文字色，同款下分隔。
5. 空态：`foreground` 小字，`px-3 py-2`。
6. 组合导出：`listBoxClasses` / `listBoxPartClasses` / `listBoxViewportClasses` / `listBoxFrameClasses` 供 Cascader、Combobox、Command 等宿主装配；`listBoxOptionHoverClasses` 供 ListBox、Select、MultiSelect、Command 共用 hover 与键盘高亮配色。
7. 专属令牌：无。
（neo 阴影）独立框半挂 shadow-frame——宿主内嵌的视口半不带框不受影响，minimal 无此工具类不渲染。
