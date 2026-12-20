# List 皮肤（app/ui/skins/list.tsx）

做什么：List 皮肤——`List` 与 `listPartClasses`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [list](../components/list.md) — 使用其 `List`、`ListProps`

## 步骤

- 导出 `List` 与 `listPartClasses`。根 `ul` 是结构车道 `w-full min-w-0`；方向由骨架 `data-layout`（`"row"` / `"card"`）决定，卡面 `data-surface`（`"group"` / `"card"`），紧凑 `data-compact`（`"true"` / `"false"`），皮肤只读这三个标记。
1. 根 `ul`：`flex flex-col`；`data-[layout=card]` 时条间 `gap-5`，`data-[layout=row]` 时 `gap-0`。`data-[surface=group]` 把根包成容器（`rounded-lg` + `bg-background` + `text-foreground` + `border-frame` + `border-border` + `shadow-block` + `p-4`）并把条间 gap 归零，由条自身的发丝分隔承担节奏；`data-[surface=card]` 的根不设背景、边框与阴影，条间节奏由方向 gap 决定。
2. 条 `li`：类串全部写成 `data-layout` / `data-surface` 变体（不动态拼类名）。方向层：横排 `flex-row flex-wrap items-start gap-x-3 gap-y-1`，竖排 `flex-col gap-3`。面层：`card` 每条自带 `rounded-lg` + `bg-background` + `text-foreground` + `border-frame` + `border-border` + `shadow-block` + `p-4`；`group` 用 `px-4 py-3`，非末项挂 `border-b-hair`（紧凑字段行也保留分隔线），整组共用根容器那一张面。静态件禁 hover（skin-rules 第 7 条）。
3. 媒体 `media`：`shrink-0 overflow-hidden`，横排定宽方形（示例值 `size-16` + `rounded-md`）；竖排条头短幅通栏（示例值 `w-full` + `h-24` + `rounded-sm`，固定高度而非宽高比）；图片由媒体盒吃满并 `object-cover`。媒体缺席时不留空盒。
4. 文本块 `content`：`min-w-0 flex-1 flex flex-col`——条头、摘要、字段、脚注与时间依次成行。`data-[compact=true]` 时改 `flex-row flex-wrap items-baseline justify-between gap-x-3`（条头靠左、明细区靠右同一水平流）。条头值可为 `<a>`，下划线由消费方在 `primary.render` 里给出（`underline underline-offset-4`）；字段区自身再用 `flex-row flex-wrap` 承接紧凑字段。
5. 元信息 `meta`：`text-xs leading-4`，与条头同处文本块、位于条头之前，只承载分类、日期一类短标注；不靠灰字弱化层级（禁透明度弱化）。
6. 条头 `heading`：`block min-w-0 text-sm leading-5 font-label tracking-label case-label`——不截断不省略，长标题自然换行。
7. 摘要 `description`：`text-sm leading-5`，位于条头之下、字段行之上，承载 2–3 行说明；自然换行不截断。
8. 明细区 `body`：基础 `flex flex-col`；横排 `data-[layout=row]:flex-row flex-wrap items-baseline justify-end gap-x-3`；紧凑态由 `content` 的 `justify-between` 把明细区推到行末（`body` 自身不压 `justify`）；竖排维持行式节奏，不插 `gap-y`。
9. 字段行 `field`：基础 `flex items-baseline gap-x-3 py-1`；竖排 `data-[layout=card]:justify-between` + `not-last:border-b-hair`，横排 `data-[layout=row]:gap-x-1` 且无分隔线；紧凑态 `data-[compact=true]:gap-x-3`；值自然换行不截断。
10. 字段标签 `fieldLabel`：`shrink-0 text-xs leading-4`。
11. 字段值 `fieldValue`：`min-w-0 break-words text-right text-sm leading-5`。
12. 脚注 `footer`：`text-xs leading-4`，位于文本块末尾之前。
13. 时间 `time`：`self-end text-right text-xs leading-4`，恒为文本块最后一项。
14. 空态 `empty`：`py-6 text-center text-foreground`。
15. `classNames` 无 `root` 槽——根与 `className` 落同一元素。
16. 专属令牌：无。