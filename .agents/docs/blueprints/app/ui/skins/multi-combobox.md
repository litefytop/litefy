# MultiCombobox 皮肤（app/ui/skins/multi-combobox.tsx）

做什么：MultiCombobox 皮肤——只出紧凑档（同 FilterCombobox 的先例）：表格筛选面板专用，字段 28px（`h-7`）、无圆角，跟 PanelInput / 紧凑 Input 齐高。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [hint](./hint.md) — 使用其 `hintFooterClasses`、`hintKeyClasses`、`hintRowClasses`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [multi-combobox](../components/multi-combobox.md) — 使用其 `MultiCombobox`、`MultiComboboxProps`

## 步骤

- 只出紧凑档（同 FilterCombobox 的先例）：表格筛选面板专用，字段 28px（`h-7`）、无圆角，跟 PanelInput / 紧凑 Input 齐高。
- 版式（用户定 2026-12-10 体验反馈）：输入在最上、候选居中、已选沉底；候选 `max-h-40`、已选 `max-h-24`，两段各自内滚，面板总高封顶（默认态约 18rem，选满也不随选中数增高）。
- 已选区：表头一行（`Selected (n)` + `Clear` 文字钮）；列表 `border-hair` 收边，行高 28px，值单行截断，移除钮 20px 见方、图标 12px。
- 搜索区：`h-7`、`rounded-none`、`border-hair`、`shadow-frame`、`focus-visible:focus-ring`。
- 候选列表：行高 28px、`data-[highlighted]:bg-accent`；态态一行灰字。
- 键盘提示车道（用户定 2026-12-11）：候选列表与已选区之间的提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`⌫` 配 "Delete"（骨架渲染，缺省英文文案，Command footer 同款惯例，aria-hidden 装饰行）。
- 不用 popover 定位，宽度随宿主；a11y 语义全在骨架里，皮肤只出几何与配色。

### 导出

- `MultiCombobox`（皮肤版）、`multiComboboxClassNames`（供 DataTable 等宿主复用槽位）
