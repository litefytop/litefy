# List 皮肤（app/ui/skins/list.tsx）

做什么：List 皮肤——`List` 与 `listPartClasses`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [list](../components/list.md) — 使用其 `List`、`ListProps`

## 步骤

- 导出：`List` 与 `listPartClasses`。根 `ul` 是结构车道 `w-full min-w-0`；方向由骨架的 `data-layout`（`"row"` / `"card"`）决定，卡面由 `data-surface`（`"group"` / `"card"`）决定，紧凑由 `data-compact`（`"true"` / `"false"`）决定，皮肤只读这三个标记，不自行测量或推断槽位。

1. 根 `ul`：`flex flex-col`；`data-[layout=card]` 时条间 `gap-5`，`data-[layout=row]` 时 `gap-0`。`data-[surface=group]` 把根包成一张白色容器（`rounded-lg` + `bg-background` + `text-foreground` + `border-frame` + `border-border` + `shadow-block` + `p-4`）并把条间 gap 归零，由条自身的发丝分隔承担节奏；`data-[surface=card]` 的根不设背景、边框与阴影，条间节奏由方向的 gap 决定。
2. 条 `li`：类串全部写成 `data-layout` / `data-surface` 变体，不用带变体前缀的 `cardClasses` 拼接（Tailwind 扫描器认不出动态拼出的类名）。方向层只管排布：横排 `flex-row flex-wrap items-start gap-x-3 gap-y-1`，竖排 `flex-col gap-3`。面层只管卡面与内距：`card` 每条自带 `rounded-lg` + `bg-background` + `text-foreground` + `border-frame` + `border-border` + `shadow-block` + `p-4`（与 `cardClasses` 同声，各条独立投影，留白即断开相连，skin-rules 第 18 条）；`group` 用 `px-4 py-3`，非末项挂 `border-b-hair`——紧凑字段行也保留分隔线（用户定 2026-11-30 按 GitHub Releases 截图纠正：发布资产行要有线段分隔，此前「紧凑不带线」的规则作废），整组共用根容器那一张面。静态件禁 hover（skin-rules 第 7 条）。
3. 媒体 `media`：`shrink-0 overflow-hidden`，横排定宽方形（示例值 `size-16` + `rounded-md`），跨文本块多行；竖排改为条头短幅通栏（示例值 `w-full` + `h-24` + `rounded-sm`，固定高度而非宽高比——首屏必须露出条头文字，不能出现「只见大图、不知下方有内容」）；消费方塞进来的图片由媒体盒吃满并 `object-cover`（包装消费方自由内容的后代选择器属 blueprint 第 8 条例外）。媒体缺席时不留空盒。
4. 文本块 `content`：`min-w-0 flex-1 flex flex-col`——横排下右侧文本块内部保持纵向：条头、摘要、字段、脚注与时间依次成行，整体与左侧媒体构成水平排列；竖排下同样是纵向堆叠。`data-[compact=true]` 时改 `flex-row flex-wrap items-baseline justify-between gap-x-3`，让条头靠左、明细区靠右落同一水平流（无媒体时整条即一行，左右对齐供下载列表扫描）。条头值本身可为 `<a>`（下载链接）——下划线由消费方在 `primary.render` 里给出（`underline underline-offset-4`），`List` 不代写链接外观。字段区自身再用 `flex-row flex-wrap` 承接紧凑字段。
5. 元信息 `meta`：`text-xs leading-4`，与条头同处文本块、位于条头之前，只承载分类、日期一类短标注；不靠灰字弱化层级（方案 design.md：muted 面上的文字色统一 `muted-foreground`，禁透明度弱化）。
6. 条头 `heading`：`block min-w-0 text-sm leading-5 control-label`——与 PreviewCard 标题同声（control-label 强调档）；不截断不省略，长标题自然换行。槽位名叫 heading，不与根 `ul` 的原生 `title` 属性混淆。
7. 摘要 `description`：`text-sm leading-5`，位于条头之下、字段行之上，承载 2–3 行说明；自然换行不截断（operable 第 26 条：截断必须有可见替代）。
8. 明细区 `body`：基础 `flex flex-col`；横排 `data-[layout=row]:` 改 `flex-row flex-wrap items-baseline justify-end gap-x-3`，字段横向排布；紧凑态由 `content` 的 `justify-between` 把明细区推到行末（`body` 自身不压 `justify`，保留横排的 `justify-end`），条目即「条头左 / 字段右」两端对齐；竖排维持行式节奏——字段行间由分隔线承担（skin-rules 第 12 条），不插 `gap-y`。
9. 字段行 `field`：基础 `flex items-baseline gap-x-3 py-1`；竖排 `data-[layout=card]:justify-between` + `not-last:border-b-hair`，横排 `data-[layout=row]:gap-x-1` 且无分隔线——标签左、值右同行（对齐表格行的读法）；紧凑态 `data-[compact=true]:gap-x-3` 让标签与值分开读；值自然换行不截断。
10. 字段标签 `fieldLabel`：`shrink-0 text-xs leading-4`——与值的层级差靠字号档，不靠灰字弱化。
11. 字段值 `fieldValue`：`min-w-0 break-words text-right text-sm leading-5`。
12. 脚注 `footer`：`text-xs leading-4`，位于文本块末尾之前，承载阅读量一类补充说明。
13. 时间 `time`：`self-end text-right text-xs leading-4`，恒为文本块最后一项、落在行末（横排右端、竖排卡内右下）；只承载时间。
14. 空态 `empty`：`py-6 text-center text-foreground`——落画布面读画布正文色，与 Table 空态同声。
15. `classNames` 无 `root` 槽——根与 `className` 落同一元素，root 槽冗余，骨架与皮肤均不设。
16. 专属令牌：无。
