# CheckListBox 骨架（app/ui/components/check-list-box.tsx）

做什么：行式勾选清单，逐行一个原生复选框（`input[type=checkbox]`）。行为全部来自 [checkbox](./checkbox.md) 的 `CheckboxGroup`：受控 / 非受控 `string[]`、勾选状态、分组条目、表单集成与方向键移焦都归 CheckboxGroup；本文件只做公开名称与类型出口。

## 组合

- [checkbox](./checkbox.md) — 使用其 `CheckboxGroup`、`CheckboxGroupProps`、`CheckboxOptionConfig`、`CheckboxOptionGroup`

## 导出

- `CheckListBox`（转出 `CheckboxGroup` 的渲染）、`CheckListBoxProps`、`CheckListBoxOptionConfig`、`CheckListBoxOptionGroup`