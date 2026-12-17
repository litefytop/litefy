# NavBar 骨架（app/ui/components/nav-bar.tsx）

做什么：导航条按钮组：横排条目首尾相连 + 溢出收进 More 下拉菜单；竖排整列渲染不折叠；溢出检测与隐藏计数在骨架。

## 组合

- [button](./button.md) — 使用其 `Button`
- [floating-position](../utils/floating-position.md) — 使用其 `FloatingPlacement`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`

## 步骤

### 行为 / 状态

- 根 `nav`：flex 行 / 列（`orientation="horizontal" | "vertical"`，默认横排，`data-orientation`）+ gap 0（按钮组语义，分隔线归消费方），条目以 `data-nav-index` 标记，`renderItem` 透传渲染；竖排 `align-items: stretch` 条目拉伸满宽。
- 溢出测量（仅横排，竖排直接返回）：每次渲染（先同步 orientation 到 ref，避免渲染期写 ref）与 ResizeObserver 触发——先把根内联临时撑到 `width: 100%` 读可用宽，读完还原；条目 `flex: none` 不收缩，按可用宽（扣除 More）从头累计可见数；超出者 `display: none` 并计数到 More 面板；可见数不变跳过 setState。
- `more`：More 触发钮文案，缺省 `more`；全部可见时隐藏（竖排恒隐藏）；样式归皮肤。
- 面板：`PopoverContent`（x 轴自由，placement 默认 bottom-end）渲染 `items.slice(shown)`，条目为容器 div（`renderItem` 内容由消费方提供），容器点击按 `closeOnSelect`（默认 true）关面板；键盘等价路径由内容自带（链接聚焦、Enter 触发 click 冒泡到容器关面板）；`open` / `onOpenChange` 可控。
- 槽位：`classNames: root / item / panelItem / more / chevron / panel`；`styles: root / item / panelItem / more / panel`。`item` 只挂行内条目容器，`panelItem` 只挂面板条目容器；内置箭头单独包入 `span[classNames.chevron]`，不占用 `more` 文案槽，不参与可访问名称。