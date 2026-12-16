# MultiCombobox 皮肤（app/ui/skins/multi-combobox.tsx）

做什么：MultiCombobox 皮肤——一份槽位词汇表 `multiComboboxClassNames`（用户定 2026-12-16：完整件与零件拼装的宿主——DataTable 文字列、自带浮层的宿主——共享同一副配方；中间件 `MultiComboboxPanel` 已删）+ 皮肤版 `MultiCombobox`（mergeSlots 套配方交给骨架）。

## 组合

- [button](./button.md) — 使用其 `buttonTextFieldClasses`、`buttonTextFaceClasses`、`buttonTextIconFaceClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`
- [multi-combobox](../components/multi-combobox.md) — 使用其 `MultiCombobox`、`MultiComboboxProps`

## 步骤

- 触发器（用户定 2026-12-16）：与 ComboboxField 输入框同源的字段脸普通按钮——`min-h-field` + `rounded-md` + `border-frame border-border` + `shadow-base` + `px-control-x py-2`，`focus-visible:focus-ring`，禁用态 `disabled:opacity-50`；触发器根发 `group`，摘要 span 吃 `summary` 槽（`flex-1 truncate`，`data-[empty]:typo-secondary`），chevron 吃 `group-data-[open]:rotate-180` 翻面。触发钮脸住在配方的 `trigger` 槽——零件拼装的宿主直接把 `multiComboboxClassNames.trigger` 接到自己的 Popover 触发钮上。
- 已选区（用户定 2026-12-16，推翻 12-10 的纵向定高列表）：单行 chip 行横向内滚——`overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`；每行一枚 44px 档小 chip（`h-control max-w-40 shrink-0` + `rounded-sm border-hair border-border bg-background`），值单行截断；表头（计数 + `Clear` 文字钮）保留在上方。
- 浮层：`w-80 max-w-[calc(100vw_-_1rem)]` + 描边 + `bg-popover` + `p-2`，不走 `popoverPanelLayoutClasses`（它的 `:has(ol/ul)` 高亮上限会压面板两段的自定高内滚）。
- 尺寸自答（紧凑档已取消，面板内嵌件按标准 44px 档）：搜索输入 `h-control`（44px）、`rounded-none`、`border-hair`、`shadow-frame`、`focus-visible:focus-ring`；候选行 `min-h-control`（44px）、`px-3 py-1.5`；已选 chip `h-control`（44px）；`Clear` 为 `buttonTextFieldClasses` + `buttonTextFaceClasses` 标准文字钮（44px 高），移除钮为 `buttonTextFieldClasses` + `buttonTextIconFaceClasses` + `pure-icon` 的 44px 方形图标钮（骨架发 `data-pure-icon`）。
- 版式（用户定 2026-12-10 体验反馈）：输入在最上、候选居中、已选沉底；候选视口定高 `h-48`（用户定 2026-12-16，与 Command 面板同决策：内容顶对齐、短列表留白——选中拿走候选、删除还回候选都不改变视口高度，已选 chip 行不位移，连续点击删除不落空），已选区单行横向内滚（高度即 44px chip）。
- 候选列表：行 `data-[highlighted]:bg-accent`（`listBoxOptionActiveClasses` 单源）；空态一行灰字（留在定高视口顶部，下方留白）。
- 键盘提示车道（用户定 2026-12-11；提示串由零件内联自答，用户定 2026-12-14）：候选列表与已选区之间的提示行——`footer` / `hint` / `hintKey` 三槽（footer 顶部发丝分隔、常驻、触屏与窄屏整条隐藏；行串 `items-center gap-x-2 text-xs text-foreground`；键帽配色 `kbd bg-muted text-muted-fg`）；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`⌫` 配 "Delete"。
- a11y 语义全在骨架里，皮肤只出几何与配色。

### 导出

- `MultiCombobox`（皮肤版）、`multiComboboxClassNames`（完整槽位词汇表——含 `trigger` / `summary` / `chevron` / `popover` 槽，供 DataTableFilter 等零件拼装宿主与 demo 复用）
