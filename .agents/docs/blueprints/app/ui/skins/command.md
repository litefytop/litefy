# Command 皮肤（app/ui/skins/command.tsx）

做什么：Command 皮肤——触发钮（正常态 outline 按钮 + `rounded-md px-control-x`；禁用态只挂独立禁用变体，使用 `bg-disabled`、`text-disabled-foreground` 与 `cursor-not-allowed`，不挂 hover / active；骨架触发钮不发射 `data-pure-icon`，皮肤不挂无效的 `pure-icon` 类）→ 面板（Dialog 内容卡叠 `w-[min(--spacing(128),calc(100vw_-_--spacing(4)))] max-w-none min-w-0`——面板是对话框卡不是小卡片，保留 Dialog 原生 `rounded-xl` 与 `p-4`：行背景距边 16px，角弧侵入约 0.29×圆角 ≈ 7px 不裁，内距与对话框同源；圆角与投影只留面板一层）→ 输入行 → 列表 → 脚注。

## 组合

- [button](./button.md) — 使用其 `buttonSquareFieldClasses`、`buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`resolveSlotClassName`、`SlotState`
- [command](../components/command.md) — 使用其 `Command`、`CommandProps`
- [dialog](./dialog.md) — 使用其 `dialogPartClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxOptionActiveClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxOptionActiveClasses`

## 步骤

1. 组合（自上而下）：触发钮（正常态 outline 按钮 + `rounded-md px-control-x`；禁用态只挂独立禁用变体，使用 `bg-disabled`、`text-disabled-foreground` 与 `cursor-not-allowed`，不挂 hover / active；骨架触发钮不发射 `data-pure-icon`，皮肤不挂无效的 `pure-icon` 类）→ 面板（Dialog 内容卡叠 `w-[min(--spacing(128),calc(100vw_-_--spacing(4)))] max-w-none min-w-0`——面板是对话框卡不是小卡片，保留 Dialog 原生 `rounded-xl` 与 `p-4`：行背景距边 16px，角弧侵入约 0.29×圆角 ≈ 7px 不裁，内距与对话框同源；圆角与投影只留面板一层）→ 输入行 → 列表 → 脚注。面板根 `flex flex-col` 无纵缝——输入行与列表贴合一体（shadcn 同款无缝）。
2. 输入行（shadcn 同款去框化一体行）：自建三槽、不复用 Input 皮肤框线配方——行容器落 headless Field 的 `field` 槽（键名 `field`，`group` 已不存在）：`flex w-full min-h-control min-w-0 items-center gap-x-2 px-3`（无框线、无底色、无圆角、无投影、无聚焦环），root `min-w-0 grow basis-0 self-stretch border-0 bg-transparent p-0 outline-none font-field text-inherit placeholder:text-foreground`；leading / trailing 纯排列，两者都挂 `inline-flex min-h-[var(--height-field)] -my-px shrink-0 items-center`（尾槽再加 `overflow-hidden`）——44px 高的透明槽让搜索图标与 spinner 在行内垂直居中，不落进行高基线；放大镜图标 `size-4`。
3. 列表视口：ListBox 视口叠 `max-h-72 min-h-32 rounded-none border-0 shadow-none p-1`——去框、去投影（面板内零嵌套阴影）、p-1 与面板同内边距节奏。
4. 行（shadcn 同款紧凑扁行）：ListBox 行叠 `min-h-control px-2 py-1.5`——44 控制令牌车道兜行高下限（全端恒定）、无独立圆角（圆角只归面板整体）、无发丝分隔线；高亮只吃 `listBoxOptionActiveClasses`（`data-[highlighted=true]` 一条道，`accent` 底 + 配对前景 `accent-foreground`；指针接管由 ListBox 骨架内建，不写 `hover:` 半边）；图标 `text-inherit`（随行色），标签 `flex-1` 截断（`font-field`）。消费方自填的行内容（搜索结果的标题与面包屑等）同样只许继承行色、不许写死前景色——行在 hover / 键盘高亮时整行转 `accent` 对，写死 `text-foreground` 的行内文字不会跟换，neon 夜档会变成白字压粉底（用户定 2026-12-11）。禁用行按 `data-disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed` 并移除 hover 类；键盘与指针动作由骨架守卫阻断，不用 inert 或 `pointer-events: none`。
5. 分组标题：ListBox 组头叠 `border-b-0 px-2 py-1.5 text-xs text-foreground`——无分隔线、与行同内边距、弱化小字。
6. 快捷键帽：可见线框的提示件——`kbd` 工具类同源引用（schemes/kbd.md 单一正本）；同一字形，读作提示不作控件；移动端（粗指针或窄于 40rem）不显形（kbd.md 提示性键帽车道，键帽元素双隐藏）。
7. 空态：无结果的 `empty` 槽在列表视口内水平垂直居中——`flex min-h-30 items-center justify-center`（视口 `min-h-32` 减 `p-1` 上下 8px 恰好填满）+ `text-sm` + `text-foreground` 弱化文字色；文案由消费方传（如搜索的双语「没有匹配的结果 / No results found」），缺省 "No results"。
8. 对话框根与舞台经 `dialogClassNames.root` / `.stage` 接 Dialog 皮肤（透明画布 + `place-items-center` 居中舞台）。
9. 键盘说明脚注：`classNames.footer` 行，串本皮肤内联自答（提示串归消费方，用户定 2026-12-14：`flex flex-wrap` + `gap-x-3` + 顶部发丝分隔线 `pt-1`，触屏与窄屏整条隐藏），脚注只承载键帽提示；提示行与键帽经 `hint` / `hintKey` 槽逐节点着装——提示行取本皮肤内联行串（`items-center gap-x-2 text-xs text-foreground`）、键帽取本皮肤内联配色 `kbd bg-muted text-muted-foreground`，键帽（`↑` `↓` `↵` `esc`，均在脚注）走 `kbd` 工具类同源配方。
10. 面板与面板内默认组件一律 `background`（用户定 2026-11-26）：面板沿用 Dialog 的 background 底；输入行、列表视口与条目透明融进面板，读面板继承的前景色，不铺 `muted`；面板内自带面的件才挂 `bg-muted` 配 `muted-foreground`。
11. 专属令牌：无。
