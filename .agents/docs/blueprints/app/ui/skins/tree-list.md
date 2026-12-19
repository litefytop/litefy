# TreeList 皮肤（app/ui/skins/tree-list.tsx）

做什么：TreeList 皮肤——复用 Tree 皮肤导出的行底座、叶子行、禁用行、分组标签、图标底座与文字截断类串；分组标题无悬停、无折叠图标，叶子行沿用 Tree 的当前项竖条与悬停成对；嵌套分组读 Tree 的列表底座。

## 组合

- [tree-list](../components/tree-list.md) — 使用其 `TreeList`、`TreeListProps`
- [tree](./tree.md) — 复用导出的 `treeListBaseClasses`、`treeRowBoxClasses`、`treeItemRowClasses`、`treeDisabledRowClasses`、`treeRowClassesByState`、`treeLabelRowClasses`、`treeIconBaseClasses`、`treeLabelTextClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`

## 步骤

1. 标题行 `treeListHeadingClasses`：Tree 行底座 `treeRowBoxClasses` + `text-foreground`，无洗层、无悬停；禁用态走 `treeDisabledRowClasses`。
2. 叶子行 `item`：复用 Tree 的 `treeItemRowClasses`（当前项 `text-primary-independent` + 起始竖条、常态悬停 accent 成对），禁用态走 `treeDisabledRowClasses`；两者经 `treeRowClassesByState` 按 `disabled` 选串。
3. 其它槽：`label` 复用 `treeLabelRowClasses`；`group` 与根容器复用 `treeListBaseClasses`；`node` 为 `min-w-0`；`icon` 复用 `treeIconBaseClasses`（无旋转过渡）；`labelText` 复用 `treeLabelTextClasses`。
4. 根 `className` 经 `cn(treeListBaseClasses, className)` 并入默认列表底座。
5. 专属令牌：无。