# MultiCombobox 骨架（app/ui/components/multi-combobox.tsx）

做什么：MultiCombobox 骨架——职责（用户定 2026-12-10）：内嵌式多值组合框——输入检索候选、选中后落到上方「已选」列表。

## 组合

- [button](./button.md) — 使用其 `ButtonRoot`
- [listbox](./listbox.md) — 使用其 `ListBox`、`useListBoxNavigation`
- [use-remote-pagination](../utils/use-remote-pagination.md) — 使用其 `useRemotePagination`

## 步骤

- 职责（用户定 2026-12-10）：内嵌式多值组合框——输入检索候选、选中后落到上方「已选」列表。不管浮层与确认：宿主（如 DataTable 的筛选面板）用 Popover 包住它，并自行给 Reset / Apply。已选刻意不做内联 chip（用户定 2026-12-10：姓名一类的值很长，横向滚动删尾不便、换行在手机端会撑高面板），改为定高纵向列表、内部滚动。
- 值：`value` / `defaultValue` / `onValueChange(values: string[])`——选中即回调，去重、保加入顺序；`Clear` 清空。
- 候选（用户定 2026-12-10）：`options` 静态候选（大小写不敏感的包含匹配、取前 `pageSize` 条）或 `fetcher({ keyword, page, size })` 远程检索（走 `useRemotePagination`，`debounceMs` 默认 300、`pageSize` 默认 20，滚动到底 `loadMore`）；两者互斥，传 `fetcher` 即走远程。
- 自由值：输入非空、当前无高亮候选时按 Enter 把输入原文作为精确值加入已选——远程没命中但用户知道值（姓名全称）时仍能落值。
- 键盘：↑ / ↓ 经 `useListBoxNavigation`（components/listbox，与 ListBox 同一内核）移高亮（环绕、跳过已选值），Enter 选高亮项，输入为空时 Backspace 删末尾已选；指针由 ListBox 骨架接管同一高亮索引，点行即选中。
- 结构（用户定 2026-12-10 体验反馈：输入常驻、候选紧随、已选沉底）：`root`（纵排）= 搜索区（`input`，`role="combobox"`）→ 候选列表（`list` / `option`，空态 `empty`）→ 键盘提示行（用户定 2026-12-11：`footer` / `hint` / `hintKey` 槽，aria-hidden 装饰行——键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`⌫` 配 "Delete"（缺省英文文案），键帽节点发 `data-hint-key`；提示串由皮肤自答，用户定 2026-12-14）→ 已选区（`selectedHeader`：`selectedTitle` 计数 + `clearButton`；`selectedList` 定高内滚，行 `selectedRow` = `selectedText` 单行截断 + `removeButton`）。候选段与已选段是两个列表、各自滚动：候选是 listbox option（选中即加入），已选行是删除钮，不塞进同一个 listbox——单一 listbox 分组会把「选中」与「删除」两种动作混进同一套高亮 / 键盘语义，分组头也只是视觉分组、管不了两套逻辑。
- 文案：`texts.selectedLabel` 默认 "Selected"、`clearText` "Clear"、`removeLabel` "Remove"、`searchText` "Search values"、`emptyText` "No matches"、`loadingText` "Loading..."。
- a11y：输入 `role="combobox"` / `aria-expanded` / `aria-controls` / `aria-activedescendant`；候选 `role="option"` + `aria-selected` + `data-highlighted`；移除钮 `aria-label` = `${removeLabel} ${value}`。
- 尺寸只由皮肤给紧凑档（字段 28px、无圆角），骨架不写几何。

### 导出

- `MultiCombobox` 成品、`MultiComboboxProps`、`MultiComboboxFetcher`、`MultiComboboxFetcherParams`、`MultiComboboxTexts`
