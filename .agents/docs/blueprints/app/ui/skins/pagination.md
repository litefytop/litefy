# Pagination 皮肤（app/ui/skins/pagination.tsx）

做什么：Pagination 皮肤——条根 `w-full min-w-0` 结构车道 + `flex flex-wrap items-center gap-x-2 gap-y-2`，四区范式（label → pagesize select → message → actions，用户定 2026-12-16）一排铺开、装不下按行换行；页码档退出（用户定 2026-12-16）后容器查询不再参与形态，跳页簇常显。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [pagination](../components/pagination.md) — 使用其 `Pagination`、`PaginationProps`

## 步骤

1. 条根：`flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-2`——整条左聚拢不按宿主行宽摊开（用户定 2026-12-11 同前）；controls 盒同款 `min-w-0 flex flex-wrap items-center gap-x-2 gap-y-2`，容器比簇窄时内容在簇内换行，既保命中区也不横向溢出。页码档退出后 `@container` 与 `@3xl` 形态类全部移除（用户定 2026-12-16）。不覆写任何几何令牌。元素查询不到自己，形态类一律写在子件上。
2. label 区（用户定 2026-12-16）：`shrink-0 whitespace-nowrap text-sm leading-5 text-foreground`——页大小标签与选择器同排，不换行。
3. pagesize select（用户定 2026-12-16 圆角对齐跳页输入）：骨架保持原生 `<select>` 不变（键盘行为归 HTML）；皮肤标准 44px 档：`h-control w-auto shrink-0 rounded-md border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring`——`rounded-md` 与跳页输入同档，宽度交给内容与原生箭头（`w-auto` 由浏览器按最长 option 收缩）。
4. body 车道（用户定 2026-12-16）：`flex grow min-w-0 items-center gap-x-2`——message 与 actions 同车道 `grow` 撑满剩余行宽：桌面整条一行（message 紧跟选择器、actions `ml-auto` 右靠），窄容器整车道换行成第二行，message 与 actions 永不拆行；两行由 flex-wrap 的真实容纳判定决定，不挂容器查询。
5. message 区（用户定 2026-12-16）：`max-w-full shrink-0 text-sm leading-5 font-field text-foreground`——自然宽占位；自身比容器还长时 `max-w-full` 折行读完。不设省略号、不挂 `title`：`title` 在触屏与键盘通道都不显示（可操作律第 26 条），不能作为被裁文本的兜底。
6. actions 区（用户定 2026-12-16）：`ml-auto flex items-center gap-x-2`——动作簇在车道内右靠，与 message 左右分立。簇内依次 First / Prev / 跳页输入 / 总页数 / Next / Last。
7. 翻页钮（nav 与首末钮；首末钮常显，用户定 2026-12-16）：text 角色按钮 + `w-control`（44px 方格，图标居中由 `pure-icon` utility 作答，骨架钩子只发射属性）+ `text-sm`；禁用极由骨架 `disabled` 驱动，皮肤整串替换为 `text-disabled-fg` + `cursor-not-allowed` 并去掉 hover。
8. 跳页输入：`h-control w-14 shrink-0 rounded-md border-hair border-border bg-background px-2 text-center text-sm tabular-nums text-foreground shadow-frame focus-visible:focus-ring`——输入框铺 `bg-background` 并配 `text-foreground`，标准 44px 高、常显；总页数读 `foreground`、`whitespace-nowrap tabular-nums`。跳页本质是输入问题，不用 Select / Combobox。
9. 状态栏（用户定 2026-12-10 同前）：`flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-5 text-foreground`——独占一行、把 controls 挤到下一行，条目间距按状态项分列。
10. 专属令牌：无。
