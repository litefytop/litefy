# NavBar 骨架（app/ui/components/nav-bar.tsx）

做什么：导航条按钮组：横排条目首尾相连 + 溢出收进 More 下拉菜单；竖排（orientation）整列渲染不折叠；溢出检测与隐藏计数在骨架（行为几何）。

## 组合

- [button](./button.md) — 使用其 `ButtonRoot`
- [floating-position](../utils/floating-position.md) — 使用其 `FloatingPlacement`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`

## 步骤

### 行为 / 状态

- 根 `nav`：flex 行 / 列（`orientation="horizontal" | "vertical"`，默认横排，`data-orientation` 标记）+ gap 0（按钮组语义，分隔线归消费方），条目以 `data-nav-index` 标记，`renderItem` 透传渲染；竖排 `align-items: stretch` 条目拉伸满宽
- 溢出测量（仅横排，竖排直接返回）：每次渲染（先同步 orientation 到 ref，避免渲染期写 ref）与 ResizeObserver 触发——先把根内联临时撑到 `width: 100%` 读一次可用宽（无论根实际样式是撑满还是收缩，都能测出父级让出的整行空间），读完即还原内联宽度；条目 `flex: none` 不收缩、自然宽即可读，按可用宽（扣除 More）从头累计可见数；超出者 `display: none` 并计数到 More 面板；可见数不变则跳过 setState
- `more`：More 触发钮文案，**缺省 `more`**（可传本地化文案如「更多」）；全部可见时隐藏（竖排恒全部可见，触发钮恒隐藏）；样式（文字钮）归皮肤
- 面板：PopoverContent（x 轴自由，placement 默认 bottom-end）——渲染 `items.slice(shown)`，条目为容器 div（`renderItem` 内容由消费方提供，通常是可聚焦链接），容器点击按 `closeOnSelect`（默认 true）关面板；键盘等价路径由内容自带（链接聚焦、Enter 触发 click 冒泡到容器关面板）；`open` / `onOpenChange` 可控
- 槽位：`classNames: root / item / panelItem / more / chevron / panel`；`styles: root / item / panelItem / more / panel`。`item` 只挂行内条目容器，`panelItem` 只挂面板条目容器；内置箭头单独包入 `span[classNames.chevron]`，不占用 `more` 文案槽，也不参与可访问名称。
