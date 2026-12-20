# Table 皮肤（app/ui/skins/table.tsx）

做什么：Table 皮肤——导出 `Table` 成品，包装 headless Table，注入 `tableClasses`——共享观感正本在本文件，数据表格皮肤以 `tableClasses` 为基叠加数据操作槽；根 div 与卡片容器：根 div 只做外层包裹（`w-full min-w-0`），无边框无背景；卡片容器（`frame` 槽）承载 `@container` 容器查询载体 + `overflow-x-auto`（唯一横向滚动容器）+ `overflow-y-hidden` + `border-control` 边宽档 + `border-frame border-border` 边框 + `accent` 背景色 + `accent-fg` 文字色 + `shadow-surface`。

## 组合

- [checkbox](./checkbox.md) — 使用其 `checkboxPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [ellipsis](./ellipsis.md) — 使用其 `ellipsisPartClasses`
- [table](../components/table.md) — 使用其 `Table`、`TableClassNames`、`TableProps`

## 步骤

1. `caption` 说明块在卡片边框上方、根 div 内，不进卡片容器；不设根固定最小宽，窄容器由根收缩、列宽总和超出时卡片容器横向滚动；列宽（下限 + px 值 + 头体同数组同宽）由骨架列宽模型算好内联进 `colgroup` 与两张表，皮肤不掺和。`checkbox` 槽经 `checkboxPartClasses` 整包装（供 ValueRow / DataTable 筛选面板的行复选框）；`selection` 槽为选择列原生复选框类串 `size-4 shrink-0 cursor-pointer accent-primary`（与 CheckListBox 同观感，不套自绘指示器）；`ellipsis` 槽经 `ellipsisPartClasses` 整包装。
2. 滚动容器分轴：表头 `overflow-hidden`，表体 `min-h` 12.5rem / `max-h` `calc(10*(var(--height-control)+var(--border-width-hair)))` + `overflow-y-auto` + `overflow-x-clip`（x 裁切不出横向滚动条）——缺省限高按 10 行算：每行高取 `--height-control`、行分隔取 `--border-width-hair`，随密度与指针档自动变化（标准桌面约 370px、紧凑约 330px、触屏约 450px），与虚拟滚动缺省可见 10 行对齐；消费方传 `bodyHeight` 时由骨架内联 `maxHeight` 覆盖。全站滚动条外观由方案全局层统一定义——骨架与皮肤禁止设置任何 scrollbar 样式（禁 `scrollbar-width` / `scrollbar-color` / `::-webkit-scrollbar` / `scrollbar-gutter` / 隐藏原生滚动条）。表头比表体多出的滚动条轨道位由骨架列宽模型吸收，皮肤不给表头补内距、不加占位元素。
3. 表基：`w-full` + `border-collapse` + `text-sm` + 等宽数字；自带表格重置。移动端不换形：列宽按 `span` 权重分配、下限抬到表头自然宽、单元格断词。
4. 表头：行 `bg-muted` + `text-muted-fg` + `border-b-hair` 分隔；头格 `h-control` 高、`px-3`、`text-sm` + `font-label tracking-label case-label` + `muted-fg`，对齐随 `data-align`。防溢出结构：`headContent` 单行 flex（`flex min-w-0 items-center gap-x-1`，右对齐 `data-[align=right]:flex-row-reverse` + `justify-start`、居中 `data-[align=center]:justify-center`），`headLabel` 只承载文案、`whitespace-nowrap`（单行不折行、不截断，不设 `overflow-hidden` / `text-ellipsis`），排序图标 / 拖动手柄 / 筛选钮 `shrink-0` 作兄弟件——文案永不换行；列宽下限由骨架测到表头自然宽且恒不低于自然宽，窄容器走卡片容器横向滚动，表头不出现省略号。
5. 行与格：行 `border-b-hair` 分隔（末行无线）+ `text-foreground`，hover 换 `accent` 背景并写配对前景 `accent-fg`；格 `h-control` + `px-3`、对齐随 `data-align`、断词；实际行距 = `--height-control` 行高 + `--border-width-hair` 行分隔（标准桌面 36px + 1px、触屏 44px + 1px），虚拟滚动 `rowHeight` 须按实际行距给（缺省 45 对应触屏档）。行点击选中（`data-[selectable]`）`cursor-pointer`；斑马纹 `data-[zebra=odd]:bg-muted` 配 `data-[zebra=odd]:text-muted-fg`，并配 `hover:data-[zebra=odd]:bg-accent hover:data-[zebra=odd]:text-accent-fg`（见 `schemes/elevation.md`「交互态」）；折叠列单元格经 `ellipsis` 槽整包装 `ellipsisPartClasses`（外观归 Ellipsis 皮肤），文字色 / 字号 / 对齐继承单元格。
6. 空态：居中 `foreground`。
7. caption 槽：卡片上方独立说明块——无背景色、`text-center`、`text-sm` + `font-label tracking-label case-label` + `foreground` + `py-2`；消费方可经 `classNames.caption` 覆写。
8. 专属令牌：无。批量行已废除：选中数回显与批量清空由消费方经 Pagination 的 `summary` 槽承载。