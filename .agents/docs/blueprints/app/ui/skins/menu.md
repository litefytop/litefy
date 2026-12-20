# Menu 皮肤（app/ui/skins/menu.tsx）

做什么：Menu 皮肤——裸列表；组内条目之间不画线，分隔线只画在组边界（同组无线、跨组有线）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [menu](../components/menu.md) — 使用其 `Menu`、`MenuProps`
- [popover](./popover.md) — 使用其 `popoverWidthClasses`

## 步骤

1. 根与条目：裸列表；组间分隔线由骨架渲染的 separator 承担（皮肤只给 `border-t-hair` + `border-border`），组内条目之间不画线；组眉不再自挂边框（分隔线归 separator）。
2. 组标签：底色条——`px-3 py-snug` + `text-sm leading-5` + `font-label tracking-label case-label` + `foreground`；首组无线、末组不拖尾线（条底色方案自答）。
3. 行（`itemButton`，经公开 `itemClassName` 挂载）：整宽左对齐，`flex items-center gap-2` + `px-3 py-snug` + `text-sm` + 常规字重；hover 吃 `accent` 背景档并写 `accent-fg`；按下沿共享 `--translate-crush` 压平；激活（`data-active`）换 `active` 对；`data-has-sub` 点击展开子菜单，箭头光标态 `data-has-sub:cursor-default`；禁用行按 `disabled` 选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂 hover / active；destructive 行（`data-destructive`）文字用 `text-destructive-independent`（无配对背景时的文字色走 `-independent` 档，门禁 `scripts/check-text-background` 同律），悬停 / 激活背景仍走 `accent` 对、只覆盖前景色。
4. 行内三件套槽位：图标盒 `icon`——`inline-flex size-4 shrink-0 items-center justify-center` + `[&_svg]:size-full`；文字 `itemText`——`flex-1 min-w-0 truncate`；快捷键 `shortcut`——`shrink-0 text-xs leading-5 text-muted-fg`。
5. header 区：皮肤只给 `p-1`，内容视觉由消费方自带；分界由骨架 separator 承担。
6. 子菜单面板：`w-48` 浮层——`rounded-md` + `border-frame` + `accent` + `shadow-elevated` + `p-[calc(var(--radius-md)/2)]`（见 `schemes.md`「浮层与面板」第 1 条）。
7. 子菜单标记：行尾 ChevronRight，`size-4 shrink-0` + `text-inherit`。
8. 组合导出：`menuClasses` 供 DropdownMenu、ContextMenu 复用；`itemButton` 走 `itemClassName` 通道（非 `classNames` 键）。
9. 面板不滚动：不设 max-h 与 overflow-auto；条目过多改用 ListBox。
10. 专属令牌：无。
11. 禁用观感：条目钮与根分别选独立禁用类串，保留布局与边框结构；原生 disabled 与 JS 守卫阻断动作，不用 inert 或 `pointer-events: none`。