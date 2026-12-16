# CheckListBox 皮肤（app/ui/skins/check-list-box.tsx）

做什么：CheckListBox 皮肤——纯样式层（用户定 2026-12-16：样式复用在皮肤层，逻辑见 [check-list-box 骨架](../components/check-list-box.md)）。行视口借 [listbox](./listbox.md) 皮肤车道承担框与滚动，行内容只注入 checkbox 的 indicator 观感与标签排版，不写任何逻辑。

## 组合

- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxViewportClasses`、`listBoxSizeClasses`、`listBoxPanelRowClasses`、`listBoxItemDisabledClasses`
- [checkbox](./checkbox.md) — 使用其 `checkboxPartClasses`、`checkboxDisabledPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`
- [check-list-box](../components/check-list-box.md) — 使用其 `CheckListBox` 骨架、`CheckListBoxProps`

## 步骤

1. 视口：默认独立形态自带框——`listBoxClasses.viewport` + `listBoxSizeClasses.sm`（宽上限 20rem）+ `focus-visible:focus-ring`；`bare`（默认 false）为真时取 `listBoxViewportClasses` 滚动半不带框，供 Popover / Dialog 宿主内嵌。
2. 行槽：`classNames.item` 走状态函数——禁用行取 `listBoxItemDisabledClasses`，常规行取 `listBoxPanelRowClasses` + `group/check`（给行内指示器提供勾选答案的作用域）。
3. 指示器：复用 `checkboxPartClasses.indicator` 观感，勾选答案经 `group-data-[selected]/check:bg-primary` / `text-primary-fg` 写入；`CheckIcon` 默认 `opacity-0`，由同车道 `group-data-[selected]/check:opacity-100` 显形；禁用行取 `checkboxDisabledPartClasses.indicator`。
4. 标签：`min-w-0 flex-1 truncate`，禁用行补 `text-disabled-fg`。
5. 键盘提示车道：无（用户定 2026-12-11，显形律见 schemes/kbd.md 第 4 条）——键盘交互全部由骨架层提供。
6. 专属令牌：无。

## 导出

- `CheckListBox` 成品皮肤（转出骨架的 `CheckListBoxProps`、`CheckListBoxOptionConfig`、`CheckListBoxOptionGroup` 类型）
