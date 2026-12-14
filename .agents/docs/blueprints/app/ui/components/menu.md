# Menu 骨架（app/ui/components/menu.tsx）

做什么：菜单列表骨架：分组、禁用、子菜单的键盘导航与浮层，开关由外层锚点控制。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [floating-position](../utils/floating-position.md) — 使用其 `showFloatingPanel`、`useFloatingPosition`、`useMergedPanelRef`

## 步骤

### 行为 / 状态

- 导出 `MenuRoot`（`ul role="menu"`）、`MenuItem`（`li role="none"`）、`MenuLabel`（`li role="group"`）、`MenuHeader`（`li role="none"` + `data-menu-header`，非交互区）、`MenuSeparator`（`li role="separator"`）、`MenuSubContent`（`div popover="manual"`，right/start/gap 0）与组合 `Menu`；`MenuConfig` 为分组 `{ group?, items }` 或单项 `{ label, icon?, shortcut?, destructive?, disabled?, className?, onClick?, children? }`
- `header` 为非交互区（如用户卡片），渲染在所有分组之前、不进 `entries`、不参与键盘导航；`group` 缺省的分组只画分割线不画组眉
- `items` 拍平为 `entries`（entryId `${uid}-{idx}-{childIdx}`，单项固定 `-0`），组标题不进条目；`activeEntry` 记录当前项
- `autoFocus` 时在 rAF 内聚焦首个非禁用项并 `scrollIntoView({ block: "nearest" })`；焦点移动经 `li[data-entry] > button` 查找
- 项渲染：`li` 带 `data-entry`、`data-anchor-name="--menu-sub-{entryId}"`；内部 `button role="menuitem"` 带 `disabled`、`data-has-sub`、`data-active`、`data-destructive`，有 children 时补 `aria-haspopup="menu"`；按钮内部结构固定为「图标盒（`MenuIcon`，`aria-hidden`）+ 文字（`MenuText`）+ 快捷键（`MenuShortcut`）+ 有 children 时的 `aria-hidden` 右箭头（`ChevronRight`）」，图标盒、文字、快捷键分别暴露 `classNames.icon/itemText/shortcut` 槽位供皮肤定档，`icon`/`shortcut` 缺省不渲染对应节点
- 项键盘：ArrowDown/ArrowUp 在非禁用项间循环；ArrowRight 仅在传入 `onArrowRight` 时触发（根列表用它开子菜单并聚焦）；ArrowLeft 仅在传入 `onArrowLeft` 时触发；Escape 拦截并 `onEscape`；无 Home/End 处理
- 鼠标：移入项同步 `activeEntry` 并回调 `onItemMouseEnter`，移出回调 `onItemMouseLeave`；叶子点击先 `mi.onClick` 再 `onSelect`，有 children 的项点击不提交
- 子菜单：悬停有 children 的项打开（写 `hoverAnchor`/`hoverSubItem`/`subAutoFocus`），悬停无 children 项或移出列表 150ms 后关闭；子面板 pointerenter 清计时，pointerleave 重新计时
- 子菜单惰性：仅 `hoverSubItem` 存在且 `hoverAnchor` 非空时渲染 `MenuSubContent`，effect 内 `showFloatingPanel` / `hidePopover` 同步，`useFloatingPosition` 负责锚定；文档 mousedown 落在根列表与子面板外时关闭
- 子菜单键盘：ArrowRight 打开时 `subAutoFocus=true` 聚焦首项；ArrowLeft 关闭子面板并按父 entry 把焦点还给根项；Escape 关闭子面板再 `onEscape`
- `onSelect` 经包装先 `closeSub` 再回调；`classNames.root` 与 `className` 合并，`itemButton` 与 `itemClassName`、`mi.className` 合并
- `itemClassName` 与 `classNames.itemButton` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`），按当前项 disabled 用 `resolveSlotClassName` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：项按钮原生 disabled，鼠标进入、点击与打开子菜单由 JS 守卫阻断，方向键只遍历 enabled entries；皮肤逐项完整替换正常按钮类串，使用禁用色与 `cursor-not-allowed` 并移除 hover/active 类
- 槽位：`classNames.root/header/separator/item/label/icon/itemText/shortcut/itemButton/sub/chevron`；`styles.item/label/sub`（根 `className`/`style` 直通）
- 分隔线渲染：`header` 之后、每个分组（有标题或无标题）之前各渲染一条 `MenuSeparator`（`classNames.separator` 槽位），首次渲染节点之前不画；header 后直接跟散项时同样先补一条分隔线；组眉与分隔线由骨架统一渲染，皮肤不再自挂组界边框
