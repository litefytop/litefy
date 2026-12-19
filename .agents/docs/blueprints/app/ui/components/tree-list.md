# TreeList 骨架（app/ui/components/tree-list.tsx）

做什么：常显层级导航列表骨架——分组标题 + 始终展开的子项 + 可选分隔标签，叶子支持链接与按钮两态、当前项标记与禁用；没有展开状态、没有折叠图标、没有方向键折叠操作。边界：不做折叠/手风琴状态、不做键盘漫游焦点、不做列表容器宽度与滚动。

## 步骤

### 行为 / 状态

1. 导出 `TreeList`、`TreeListProps`、`TreeListConfig`、`TreeListItemConfig`、`TreeListSeparatorConfig`、`isTreeListSeparator`。
2. `TreeListConfig` 是 `TreeListItemConfig | TreeListSeparatorConfig` 的联合；`separator` 节点只读 `label`，渲染为非交互 `<li>` + 标签槽。
3. 节点键：`value`，缺省时按 `${parentKey}#${index}` 生成；分隔节点键用 `String(label)`。
4. 分支节点（带 `children` 且非空）：渲染 `<li>`，行是静态 `<div>`（无按钮 / 无链接 / 无点击），携带 `data-value` 与 `aria-disabled`；其后直接渲染 `<ul>` 分组，子项递归常显，没有 `data-open`、没有过渡容器。
5. 叶子节点：`value` 命中时发 `data-active="true"` 与 `aria-current="page"`（仅链接）；无 `href` 渲染原生 `<button type="button">`，`onClick` 调 `onValueChange?.(value)`；有 `href` 渲染 `<a>`，`navigate` 存在时普通左键点击 `preventDefault()` 后回调 `navigate(href, event)`（带修饰键或非主键放行浏览器默认行为）；禁用节点阻止回调并把 `tabIndex` 置 `-1`，链接不带 `href`。
6. 禁用：`aria-disabled="true"` 写到分组标题与叶子行，状态经 `resolveSlotClassName(classNames?.heading / item, { disabled })` 交给皮肤选串。
7. 槽位：`classNames.heading / item / label / group / node / labelText / icon`；`styles.heading / item / label`；每个标题 / 叶子行 / 标签内联发布 `--litefy-depth`（根 0，每进一层 +1）。
8. 根为普通 `<ul>`（不设 `role="tree"`），透传 `React.ComponentProps<"ul">`（`className` / `children` 除外）。
9. data 属性：分组标题与叶子行 `data-value`、`aria-disabled`；叶子行 `data-active`；链接当前项 `aria-current="page"`。

### 不做

- 展开/收起状态、手风琴、方向键树导航
- 折叠图标与展开过渡
- 选中状态管理（选中哪项归消费方）
- 滚动容器与宽度约束