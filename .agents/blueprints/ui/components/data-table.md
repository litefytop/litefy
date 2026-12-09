# DataTable 骨架（app/ui/components/data-table.tsx）

- 职责（用户定 2026-12-08 分文件拆分）：`DataTable`——数据表格成品；复用 `components/table.tsx` 的引擎 `TableGrid` 与共享类型（`TableColumn` / `SortState` / `TableTexts` / `TableClassNames` 等，正本见 table.md），在本文件叠加全部数据操作——表头筛选面板（双页签：排序 / 筛选，枚举列零输入框；用户定 2026-12-09 拆页）、表上工具栏（列显隐 + `toolbarExtra` 槽）、行选择、列拖动、远程模式、移动端自动折叠；DatePicker / Popover / filter-query / ButtonRoot 依赖在本文件引入——Table-only 引入不背这些
- 筛选类型显式声明（用户定 2026-12-10）：`filterType` 无默认值——列不声明 `filterType` 即不可筛（不出筛选触发钮、不出面板、不发 `data-filterable`、不占表头操作位）；`filterable: false` 仍是显式关闭；**可筛列 = 已声明 `filterType` 且 `filterable !== false`**。类型只有 `text` / `enum` / `number` / `date` 四档，面板形态全由它决定，组件不猜、不回落 `text`
- Filter 组件删除（用户定 2026-12-08）：不设独立高级筛选组件；`toolbarExtra` 槽留给消费方自组合（如 FilterCombobox 触发钮）；`FilterRule[]` / `FilterOperator` 契约唯一正本在 `utils/filter-query.ts`。选中数回显与批量操作不归表格——表格不出第二行，消费方经 Pagination 的 `summary` 槽承载

## 结构 / 槽位

- DataTable props（继承 Table 全部 props，另加）：排序 `sort` / `onSortChange`（双模，见行为节）+ `remoteSort`；筛选 `filters` / `defaultFilters` / `onFiltersChange` / `remoteFilters`；列显隐 `visibleColumns` / `defaultVisibleColumns` / `onVisibleColumnsChange`；工具栏 `toolbar` / `toolbarExtra`；行选择 `selectable` / `selected` / `defaultSelected` / `onSelectionChange`；列拖动 `columnDrag` / `columnOrder` / `defaultColumnOrder` / `onColumnsChange` / `dragHandleLabel`；自动折叠 `autoCollapse`；文案 `texts`。列宽三件（`width` / `minWidth` / `maxWidth`）与 `span` 沿用 Table 的列宽模型（见 table.md），本文件不另立分宽逻辑
- 筛选规则契约：`filters?: FilterRule[]`（受控）/ `defaultFilters?: FilterRule[]`（默认 `[]`，非受控）/ `onFiltersChange?(rules: FilterRule[])` 两种模式都回调；规则形状、操作符与 id 与 `utils/filter-query.ts` 完全同源（id `filter-${field}-${operator}`，`field` = `column.key`）——表头面板是规则的唯一内置展示与编辑入口
- 列显隐契约：`visibleColumns?: string[]`（受控）/ `defaultVisibleColumns?: string[]`（默认全部列，非受控）/ `onVisibleColumnsChange?(keys: string[])`；渲染只出可见列（选择列恒在、不参与显隐与顺序数组），colgroup 与列宽数组、`span` 权重分母、下限总和、空态 `colSpan` 全部按可见列计算；列顺序仍归 `columnOrder`（拖动），显隐与排序两态互不写对方
- 工具栏：`toolbar?: boolean`（默认 `false`）开启——根 div 内 caption 之下、卡片容器之上渲染工具栏行（`classNames.toolbar`）：左侧「列筛选」按钮（`classNames.columnsButton`，`texts.columnsLabel` 默认 "Columns"，Popover 展开列显隐面板 `classNames.columnsPanel`——全部列 Checkbox 列表、勾选即回调 `onVisibleColumnsChange`）+ `toolbarExtra?: React.ReactNode` 槽（消费方放 FilterCombobox 触发钮等任意内容，靠右）；`toolbar: false` 时列显隐仍可经 `visibleColumns` 受控使用，只是没有内置入口
- 头格内容顺序：文案 `[data-head-label]` → 排序图标 → 拖动手柄 → 筛选触发钮，四者为骨架 `headContent` 单行容器的兄弟件（骨架正本见 table.md）；文案承担截断，其余三件 `shrink-0`

## 行为 / 状态

- 表头收口（用户定 2026-12-08）：**可筛列头格只渲染筛选触发钮**——排序收进面板排序组，th 不绑点击、不渲染排序图标，头格换行随之消除；**不可筛列且 `sortable`** 保留 th 点击排序与排序图标（唯一表头排序通路，未声明 `filterType` 的列也走这条）；筛选触发钮补发 `data-sorted`（该列排序中）；排序生效列的 th 照旧输出 `aria-sort`
- 排序双模：`sort` 为 `undefined` 时非受控（内部态），`null` 表示无排序；默认 `initialSortDirection=asc`；不可筛列点击表头按 `初始方向 → 反向 → null` 循环，非受控才落内部态，始终回调 `onSortChange(next)`；`SortState.sequence` 存在时点击循环从该态继续（先回 asc / desc 清序列，再 null），排序三态循环不变
- 自定义顺序（Excel 式，用户定 2026-12-09 改拖拽；用户定 2026-12-10 限枚举列）：**仅 `filterType: "enum"` 列提供**——排序页选「自定义顺序」即以候选值全集当前展开顺序（= `options` 声明序）作为 `sequence` 立即生效（无旧序列时=候选原序），下方渲染可拖拽值列表（`sequenceList` 槽 `role=listbox` + 每行 `sequenceRow` 槽 `role=option` `tabIndex=-1` + `dragHandle` 手柄）：指针拖拽行换位（HTML5 DnD，经过行发 `data-drag-over`）；键盘手柄 Enter/Space 拾起（行发 `data-grabbed`）、↑/↓ 与相邻值交换（每步提交重排）、Enter 落下、Escape 取消还原拾起前序列；每步移动即时提交 `sort = { key, direction: "asc", sequence: [...] }`（无本地草稿态）；`SortState.sequence` 存在时本地排序按 `String(row[key])` 在序列中的索引比较，序列外的值排序列末尾并按原值比较（序列内不存在于候选集的值忽略），`sequence` 优先于列 `compare`，无 `sequence` 落回列 `compare` 缺省字段值比较；`compare` 仍是代码通道保留不废
- 自定义序能力声明（用户定 2026-12-09；用户定 2026-12-10 收窄到枚举列）：`column.customSort?: boolean` 只对 `enum` 列有意义——本地模式默认可用（缺省 `true`）；`remoteSort` 开启时仅 `true` 列渲染「自定义顺序」选项（服务端能力声明，服务端不支持即不提供该承诺）；`text` / `number` / `date` 列排序页恒只有升 / 降两项，`customSort: true` 也不出自定义项、不建 `sequence`
- 远程排序开关（用户定 2026-12-09）：`remoteSort?: boolean`（默认 `false`）为真时跳过内置本地排序执行（rows 直接用过滤后数据），排序状态仍经 `sort` / `onSortChange` 管理、顺序由消费方的数据携带——与 `remoteFilters` 对过滤的分担同一模式
- 表头筛选面板（普通筛选内置）：每列一个 Popover 面板（骨架内组合渲染，不外抛），面板宽 18rem 档；双页签切换（用户定 2026-12-09）：页签条 `panelTabs`（`role=tablist`）+ 两枚 `panelTab`（`role=tab`，`data-checked` 选中态）+ 页签体 `panelBody`（`role=tabpanel`，承载节间距）；每列记住上次页签，初开为排序页：
  1. 排序页（排序组 `sortGroup`）：升序 / 降序 / 自定义顺序三选（`role=radiogroup` + `role=radio` 行式按钮 `sortOption`，选中行加粗，选中指示为行首 radio 圆点——皮肤 `before` 伪元素，不用 check 图标，checkbox 行与 radio 行图示分流）；「自定义顺序」仅枚举列且 `customSort` 判定允许时渲染（见能力声明节），其余列只有前两项；选中自定义出可拖拽值列表（见自定义顺序节）；选升 / 降即清 `sequence`；点击即生效，无应用钮
  2. 筛选页：
     a. 值搜索（`valueSearch` 节 + 裸 `<input type="search">` 走 `panelInput`）：过滤勾选列表的显示项（只滤显示、不滤数据）；**仅 `text` / `number` / `date` 列渲染——`enum` 列零输入框**（用户定 2026-12-09）
     b. 值勾选列表（`valueList`）：候选值全集——`enum` 列取 `column.options` 声明全集（声明序即列表序，无 options 才从行收集），其余列从该列 `String(row[key] ?? "")` 去重后**按字母序排列**（用户定 2026-12-10；`Intl.Collator` 数字感知，`"2"` 排在 `"10"` 前、日期串仍按时间先后；上限 500 条，取排序后前 500 条防巨表卡顿），被过滤掉的值仍可勾选；列表首行「全选」三态 Checkbox，每行 Checkbox + 值文案（`valueRow`）——行即 Checkbox 原生 label，值文案入 children，点文案即切换（不需先点指示器）；勾选集合非空即写 `is` + string[]，全不选即删该规则——勾选即时生效
     c. 条件区（`conditionRow`）：仅 `filterType: "number"`（大于 / 小于两个裸数字输入，各写 `gt` / `lt` 一条规则，同字段同操作符替换、跨操作符并存）与 `filterType: "date"`（headless DatePicker `mode="range"` 经 `date` 控制槽吃皮肤，写 `between` + `[start, end]`）；`text` / `enum` 无条件区
     d. 底部（`panelFooter`）：「清除」文字钮（`texts.clearColumnText` 默认 "Clear filter"）——删本列全部规则（勾选与条件），不动排序
  - 面板内草稿（数字条件）随外部规则变化在渲染期重置（渲染期调整状态，不走 effect）；输入类条件 Enter / 失焦提交，勾选即点即写
- 筛选触发钮：头格内文案之后渲染 `<span data-column-filter>` 包住的 `<button type="button">`（`ListFilter` 图标，`classNames.filterButton`），`aria-label` 取 `texts.filterColumnLabel`（默认 "Filter column"）+ 列名、`aria-expanded`、`data-open` / `data-filtered`（该列有规则）/ `data-sorted`（该列排序中）；点击 stopPropagation；未声明 `filterType` 或 `filterable: false` 不渲染；面板内控件自然走 Tab，可聚焦元素在既有清单上追加触发钮
- 筛选执行：内置 `applyFilters(rows, rules)`——`utils/filter-query.ts` 纯函数执行器（`is` 任一命中、`gt` / `lt` 数值比较、`between` 字典序区间、规则间 AND）；`remoteFilters?: boolean`（默认 `false`）为真时关内置执行，过滤由消费方经 `onFiltersChange` + 自备 `data` 接管（后端模式，`loading` 语义沿用）
- 排序执行：`remoteSort` 为真时跳过（见远程排序开关）；否则取该列 `compare`，缺省按字段值 `>` 比较，`desc` 交换入参；排序列不在 `columns`（或可见列）中或缺省时不排序；`data` 不被原地修改
- 表头 `th scope="col"`（DataTable 附加输出）：有排序时输出 `aria-sort=ascending|descending`，另带 `data-sorted` / `data-filterable` / `data-filtered`；`data-sortable` 只发在实际可点击排序的表头（不可筛且 `sortable` 的列）——可筛列 `th` 不绑点击，不发 `data-sortable`，避免皮肤画出无响应的指针态；排序图标 `ArrowUpDown` / `ArrowUp` / `ArrowDown` 带 `aria-hidden` 与 `data-active`（仅不可筛列渲染）
- 行选择（`selectable: true` 时启用，默认 `false` 零感知）：
  - 列首注入选择列（内部键 `__selection`，不参与排序、筛选与 `span` 权重分配，固定 44px 方形列；复选框选中态不触发表头点击）
  - `rowKey(row)` 提供选择键；缺省回退 `String(i)`
  - 选中为 `string[]`（选择键集合）：`selected` 受控，或 `defaultSelected`（默认 `[]`）非受控；`onSelectionChange(next)` 两种模式都回调
  - 页内统计：`data` 全键中命中数 `selectedOnPage`；`allSelected` 要求本页非空且全中，`someSelected` 为部分命中
  - 表头 `Checkbox`：`checked = allSelected || someSelected`，部分命中以 `indicator={<Minus />}` 三态；`aria-label` 取 `selectAllLabel`（默认 "Select all on this page"）
  - 行 `Checkbox`：`checked` 取集合命中，`aria-label` 取 `rowLabel`（默认 "Select this row"）
  - 全选切换：页键集合与选中集合均按 `Set` 判重；已全选则从值中剔除本页键（跨页选择保留），否则追加本页未选键；单行切换命中即剔除、否则追加；批量切换保持 O(n)
  - `loading` 只影响空态文案，不接管选择
- 文案：`texts` 对象（英文缺省）——`filterColumnLabel`（"Filter column"）、`clearColumnText`（"Clear filter"）、`columnsLabel`（"Columns"）、`sortTabText`（"Sort"）、`filterTabText`（"Filter"）、`sortAscendingText`（"Sort ascending"）、`sortDescendingText`（"Sort descending"）、`customOrderText`（"Custom order"）、`sequenceHandleText`（"Reorder value"）、`searchValuesText`（"Search values"）、`selectAllValuesText`（"(Select All)"）、`selectAllLabel`（"Select all on this page"）、`rowLabel`（"Select this row"）
- 禁用与键盘：不可筛列排序只绑 `<th>` onClick（`th` 不可聚焦）；筛选触发钮是独立 `<button>`，点击 stopPropagation；列拖动与自定义序值的键盘通路由各自拖动手柄承担（见上）；可聚焦元素为行选择复选框、列拖动手柄、筛选触发钮、自定义序行手柄与消费方经 `render` / `header` 渲染者
- 行点击选中（`selectable: true` 时）：行 `<tr>` onClick 触发 `toggleRow`，复选框仍是键盘与指针的显式通路；两类点击不转选中——事件目标在选择列单元格内，或目标处于交互元素（`button` / `a` / `input` / `select` / `textarea` / `label` / `[role="button"]`）及 `[data-no-row-select]` 标记者内；行带 `data-selectable` 供皮肤定指针样式
- 列拖动：`columnDrag?: boolean`（默认 `false`）、`columnOrder?: string[]`（受控）/ `defaultColumnOrder?: string[]`（默认 `[]` 非受控）/ `onColumnsChange?(keys: string[])`、`dragHandleLabel?: string`（默认 "Reorder column"）：
  - 顺序状态存业务列 key 数组，未知 key 按原相对顺序补尾；选择列恒居首位且不可拖、不入 order；隐藏列不入 order 计算、恢复显示回原相对位置
  - 指针通路：可拖列 `<th draggable>` 走 HTML5 DnD，骨架内管 dragStart / dragOver / drop，拖动经过列发 `data-drag-over`，落下即提交新序并回调
  - 键盘通路：`headContent` 内渲染拖动手柄 `<button type="button" aria-label={dragHandleLabel} aria-pressed={拾起}>`（`GripVertical` 图标，点击 stopPropagation）；Enter / Space 拾起（`data-grabbed`），← / → 与相邻列交换顺序（每步回调），Enter 落下提交，Escape 取消并还原拾起前顺序
  - 新槽位：`classNames.dragHandle`（手柄按钮）
- 移动端自动折叠：`autoCollapse?: boolean`（默认 `true`，仅在非受控、未传 `defaultVisibleColumns` 时生效；受控 `visibleColumns` 不自动折叠）——frame 容器 `ResizeObserver` 测宽，可完整展示列数 = 容器宽内（44px 选择列 + 每列 64px 兜底下限）放得下的前 N 列（至少 1 列），折叠只减列数不改列序；折叠后 frame 带 `data-collapsed`；实际列宽仍走列宽模型（表头自然宽抬下限、`span` 分余量），折叠预算与真实下限有差时由卡片容器横向滚动兜底；操控去向：列筛选钮定在表上方工具栏，折叠剩余宽度由可见列按权重分满，不新增行尾固定列
