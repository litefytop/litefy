# ContextMenu 皮肤（app/ui/skins/context-menu.tsx）

做什么：ContextMenu 皮肤——面板取 Popover 浮层收窄到菜单档（`w-48` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`，律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），菜单各件（root / item / label / itemButton / sub / chevron）原样接共享 Menu 皮肤——不重述行。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [context-menu](../components/context-menu.md) — 使用其 `ContextMenuHost`、`ContextMenu`、`useContextMenuTrigger`、`ContextMenuClassNames`
- [menu](./menu.md) — 使用其 `menuClasses`、`menuItemButtonClasses`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

1. 组合：面板取 Popover 浮层收窄到菜单档（`w-48` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`，律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），菜单各件（root / item / label / itemButton / sub / chevron）原样接共享 Menu 皮肤——不重述行。
2. `ContextMenu` 原样透传；`ContextMenuHost` 经 `mergeStateSlots` 合并默认类串，`itemButton` 直接复用 `menuItemButtonClasses` 状态解析器，禁用子菜单项与普通项同为 `cursor-not-allowed`，不保留正常态 `data-[has-sub]:cursor-default`；消费方逐件覆盖生效。
3. 专属令牌：无。
