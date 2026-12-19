# Command 皮肤（app/ui/skins/command.tsx）

做什么：Command 皮肤——触发钮（正常态 outline 按钮 + `rounded-md px-control-x`；禁用态独立禁用变体：`bg-disabled`、`text-disabled-fg`、`cursor-not-allowed`，不挂 hover / active；骨架触发钮不发射 `data-pure-icon`，皮肤不挂 `pure-icon` 类）→ 面板（Dialog 内容卡叠 `w-[min(--spacing(128),calc(100vw_-_--spacing(4)))] max-w-none min-w-0`，保留 Dialog 原生 `rounded-lg` 与 `p-4`；圆角与投影只留面板一层）→ 输入行 → 固定高度列表 → 脚注。

## 组合

- [button](./button.md) — 使用其 `buttonSquareFieldClasses`、`buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`resolveSlotClassName`、`SlotState`
- [command](../components/command.md) — 使用其 `Command`、`CommandProps`
- [dialog](./dialog.md) — 使用其 `dialogPartClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxOptionActiveClasses`

## 步骤

1. 组合自上而下：触发钮 → 面板 → 输入行 → 固定高度列表 → 脚注。面板根 `flex flex-col` 无纵缝。
2. 输入行（去框化一体行）：行容器落 headless Field 的 `field` 槽：`flex w-full min-h-control min-w-0 items-center gap-x-2 px-3`（无框线、无底色、无圆角、无投影、无聚焦环），root `min-w-0 grow basis-0 self-stretch border-0 bg-transparent p-0 outline-none font-field text-inherit placeholder:text-foreground`；leading / trailing 纯排列，两者都挂 `inline-flex min-h-[var(--height-field)] -my-px shrink-0 items-center`（尾槽再加 `overflow-hidden`）；放大镜图标 `size-4`。
3. 列表视口**固定高度**：ListBox 视口叠 `flex h-72 flex-col p-1`——去框、去投影、p-1 与面板同内边距；`flex-col` 让空态垂直居中；内容顶对齐、行多内滚、行少留白。
4. 行（紧凑扁行）：ListBox 行叠 `min-h-control px-2 py-1.5`——44 控制令牌车道兜行高下限、无独立圆角、无发丝分隔线；高亮只吃 `listBoxOptionActiveClasses`（`data-[highlighted=true]` 一条道，`accent` 底 + `accent-fg`；不写 `hover:` 半边）；图标 `text-inherit`，主体列 `itemBody` 接管 `flex-1`（`flex min-w-0 flex-1 flex-col justify-center text-left`），标签 `truncate`（`font-field`）。消费方自填的行内容只许继承行色、不许写死前景色。禁用行按 `data-disabled` 选独立禁用类串，禁用色 + `cursor-not-allowed` 并移除 hover 类；键盘与指针动作由骨架守卫阻断，不用 inert 或 `pointer-events: none`。
5. 双行条目与 meta：`itemBody` 是主体列，label 与 description 各占一行；description `min-w-0 truncate text-xs opacity-80`——只降字号加透明度，不吃写死前景色；meta `shrink-0 text-xs opacity-80` 靠右，排在快捷键帽之前；不传 description 时退化为单行。
6. 分组标题：ListBox 组头叠 `border-b-0 px-2 py-1.5 text-xs text-foreground`。
7. 快捷键帽：`kbd` 工具类同源引用（`schemes/kbd.md` 正本）；移动端（粗指针或窄于 40rem）不显形。
8. 空态：`empty` 槽在固定高度视口内居中——`flex flex-1 items-center justify-center` + `text-sm` + `text-foreground`；文案由消费方传，缺省 "No results"；传 `null` 只是无文案，视口与面板高度保持不变。
9. 对话框根与舞台经 `dialogClassNames.root` / `.stage` 接 Dialog 皮肤。
10. 键盘说明脚注：Command 面板尺寸大、能容下提示行，保留。内容区（视口与脚注的共同祖先）加 `@container` 使其成为查询容器；`classNames.footer` 行本皮肤内联自答——`flex-nowrap`（不换行）+ `@max-[18rem]:hidden`（容器宽度不足一行自然宽度就整条隐藏），`gap-x-3` + 顶部发丝分隔线 `pt-1`，触屏与窄视口整条隐藏，只承载键帽提示；提示行 `hint` 取本皮肤内联 `items-center gap-x-2 whitespace-nowrap text-xs text-foreground`、键帽 `hintKey` 取本皮肤内联 `kbd bg-muted text-muted-fg`，键帽（`↑` `↓` `↵` `esc`）走 `kbd` 工具类配方。`@container` / `@max-[18rem]` 走 Tailwind 4 原生容器查询变体，不新增令牌。
11. 面板与面板内默认组件一律 `background`：面板沿用 Dialog 的 background 底；输入行、列表视口与条目透明融进面板，读面板继承的前景色，不铺 `muted`；面板内自带面的件才挂 `bg-muted` 配 `muted-fg`。
12. 专属令牌：无。