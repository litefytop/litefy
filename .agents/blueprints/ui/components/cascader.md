# Cascader 骨架（app/ui/components/cascader.tsx）

- 职责：面包屑触发 + 多级面板下钻的级联选择器。

## 行为 / 状态

- 数据模型 `CascaderNode`（`value`/`label`/`children`），`tree` 为根级数组；`placeholder` 默认 `"Select your location"`，path 为空时渲染为触发钮
- 状态：`openLevel`（当前展开层级，`null` 全关）、`path`（下钻节点路径）、`selected`（末级选中节点）
- `levels = [tree, ...path 各节点 children]`，每级渲染一个 `PopoverContent`（依赖 ./popover）内嵌 `ListBox`（依赖 ./listbox）：`getKey` 用 `node.value`、`onSelect` 走 `handleSelect`、`classNames.list` 透传
- `handleSelect`：有 `children` 则 `path` 追加该节点并 `openLevel = path.length + 1`（下一级）；叶子则置 `selected` 并关闭面板
- `handleTriggerClick(i)`：`disabled` 时直接返回；否则 `path` 截断到 `i`、清空 `selected`、toggle `openLevel`（再点同层关闭）；`selected` 节点也可点击（索引 `path.length`）回到该级
- `disabled` 组级禁用：根输出 `data-disabled` / `aria-disabled`，不挂 inert；全部触发钮原生禁用，handleTriggerClick 与 handleSelect 由 JS 阻断，panel 仅 `!disabled && openLevel === level` 时展开
- 禁用遵循 `ui/schemes.md`「皮肤行为契约」第 1 条：皮肤用 `mergeSlots` 完整替换 root/trigger 正常类串，保留面包屑布局并显式禁用色与 `cursor-not-allowed`
- 面包屑：`inline-grid`，`gridTemplateColumns: repeat(cols, minmax(64px, 1fr))`，cols = max(1, path.length + (selected ? 1 : 0))——初始态 1 列全宽，选中后按路径级数动态增列，每列最小 64px；`path` 节点间插 `ChevronRight`（`aria-hidden`）分隔；每个触发钮带 `aria-expanded={openLevel === i}`，选中节点触发钮加 `aria-current="step"`；空态在面包屑根输出 `data-placeholder-shown`
- 面板 `onOpenChange(false)` 时统一 `setOpenLevel(null)`
- 锚点：`React.useId` 清洗为 `--cascader-{uid}-root`，根 div 输出 `data-anchor-name`，各级 `PopoverContent` 以 `anchorName` 关联
- 导出 `CascaderTrigger`：纯透传 `<button>`，转发 `ref`（供面板关闭后归还焦点）
- 键盘导航（用户定 2026-12-11）：触发钮 ArrowDown / ArrowUp / Enter / Space 打开当前层级面板（`preventDefault` 防 Enter 误提交表单）；面板内 ↑↓ 移高亮与 Enter / Space 选中由内嵌 ListBox 自答（有 `children` 即进下级，叶子即提交）；面板内 `→` 同 Enter（进下级或提交叶子）、`←` 回上一层级面板（焦点随面板切换）、Esc 关闭当前面板并归还焦点到触发钮、Tab 关闭面板；`disabled` 时键盘整体失效（JS 守卫阻断）
- 面板底部渲染固定键盘提示 footer（aria-hidden 装饰行，语义由真实键行为自答）：键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`←` 配 "Back"、`esc` 配 "Close"（缺省英文文案，Command footer 同款惯例），键帽节点发 `data-hint-key`；外观由皮肤 `footer` / `hint` / `hintKey` 槽着装（skins/hint.md 车道）
- classNames 槽位：root/breadcrumb/trigger/chevron/menu/option/list/footer/hint/hintKey；styles：root/trigger/menu；其余 props 透传根 div
- 图标通道：`chevronNode` 覆盖全部三处 chevron（面包屑分隔、选中节点前分隔、行展开箭头；缺省 `ChevronRight`，契约见 ui/components.md）
