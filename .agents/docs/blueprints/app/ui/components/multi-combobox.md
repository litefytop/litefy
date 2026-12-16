# MultiCombobox 骨架（app/ui/components/multi-combobox.tsx）

做什么：MultiCombobox 骨架——完整件 + 零件（用户定 2026-12-16：能拆的地方全拆成零件，范式照 ComboboxField / FloatingToc）：多值组合框——输入检索候选、选中后落到「已选」chip 行；状态内核 `useMultiCombobox` 住本文件（用户定 2026-12-16：非通用 hook 不独立建 utils 模块，随归属组件分发），本文件管状态内核 + 拼装与 DOM。

## 组合

- [listbox](./listbox.md) — 使用其 `ListBox` 与 `useListBoxNavigation`（状态内核的键盘接线）
- [use-remote-pagination](../utils/use-remote-pagination.md) — 状态内核用其 `useRemotePagination`（远程候选分页）
- [button](./button.md) — 使用其 `Button`（Clear / 删除钮）
- [listbox](./listbox.md) — 使用其 `ListBox`
- [popover](./popover.md) — 完整件用其 `Popover`、`PopoverAlignX`（`aria-haspopup="dialog"`）
- [icon-chevron-down](../icons/icon-chevron-down.md) — 使用其 `ChevronDownIcon`
- [icon-x](../icons/icon-x.md) — 使用其 `XIcon`
- [floating-position](../utils/floating-position.md) — 使用其 `FloatingPlacement` 类型

## 步骤

- 职责（用户定 2026-12-16 重构，推翻 12-16 前的 `MultiComboboxPanel` 中间件）：触发器子内容零件 Summary / Chevron，面板零件 Root / Search / List / Hints / Selected / Chip；完整件 `MultiCombobox` 自拼面板举起，宿主（DataTableFilter 文字列的 `TextValueEditor`）用同一批零件 + 状态内核自行拼装——中间件消失。
- 触发器（用户定 2026-12-16）：字段脸普通按钮、与 MultiSelect 触发钮同款——摘要 `Selected (n)`（复用 `texts.selectedLabel`），空态 `texts.triggerPlaceholder` + `data-empty`；面板走 `Popover` 组合（不用 ComboboxField：那是单值输入字段的机器），新增 `open` / `defaultOpen` / `onOpenChange`、`alignX`（默认 `start`）、`placement`、`renderTrigger`（自绘触发钮内容）；打开后焦点落到检索输入框（浮层骨架只聚焦面板壳），值状态住触发器层（非受控时）、面板始终受控。
- 值：`value` / `defaultValue` / `onValueChange(values: string[])`——选中即回调，去重、保加入顺序；`Clear` 清空。零件层不持值：`MultiComboboxSelected` / `MultiComboboxChip` 是 props 驱动哑件。
- 候选（用户定 2026-12-10）：`options` 静态候选或 `fetcher({ keyword, page, size })` 远程检索（内核经 `useRemotePagination`，滚动到底 `loadMore`）；零件 `MultiComboboxList` 包 `ListBox`，`onScrollBottom` 由宿主或完整件接 `hasMore` / `loadMore`。
- 自由值：输入非空、当前无高亮候选时按 Enter 把输入原文作为精确值加入已选——远程没命中但用户知道值（姓名全称）时仍能落值。
- 键盘：↑ / ↓ / Enter 由 `useMultiCombobox` 的 `handleKeyDown` 自答（与 ListBox 同一内核），输入为空时 Backspace 删末尾已选；指针由 ListBox 骨架接管同一高亮索引，点行即选中。
- 结构（用户定 2026-12-10 体验反馈：输入常驻、候选紧随、已选沉底）：`root`（纵排）= `searchSection`（`input`，`role="combobox"`）→ 候选列表（`list` / `option`，空态 `empty`，视口定高）→ 键盘提示行（`footer` / `hint` / `hintKey` 槽，aria-hidden 装饰行，提示串由零件内联自答——库内惯例同 FilterCombobox）→ 已选区（`selectedHeader`：`selectedTitle` 计数 + `clearButton`；`selectedList` 单行横向内滚（用户定 2026-12-16，推翻 12-10 的纵向定高列表），行 `selectedRow` = `selectedText` 单行截断 + `removeButton`）。候选段与已选段是两个列表：候选是 listbox option（选中即加入），已选行是删除钮，不塞进同一个 listbox。
- 零件槽位纪律：全部零件吃同一份扁平 `MultiComboboxClassNames` 槽位表（不再有 Panel 类型），各自只取自己渲染的槽；`MultiComboboxStyles` 只给 `root` / `selectedList` / `list` 三槽 style。
- 文案：`texts.selectedLabel` 默认 "Selected"、`clearText` "Clear"、`removeLabel` "Remove"、`searchText` "Search values"、`emptyText` "No matches"、`loadingText` "Loading..."、`triggerPlaceholder` "Select values"（触发器空态占位）。
- a11y：输入 `role="combobox"` / `aria-expanded` / `aria-controls`（经 hook `listId`）/ `aria-activedescendant`；候选 `role="option"` + `aria-selected` + `data-highlighted`；移除钮 `aria-label` = `${removeLabel} ${value}`。
- 尺寸只由皮肤给标准 44px 档，骨架不写几何。

### 导出

- 零件：`MultiComboboxRoot`、`MultiComboboxSearch`、`MultiComboboxList`、`MultiComboboxHints`、`MultiComboboxSelected`、`MultiComboboxChip`、`MultiComboboxSummary`、`MultiComboboxChevron`
- 类型：`MultiComboboxProps`、`MultiComboboxClassNames`、`MultiComboboxTexts`、`MultiComboboxStyles`、`MultiComboboxSearchProps`、`MultiComboboxListProps`、`MultiComboboxFetcher`、`MultiComboboxFetcherParams`（本模块定义）
- 状态内核：`useMultiCombobox`、`UseMultiComboboxOptions`、`UseMultiComboboxReturn`（本模块定义，DataTableFilter 文字列复用）
- 成品：`MultiCombobox`（完整件，零件拼装）
