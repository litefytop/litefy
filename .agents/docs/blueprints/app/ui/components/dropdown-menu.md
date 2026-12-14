# DropdownMenu 骨架（app/ui/components/dropdown-menu.tsx）

做什么：按钮触发 + Menu 浮层的下拉菜单，选择或 Esc 后收起。

## 组合

- [cn](../utils/cn.md) — 使用其 `SlotClassName`
- [menu](./menu.md) — 使用其 `Menu`、`MenuClassNames`、`MenuConfig`、`MenuItemConfig`
- [popover](./popover.md) — 使用其 `Popover`

## 步骤

### 行为 / 状态

- `trigger` 由 `Popover` 渲染为 `Button`（`aria-haspopup` 缺省 "menu"），`alignX` 默认 center 并直接取 Popover 预设（对齐 start/center/end，开口一律向下）；`placement` 可选，透传 Popover 显式覆盖开口方向与对齐（侧向 / 向上开口、matchWidth），给了 `placement` 时其 `side`/`align` 覆盖 `alignX` 的预设；其余 button props 透传触发钮
- `open` 仅内部状态（初始 false），由触发钮点击、外部点击、Esc 与选择项驱动，不对外暴露受控
- 浮层内 `Menu`：`autoFocus={open}` 由 Menu 负责项聚焦；`items`、`header`（透传 Menu 非交互区，如用户卡片）、`itemClassName`、`onSelect` 直通
- `Menu.onSelect` 先回调外部 `onSelect` 再收起；`Menu.onEscape` 收起
- `className` 落触发钮；`classNames.content` 落 Popover 内容；`classNames.menuRoot/header/separator/item/label/icon/itemText/shortcut/sub/chevron` 分别映射 Menu 的同名槽位
- 槽位：`classNames.content/header/separator/item/label/icon/itemText/shortcut/sub/menuRoot/chevron`（触发钮用 `className`，项可另加 `itemClassName`）
- `itemClassName` 与 `classNames.itemButton` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`），由 Menu 按项 disabled 用 `resolveSlotClassName` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：disabled 透传 Popover，触发钮原生禁用且浮层强制关闭，JS 拒绝再次打开；皮肤完整替换触发钮与禁用菜单项类串，使用禁用色与 `cursor-not-allowed`
