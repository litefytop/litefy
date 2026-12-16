# Pagination 骨架（app/ui/components/pagination.tsx）

做什么：分页条，AG Grid 同款四区范式（用户定 2026-12-16）：label（页大小标签）→ pagesize select（页大小选择器）→ message（范围摘要）→ actions（动作簇：First / Prev / 跳页输入 / 总页数 / Next / Last）；状态栏（status bar）独立一行在 controls 上方（用户定 2026-12-10）。页码列退出组合件，`PaginationPages` 降级为独立原子件（用户定 2026-12-16）。

## 组合

- [button](./button.md) — 使用其 `Button`、`ButtonRoot`
- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 行为 / 状态

- 原子件：`PaginationRoot`（`nav` + `aria-label="pagination"`）、`PaginationFirst` / `PaginationPrev` / `PaginationNext` / `PaginationLast`（`type=button`，固定 `aria-label` 依次 First page / Previous page / Next page / Last page，复用原子 `Button`——图标 ChevronsLeft / ChevronLeft / ChevronRight / ChevronsRight 走 `icon` 槽发射 `data-pure-icon`，其余 Button props 透传）、`PaginationEllipsis`（`span` + `MoreHorizontal`，图标 `aria-hidden`）、`PaginationSummary`（`span`）
- `PaginationPages`（独立原子件，用户定 2026-12-16 起不再进组合件）：`page` / `totalPages` 必传、`siblingCount = 1`；页位上限 `2 × siblingCount + 5`，总页数不超则全列，否则列首页 + 窗口 `[max(2, page − s) .. min(totalPages − 1, page + s)]` + 末页，缺口各插一个 ellipsis；页码按钮以 `aria-current="page"` 标当前页，点击回调 `onPageChange(page)`
- 跳页输入：`input type=text` + `inputMode=numeric` + `aria-label="Go to page, 1 to N"`；Enter / 失焦提交并钳制 `1..totalPages`，非法值回退当前页；本地草稿态随 `page` 外部变化重置
- 状态栏（用户定 2026-12-10，AG Grid 同款）：`statusBar`（`React.ReactNode`，给了才渲染）独立一行渲染在 controls 上方——总行数 / 已选数 / 过滤数等表级统计由消费方拼装（节点槽，骨架不发文案），行容器挂 `classNames.statusBar` 与 `role="status"`（内容变化屏幕阅读器播报）
- 四区范式（用户定 2026-12-16，AG Grid 同款），controls 内依次：
  - label：`pageSizeLabel`（`React.ReactNode`，缺省 `"Page size"`），`pageSizeOptions` 非空才渲染；`<label htmlFor>` 经 `useId` 关联选择器；传 `null` 显式关闭可见标签，选择器回落 `aria-label="Page size"`
  - pagesize select（用户定 2026-12-10 同前）：`pageSizeOptions`（非空数组）+ `pageSize`（受控值）+ `onPageSizeChange(size)`——`pageSizeOptions` 给了才渲染 `<select>`（`pageSize` 槽），换档只回调 `onPageSizeChange`，页码与数据重置由消费方裁决（骨架不联动 `page`、不发总行数文案）
  - message + actions 车道（用户定 2026-12-16）：`body` 容器（`classNames.body`）包住 `summary`（`PaginationSummary` span）与动作簇容器（`classNames.actions`），message 与 actions 永不拆行——桌面与 label / select 同一行，窄容器整车道换行成第二行；actions 内依次 First、Prev、跳页输入、总页数（`/ totalPages`）、Next、Last——AG Grid `|« ‹ Page N of M › »|` 的对位
- 页码列退出组合件（用户定 2026-12-16）：AG Grid 范式无页码列，宽窄两档形态随之取消，组合件不再消费 `siblingCount` 与 `classNames.pages/page/ellipsis`；需要页码列的消费方自组 `PaginationPages` 原子件
- 组合 `Pagination`：单套 DOM，DOM 顺序即朗读与 Tab 顺序——状态栏（`statusBar != null` 才渲染）→ controls 内 label、pagesize select、body 车道（summary + actions）；单行还是两行由皮肤换行裁决，骨架不感知宽度、不裁剪 message，骨架不发 `title`（触屏与键盘通道都不显示 `title`，被裁文本要兜底得靠可见展开或折行，见可操作律第 26 条）
- `page ≤ 1` 时 First / Prev 禁用，`page ≥ totalPages` 时 Next / Last 禁用；First / Last 跳 `1` / `totalPages`，Prev / Next 各 ±1
- 无键盘与焦点逻辑，全部落在 Button、跳页输入与页大小 `<select>`（原生件，键盘行为归 HTML）
- 槽位：`PaginationPages` 为 `classNames.page/ellipsis` 与同名 `styles`；`Pagination` 为 `classNames.statusBar/pageSizeLabel/pageSize/body/summary/controls/actions/nav/boundary/pageInput/pageTotal` 与同名 `styles`——`statusBar` 给独立状态栏行，`pageSizeLabel` 给页大小标签，`pageSize` 给页大小选择器，`body` 给 message + actions 车道，`summary` 给 message 区，`actions` 给动作簇容器，`nav` 只给 Prev / Next，`boundary` 只给 First / Last，`pageInput` 给跳页输入、`pageTotal` 给总页数
- `nav` 与 `boundary` 为 `SlotClassName`，四个导航原子件的 `className` 同为 `SlotClassName`，原子件用 `resolveSlotClassName` 按 `Boolean(disabled)` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：`disabled` 由骨架发，皮肤按各钮状态完整替换类串，保留纯图标几何并移除 hover/active 类
