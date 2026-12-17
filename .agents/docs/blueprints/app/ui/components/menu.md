# Menu 骨架（app/ui/components/menu.tsx）

做什么：菜单列表骨架：分组、禁用、子菜单的键盘导航与浮层，开关由外层锚点控制。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [floating-position](../utils/floating-position.md) — 使用其 `showFloatingPanel`、`useFloatingPosition`、`useMergedPanelRef`

## 步骤

### 行为 / 状态

- 导出 `MenuRoot`（`ul role="menu"`）、`MenuItem`（`li role="none"`）、`MenuLabel`（`li role="group"`）、`MenuHeader`（`li role="none"` + `data-menu-header`，非交互）、`MenuSeparator`（`li role="separator"`）、`MenuSubContent`（`div popover="manual"`，right / start / gap 0）与组合 `Menu`；`MenuConfig` 为分组 `{ group?, items }` 或单项 `{ label, icon?, shortcut?, destructive?, disabled?, className?, onClick?, children? }`。
- `header` 非交互（如用户卡片），渲染在所有分组前、不进 `entries`、不参与键盘导航；`group` 缺省的分组只画分割线不画组眉。
- `items` 拍平为 `entries`（entryId `${uid}-{idx}-{childIdx}`，单项固定 `-0`），组标题不进条目；`activeEntry` 记录当前项。
- `autoFocus` 时在 rAF 内聚焦首个非禁用项并 `scrollIntoView({ block: "nearest" })`；焦点移动经 `li[data-entry] > button` 查找。
- 项渲染：`li` 带 `data-entry`、`data-anchor-name="--menu-sub-{entryId}"`；内部 `button role="menuitem"` 带 `disabled`、`data-has-sub`、`data-active`、`data-destructive`，有 children 补 `aria-haspopup="menu"`；按钮内部固定「图标盒（`MenuIcon`，`aria-hidden`）+ 文字（`MenuText`）+ 快捷键（`MenuShortcut`）+ 有 children 时 `aria-hidden` 右箭头（`ChevronRight`）」，分别暴露 `classNames.icon/itemText/shortcut` 槽；`icon` / `shortcut` 缺省不渲染。
- 项键盘：ArrowDown / ArrowUp 在非禁用项间循环；ArrowRight 仅在传入 `onArrowRight` 时触发；ArrowLeft 仅在传入 `onArrowLeft` 时触发；Escape 拦截并 `onEscape`；无 Home / End。
- 鼠标：移入项同步 `activeEntry` 并回调 `onItemMouseEnter`，移出回调 `onItemMouseLeave`；叶子点击先 `mi.onClick` 再 `onSelect`，有 children 的项点击不提交。
- 子菜单：悬停有 children 的项打开（写 `hoverAnchor` / `hoverSubItem` / `subAutoFocus`），悬停无 children 项或移出列表 150ms 后关闭；子面板 pointerenter 清计时，pointerleave 重新计时。
- 子菜单惰性：仅 `hoverSubItem` 存在且 `hoverAnchor` 非空时渲染 `MenuSubContent`，effect 内 `showFloatingPanel` / `hidePopover` 同步，`useFloatingPosition` 锚定；文档 mousedown 落在根列表与子面板外时关闭。
- 子菜单键盘：ArrowRight 打开时 `subAutoFocus=true` 聚焦首项；ArrowLeft 关闭子面板并把焦点还给根项；Escape 关闭子面板再 `onEscape`。
- `onSelect` 经包装先 `closeSub` 再回调；`classNames.root` 与 `className` 合并，`itemButton` 与 `itemClassName`、`mi.className` 合并。
- `itemClassName` 与 `classNames.itemButton` 为 `SlotClassName`，按当前项 disabled 用 `resolveSlotClassName` 解析；`mergeStateSlots` 规则同全库。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：项按钮原生 disabled，鼠标进入、点击与打开子菜单由 JS 守卫阻断，方向键只遍历 enabled entries；皮肤逐项完整替换正常按钮类串，用禁用色与 `cursor-not-allowed` 并移除 hover / active。
- 槽位：`classNames.root/header/separator/item/label/icon/itemText/shortcut/itemButton/sub/chevron`；`styles.item/label/sub`（根 `className` / `style` 直通）。
- 分隔线渲染：`header` 之后、每个分组（有标题或无标题）之前各渲染一条 `MenuSeparator`（`classNames.separator`），首次渲染节点前不画；header 后直接跟散项同样先补一条；组眉与分隔线由骨架渲染，皮肤不自挂组界边框。