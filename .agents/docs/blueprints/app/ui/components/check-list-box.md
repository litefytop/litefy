# CheckListBox 骨架（app/ui/components/check-list-box.tsx）

做什么：勾选清单骨架（用户定 2026-12-16：逻辑复用在骨架层）——勾选状态机复用 [listbox](./listbox.md) 骨架的 `isSelected` / `onToggleCheck` 语义，受控或非受控的 `string[]` 多选，`Space` / `Enter` 与整行点击都切勾选、面板不关；支持 `{ group, options }` 分组条目。

## 组合

- [listbox](./listbox.md) — 使用其 `ListBox`、`ListBoxProps`

## 步骤

1. 状态机：`value` / `defaultValue` / `onChange`（受控或非受控 `string[]`），`selectedSet` 判定勾选，`toggle` 增删单值；非受控时本地同步、受控时只回调。
2. 装配：`items`（扁平化分组条目，组名经 `getGroup` / `renderGroupHeader` 传骨架）、`isItemDisabled`（清单级 `disabled` ∪ 选项级 `disabled`）、`isSelected`（读 `selectedSet`）、`onToggleCheck`（切 `selectedSet`），全部接入 `ListBox` 骨架。
3. 行内容：`renderItem`（可选，默认渲染 label 文本）——皮肤注入勾选指示器 + 标签样式的挂点；骨架不写任何样式。
4. 键盘与指针：全部来自 [listbox](./listbox.md) 骨架（↑↓ 环绕移高亮、Space / Enter 切勾选、视口独占焦点、落焦默认高亮），本文件不重复实现。

## 导出

- `CheckListBox` 成品骨架、`CheckListBoxProps`、`CheckListBoxOptionConfig`、`CheckListBoxOptionGroup`
