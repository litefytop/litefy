# useMultiCombobox 多值组合框状态原子（app/ui/utils/use-multi-combobox.ts）

做什么：多值组合框的原子逻辑（用户定 2026-12-16：完整件 MultiCombobox 与 DataTableFilter 文字列各用零件围它拼装面板，共享同一份内核，不再有中间件 MultiComboboxPanel）——值状态（受控）+ 关键词 + 高亮 + 候选（静态包含匹配或 fetcher 远程分页）+ 增删清。

## 组合

- [listbox](../components/listbox.md) — 使用其 `useListBoxNavigation`
- [use-remote-pagination](./use-remote-pagination.md) — 使用其 `useRemotePagination`

## 步骤

- 键盘与 ListBox 同一内核（用户定 2026-12-12）：↑↓ 环绕、Enter 选高亮项由 `useListBoxNavigation` 自答，本层只补输入框特有的两件事——空输入 Backspace 删末尾已选、无高亮时 Enter 落自由值。
- 候选：`options` 静态候选（大小写不敏感包含匹配、按 `pageSize` 截断）或 `fetcher({ keyword, page, size })` 远程（走 `useRemotePagination`，`debounceMs` 默认 300、`pageSize` 默认 20）；两种都剔除已选值——已选值不在候选里重复出现。
- 远程候选按需取首页（`loadFirstPage`）：DataTable 会为每个文字列预先渲染面板，挂载即拉全量首页太浪费。
- `add` 去空白、去重、清关键词并重拉远程候选；`remove` / `clear` 直接改受控值。
- 返回 `listId`（React.useId）供候选列表 `aria-controls` / `aria-activedescendant` 接线。

### 导出

- `useMultiCombobox`、`UseMultiComboboxOptions`、`UseMultiComboboxReturn`、`MultiComboboxFetcher`、`MultiComboboxFetcherParams`
