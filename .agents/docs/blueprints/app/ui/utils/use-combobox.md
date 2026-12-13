# useCombobox 键盘高亮内核（app/ui/utils/use-combobox.ts）

做什么：输入框驱动的列表导航薄封装——把 `useListBoxNavigation`（components/listbox）的能力接到 `input` 的 `onKeyDown` 上，自身不再实现箭头 / 确认逻辑（用户定 2026-12-12：全库一套内核）。

## 组合

- [listbox](../components/listbox.md) — 使用其 `useListBoxNavigation`

## 步骤
