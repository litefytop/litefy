# Pagination 骨架（app/ui/components/pagination.tsx）

做什么：分页条，AG Grid 同款四区范式：label（页大小标签）→ pagesize select → message（范围摘要）→ actions（Prev / 跳页输入 + of 总页数 / Next）；状态栏独立一行在 controls 上方。`PaginationPages` 降级为独立原子件；动作簇只留前进 / 后退，首末页由直接输入页码承担。

## 组合

- [button](./button.md) — 使用其 `Button`
- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 行为 / 状态

- 原子件：`PaginationRoot`（`nav` + `aria-label="pagination"`）、`PaginationPrev` / `PaginationNext`（`type=button`，`aria-label` 依次 Previous page / Next page，复用 `Button`——ChevronLeft / ChevronRight 走 `icon` 槽发射 `data-pure-icon`，其余 Button props 透传）、`PaginationEllipsis`（`span` + `MoreHorizontal`，图标 `aria-hidden`）、`PaginationSummary`（`span`）。
- `PaginationPages`（独立原子件，不进组合件）：`page` / `totalPages` 必传、`siblingCount = 1`；页位上限 `2 × siblingCount + 5`，总页数不超则全列，否则列首页 + 窗口 `[max(2, page − s) .. min(totalPages − 1, page + s)]` + 末页，缺口各插一个 ellipsis；页码钮 `aria-current="page"`，点击回调 `onPageChange(page)`。
- 跳页输入：`input type=text` + `inputMode=numeric` + `aria-label="Go to page, 1 to N"`；Enter / 失焦提交，合法值（整数、位于 `1..totalPages` 且不同于当前页）才回调 `onPageChange`，否则回退当前页；本地草稿随 `page` 外部变化重置。
- 状态栏：`statusBar`（`React.ReactNode`，给了才渲染）独立一行在 controls 上方——统计由消费方拼装；行容器挂 `classNames.statusBar` 与 `role="status"`。
- 四区范式（controls 内依次）：
  - label：`pageSizeLabel`（`React.ReactNode`，缺省 `"Page size"`），`pageSizeOptions` 非空才渲染；`<label htmlFor>` 经 `useId` 关联选择器；传 `null` 关闭可见标签，选择器回落 `aria-label="Page size"`。
  - pagesize select：`pageSizeOptions`（非空数组）+ `pageSize` + `onPageSizeChange(size)`——给了才渲染 `<select>`（`pageSize` 槽），换档只回调 `onPageSizeChange`，页码与数据重置由消费方裁决。
  - message + actions 车道：`body` 容器（`classNames.body`）包 `summary`（`PaginationSummary` span）与动作簇容器（`classNames.actions`），message 与 actions 永不拆行——桌面与 label / select 同行，窄容器整车道换行成第二行；actions 内依次 Prev、跳页输入、总页数文本（`of ${totalPages}`）、Next——输入框与 `of N` 连读为 `x of total`。
- 组合件不消费 `siblingCount` 与 `classNames.pages/page/ellipsis`；需要页码列的消费方自组 `PaginationPages`。
- 组合 `Pagination`：单套 DOM，DOM 顺序即朗读与 Tab 顺序——状态栏（`statusBar != null`）→ controls 内 label、pagesize select、body 车道（summary + actions）；单行还是两行由皮肤换行裁决，骨架不感知宽度、不裁剪 message、不发 `title`。
- `page ≤ 1` 时 Prev 禁用，`page ≥ totalPages` 时 Next 禁用；Prev / Next 各 ±1。
- 无键盘与焦点逻辑，全部落在 Button、跳页输入与原生 `<select>`。
- 槽位：`PaginationPages` 为 `classNames.page/ellipsis` 与同名 `styles`；`Pagination` 为 `classNames.statusBar/pageSizeLabel/pageSize/body/summary/controls/actions/nav/pageInput/pageTotal` 与同名 `styles`。
- `nav` 为 `SlotClassName`，两个导航原子件的 `className` 同为 `SlotClassName`，原子件用 `resolveSlotClassName` 按 `Boolean(disabled)` 解析；`mergeStateSlots` 规则同全库。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：`disabled` 由骨架发，皮肤按各钮状态完整替换类串，保留纯图标几何并移除 hover / active。