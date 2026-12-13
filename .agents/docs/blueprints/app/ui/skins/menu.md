# Menu 皮肤（app/ui/skins/menu.tsx）

做什么：Menu 皮肤——裸列表；组内条目之间不画线（用户定 2026-12-06：分隔线只画在组边界，同组无线、跨组有线才可区分层级）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [menu](../components/menu.md) — 使用其 `Menu`、`MenuProps`
- [popover](./popover.md) — 使用其 `popoverWidthClasses`

## 步骤

1. 根与条目：裸列表；组内条目之间不画线（用户定 2026-12-06：分隔线只画在组边界，同组无线、跨组有线才可区分层级）。
2. 组标签：底色条——`px-3 py-snug` 与行同高 + `text-sm leading-5` 与行同节奏 + `control-label`（label 比交互正文大） + `foreground` 文字色；非首个组标签（`not-first`）上挂 `border-t-hair`（`border-border`）作为组间分隔线，首组无线、末组不拖尾线（条底色方案自答）。
3. 行（`itemButton`，经公开 `itemClassName` 挂载）：整宽左对齐，`px-3 py-snug` + `text-sm` + 常规字重（组眉字重比正文大，见组标签）；hover 吃 `accent` 背景档（并写它的配对前景 `accent-foreground`）；按下沿共享 `--translate-crush` 压平；激活（`data-[active=true]`）换 `active` 对；带子菜单（`data-[has-sub]`）转两端对齐、不截断、不触发行动作、点击展开子菜单（hover 不是唯一入口），箭头光标态 `data-[has-sub]:cursor-default`；禁用行按 `disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。
4. 子菜单面板：`w-48` 浮层——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距自带圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条）。
5. 子菜单标记：行尾 ChevronRight 右箭头图标，`size-4 shrink-0` + `text-inherit` 文字色（随行读 `foreground`）。
6. 组合导出：`menuClasses` 供 DropdownMenu、ContextMenu 复用；`itemButton` 走 `itemClassName` 通道（非 `classNames` 键），消费方仍获胜。
7. 面板不滚动：菜单一次性全显，不设 max-h 与 overflow-auto；条目过多改用 ListBox（选择列表才配滚动）。
8. 专属令牌：无。
9. 禁用观感：条目钮与根分别选择独立禁用类串，保留布局与边框结构；原生 disabled 与 JavaScript 守卫阻断动作，不使用 inert 或 `pointer-events: none`。
