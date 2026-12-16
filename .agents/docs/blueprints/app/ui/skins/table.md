# Table 皮肤（app/ui/skins/table.tsx）

做什么：Table 皮肤——皮肤导出 `Table` 成品（用户定 2026-12-08 分文件拆分；数据表格皮肤已随模块删除，用户定 2026-12-10），包装 headless Table，注入 `tableClasses`——共享观感正本在本文件，重建的数据表格皮肤以 `tableClasses` 为基叠加数据操作槽；根 div 与卡片容器（用户定 2026-12-01，caption 移出卡片）：根 div 只做外层包裹（`w-full min-w-0`），无边框无背景；卡片容器（`frame` 槽）承载 `@container` 容器查询载体 + `overflow-x-auto`（唯一横向滚动容器）+ `overflow-y-hidden`（y 轴不滚）+ `border-control` 边宽档 + `border-frame border-border` 边框 + `accent` 背景色 + `accent-fg` 文字色 + `shadow-surface` 浮起。

## 组合

- [checkbox](./checkbox.md) — 使用其 `checkboxPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [ellipsis](./ellipsis.md) — 使用其 `ellipsisPartClasses`
- [table](../components/table.md) — 使用其 `Table`、`TableClassNames`、`TableProps`

## 步骤

1. 皮肤导出 `Table` 成品（用户定 2026-12-08 分文件拆分；数据表格皮肤已随模块删除，用户定 2026-12-10），包装 headless Table，注入 `tableClasses`——共享观感正本在本文件，重建的数据表格皮肤以 `tableClasses` 为基叠加数据操作槽；根 div 与卡片容器（用户定 2026-12-01，caption 移出卡片）：根 div 只做外层包裹（`w-full min-w-0`），无边框无背景；卡片容器（`frame` 槽）承载 `@container` 容器查询载体 + `overflow-x-auto`（唯一横向滚动容器）+ `overflow-y-hidden`（y 轴不滚）+ `border-control` 边宽档 + `border-frame border-border` 边框 + `accent` 背景色 + `accent-fg` 文字色 + `shadow-surface` 浮起。caption 说明块在卡片边框上方、根 div 内，不进卡片容器；不设根固定最小宽，窄容器由根收缩、列宽总和超出时卡片容器横向滚动；列宽（下限 + px 值 + 头体同数组同宽）由骨架的列宽模型算好内联进 `colgroup` 与两张表，皮肤不掺和。`checkbox` 槽经 `checkboxPartClasses` 整包装（律见 `.agents/docs/blueprints/app/ui/skins/checkbox.md` 第 7 条）——类型上共享，随数据表格重建消费；`ellipsis` 槽同律经 `ellipsisPartClasses` 整包装。
2. 滚动容器分轴：表头 `overflow-hidden`，表体 `min-h` 12.5rem / `max-h` 16rem 档 + `overflow-y-auto` + `overflow-x-clip`（x 裁切不出横向滚动条）——max-h 取 16rem 使「表头 45px + 表体 256px + 舞台上下 32px 内距」合计 333px，塞进文档站 `aspect-video` demo 舞台（约 337px 起档）而不触发舞台滚动，滚动只发生在表格内部；滚动条律（用户定则）：全站滚动条外观由方案全局层统一定义（`schemes.md`「逐案签名」第 5 条）——骨架与皮肤禁止设置任何 scrollbar 样式（禁 `scrollbar-width` / `scrollbar-color` / `::-webkit-scrollbar` 定档、禁 `scrollbar-gutter` 预留、禁隐藏原生滚动条），每套方案各自的滚动条在方案内全局一致且常显可辨；组件只负责滚动分轴结构。表头比表体多出的滚动条轨道位由骨架的列宽模型吸收（表头表格宽度 = 表体内容宽），皮肤不给表头补内距、不加占位元素。
3. 表基：`w-full` + `border-collapse` + `text-sm` + 等宽数字；自带表格重置——reading scope 里的散文表规则（满边框、块外距）会被压制。移动端不换形：列宽按 `span` 权重分配、下限抬到表头自然宽、单元格断词，表格语义原样保留（WCAG 1.4.10 数据表二维滚动豁免），同列对比不丢；筛选面板与排序表头在移动端原样可用（归重建的数据表格皮肤）。
4. 表头：行 `bg-muted` 底 + `text-muted-fg` 文字色 + `border-b-hair` 分隔；头格 `h-control` 高、`px-3`、`text-sm` + `control-label` + `muted-fg` 文字色，对齐随 `data-align`。防溢出结构（表头不折行律，用户定 2026-12-08）：`headContent` 单行 flex 容器（`flex min-w-0 items-center gap-x-1`，右对齐 `data-[align=right]:flex-row-reverse` + `justify-start`、居中 `data-[align=center]:justify-center`），`headLabel` 只承载文案、`min-w-0 truncate`（单行截断，不折行），排序图标 / 拖动手柄 / 筛选钮 `shrink-0` 作兄弟件——文案永不换行，配件永不被文案挤走；列宽下限由骨架测到表头自然宽，窄容器放不下走卡片容器横向滚动；格间最小间距由 `px-3` 内置保证；文案被压缩只在 `maxWidth` / `width` 把列压到自然宽以下时出现（截断为省略号，不折行）。头格操作态（可排序指针 / 排序图标 / 筛选触发钮）当前无人发出，归重建的数据表格皮肤。
5. 行与格：行 `border-b-hair` 分隔（末行无线）+ `text-foreground`，hover 只换 `accent` 背景（并写它的配对前景 `accent-fg`）；格 `h-control`（44px 控件档命中区，可选表格行即交互件）+ `px-3`、对齐随 `data-align`、断词；实际行距 = 44px 行高 + 1px 行分隔，虚拟滚动 `rowHeight` 默认值须与此一致（45）。行点击选中（`data-[selectable]`）`cursor-pointer`——当前无可发出的组件，随数据表格重建；斑马纹 `data-[zebra=odd]:bg-muted` 配 `data-[zebra=odd]:text-muted-fg`，并配 `hover:data-[zebra=odd]:bg-accent hover:data-[zebra=odd]:text-accent-fg` 保 hover 在斑马行照常生效（悬停面整体转 `accent` 对，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「交互态」）；折叠列单元格经 `ellipsis` 槽整包装 `ellipsisPartClasses`——外观归 Ellipsis 皮肤（单行省略、行尾「查看全文」触发钮、浮层全文），表格皮肤不另写折叠串；文字色 / 字号 / 对齐继承单元格（行 hover 的 `accent-fg` 透进正文与触发钮）。
6. 空态：居中 `foreground`。
7. caption 槽（用户定 2026-11-27，2026-12-01 改版）：卡片上方独立说明块——无背景色、`text-center` 居中、`text-sm` + `control-label` label 格式（mono 加粗 + label 字距）+ `foreground` 文字色 + `py-2`；消费方可经 `classNames.caption` 覆写。
8. 专属令牌：无。

批量行已废除：表格不出第二行，选中数回显与批量清空由消费方经 Pagination 的 `summary` 槽承载；复选框经 `checkbox` 槽整包装 Checkbox 零件（`checkboxPartClasses`，见第 5 条）。
