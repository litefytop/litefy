# DropdownMenu 皮肤（app/ui/skins/dropdown-menu.tsx）

做什么：DropdownMenu 皮肤——popover 触发钮 + popover 面板收窄到菜单档（`w-48` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`，律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），菜单各件接共享 Menu 皮肤（含 `header/separator/icon/itemText/shortcut` 槽位与 destructive 行）；`itemButton` 复用 `menuItemButtonClasses` 状态解析器，禁用子菜单项不保留正常态 `data-has-sub:cursor-default`，`itemClassName` 仍叠 `menuClasses.itemButton`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [dropdown-menu](../components/dropdown-menu.md) — 使用其 `DropdownMenu`、`DropdownMenuProps`
- [menu](./menu.md) — 使用其 `menuClasses`、`menuItemButtonClasses`
- [popover](./popover.md) — 使用其 `popoverClasses`、`popoverTriggerDisabledClasses`

## 步骤

1. 组合：popover 触发钮 + popover 面板收窄到菜单档（`w-48` + 圆角补偿 `p-[calc(var(--radius-md)/2)]`，律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），菜单各件接共享 Menu 皮肤；`itemButton` 复用 `menuItemButtonClasses` 状态解析器，禁用子菜单项不保留正常态 `data-[has-sub]:cursor-default`，`itemClassName` 仍叠 `menuClasses.itemButton`。
2. 专属令牌：无。
