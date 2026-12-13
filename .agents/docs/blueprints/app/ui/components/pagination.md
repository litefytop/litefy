# Pagination 骨架（app/ui/components/pagination.tsx）

做什么：分页条：首/上/页码/下/末、跳页输入与摘要的原子件及组合件；AG Grid 式底部——状态栏（status bar）独立一行在 controls 上方（用户定 2026-12-10）。

## 组合

- [button](./button.md) — 使用其 `Button`、`ButtonRoot`
- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 行为 / 状态

- 原子件：`PaginationRoot`（`nav` + `aria-label="pagination"`）、`PaginationFirst` / `PaginationPrev` / `PaginationNext` / `PaginationLast`（`type=button`，固定 `aria-label` 依次 First page / Previous page / Next page / Last page，复用原子 `Button`——图标 ChevronsLeft / ChevronLeft / ChevronRight / ChevronsRight 走 `icon` 槽发射 `data-pure-icon`，其余 Button props 透传）、`PaginationEllipsis`（`span` + `MoreHorizontal`，图标 `aria-hidden`）、`PaginationSummary`（`span`）
- `PaginationPages`：`page` / `totalPages` 必传、`siblingCount = 1`；页位上限 `2 × siblingCount + 5`，总页数不超则全列，否则列首页 + 窗口 `[max(2, page − s) .. min(totalPages − 1, page + s)]` + 末页，缺口各插一个 ellipsis；首末项恒渲染，故页码列自带跳首 / 跳末
- 页码按钮以 `aria-current="page"` 标当前页，点击回调 `onPageChange(page)`
- 跳页输入：`input type=text` + `inputMode=numeric` + `aria-label="Go to page, 1 to N"`；Enter / 失焦提交并钳制 `1..totalPages`，非法值回退当前页；本地草稿态随 `page` 外部变化重置
- 状态栏（用户定 2026-12-10，AG Grid 同款）：`statusBar`（`React.ReactNode`，给了才渲染）独立一行渲染在 controls 上方——总行数 / 已选数 / 过滤数等表级统计由消费方拼装（节点槽，骨架不发文案），行容器挂 `classNames.statusBar` 与 `role="status"`（内容变化屏幕阅读器播报）；选中数回显从 summary 槽迁到这里，summary 保留给内联范围类摘要（如「Showing 1–10 of 1286」），两槽不互斥
- 页大小选择器（用户定 2026-12-10，AG Grid 同款）：`pageSizeOptions`（非空数组）+ `pageSize`（受控值）+ `onPageSizeChange(size)`——`pageSizeOptions` 给了才渲染 `<select>`（`pageSize` 槽，`aria-label="Page size"`，皮肤按 `pageInput` 同款紧凑档着装），位于 controls 最左（页大小 → 摘要 / 导航，AG Grid 排序）；换档只回调 `onPageSizeChange`，页码与数据重置由消费方裁决（骨架不联动 `page`、不发总行数文案——范围摘要归 `summary` / `statusBar`）
- 组合 `Pagination`：单套 DOM，DOM 顺序即朗读与 Tab 顺序 —— 状态栏（`statusBar != null` 才渲染）→ 概要（`summary != null` 才渲染；骨架不发 `title`：触屏与键盘通道都不显示 `title`，被裁文本要兜底得靠可见展开或折行，见可操作律第 26 条）→ controls 内依次页大小选择器、First、Prev、Pages、跳页输入、总页数（`/ totalPages`）、Next、Last；两档形态的显隐由皮肤容器查询给类，单行还是两行由皮肤换行裁决，骨架不感知宽度、不裁剪概要，也不复制第二套按钮
- `page ≤ 1` 时 First / Prev 禁用，`page ≥ totalPages` 时 Next / Last 禁用；First / Last 跳 `1` / `totalPages`，Prev / Next 各 ±1；被 `hidden` 的形态分支不进焦点序
- 无键盘与焦点逻辑，全部落在 Button、跳页输入与页大小 `<select>`（原生件，键盘行为归 HTML）
- 槽位：`PaginationPages` 为 `classNames.page/ellipsis` 与同名 `styles`；`Pagination` 为 `classNames.statusBar/pageSize/controls/nav/boundary/pages/page/ellipsis/summary/pageInput/pageTotal` 与同名 `styles`——`statusBar` 给独立状态栏行，`pageSize` 给页大小选择器，`nav` 只给 Prev / Next，`boundary` 只给 First / Last（两者在页码档分道：页码列出现时首末钮让位），`pageInput` 给跳页输入、`pageTotal` 给总页数
- `nav` 与 `boundary` 为 `SlotClassName`，四个导航原子件的 `className` 同为 `SlotClassName`，原子件用 `resolveSlotClassName` 按 `Boolean(disabled)` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：`disabled` 由骨架发，皮肤按各钮状态完整替换类串，保留纯图标几何并移除 hover/active 类
