# Pagination 皮肤（app/ui/skins/pagination.tsx）

做什么：Pagination 皮肤——条根 `w-full min-w-0` 结构车道 + `flex flex-wrap items-center justify-end gap-x-2 gap-y-2`，四区范式（label → pagesize select → message → actions，用户定 2026-12-16）状态栏靠 start、分页控件行整簇靠 end 右对齐（簇内不做左右分推，用户定 2026-12-16），装不下按行换行；整条走 32px 紧凑档（在条根局部覆写五个控件尺寸令牌，不恢复全局紧凑档，用户定 2026-12-16）；跳页簇常显，动作簇只保留前进 / 后退，跳页输入与总页数文本连读为 `x of total`（用户定 2026-12-16）。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [pagination](../components/pagination.md) — 使用其 `Pagination`、`PaginationProps`

## 步骤

1. 条根（用户定 2026-12-16）：`flex w-full min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-2`——通栏承托，分页控件行整簇靠 end 右对齐（`justify-end`；簇内相邻项不左右分推）；同串挂五令牌局部覆写 `[--height-control:2rem] [--height-field:2rem] [--width-control:2rem] [--size-control:2rem] [--min-width-control:2rem]`，让条内全部 `h-control` / `w-control` / `size-control` 落到 32px 紧凑档（与 AG Grid 分页条同密度，全局 44px 档不变；派生令牌在根求值后继承，五枚须齐压）。controls 盒 `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2` 随内容宽度靠 end 排布，label、选择器、message 与 actions 收在同一簇里；容器比簇窄时内容在簇内换行，不横向溢出。页码档退出后 `@container` 与 `@3xl` 形态类全部移除（用户定 2026-12-16）。元素查询不到自己，形态类一律写在子件上。
2. label 区（用户定 2026-12-16）：`shrink-0 whitespace-nowrap text-sm leading-5 text-foreground`——页大小标签与选择器同排，不换行。
3. pagesize select（用户定 2026-12-16）：骨架保持原生 `<select>` 不变（键盘行为归 HTML）；行高随根局部令牌落到 32px：`h-control w-auto shrink-0 rounded-none border-hair border-border bg-background px-2.5 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring`——宽度交给内容与原生箭头（`w-auto` 由浏览器按最长 option 收缩），横向内边距取 10px 与紧凑档相称；圆角走 `rounded-none`，条内控件全部直角（用户定 2026-12-16）。
4. body 车道（用户定 2026-12-16）：`flex min-w-0 items-center gap-x-2`——message 与 actions 同车道紧排不 `grow`：桌面整条簇靠右（message 紧跟选择器、actions 紧接其后），窄容器整车道换行成第二行，message 与 actions 永不拆行；两行由 flex-wrap 的真实容纳判定决定，不挂容器查询。
5. message 区（用户定 2026-12-16）：`max-w-full shrink-0 text-sm leading-5 font-field text-foreground`——自然宽占位；自身比容器还长时 `max-w-full` 折行读完。不设省略号、不挂 `title`：`title` 在触屏与键盘通道都不显示（可操作律第 26 条），不能作为被裁文本的兜底。
6. actions 区（用户定 2026-12-16）：`flex items-center gap-x-1.5`——动作簇紧接 message 随整簇靠 end 排布，不左右分推；簇内间距 6px，小于外部控件间距 8px，读成一簇。簇内依次 Prev / 跳页输入 / 总页数文本（`of N`）/ Next。
7. 翻页钮（nav，用户定 2026-12-16 只保留 Prev / Next）：text 角色按钮（`buttonInlineClasses`，图标 16px 居中由 `pure-icon` utility 作答，骨架钩子只发射属性）+ `h-control w-control` 落到 32px 方格 + `text-sm`；可用档挂 `hover:bg-accent hover:text-accent-fg` 成一枚轻量图标钮（与 AG Grid 分页箭头同层级，不描边不投影）；圆角用 `rounded-none` 压掉 `buttonInlineClasses` 的 `rounded-md`，条内控件全部直角（用户定 2026-12-16）；禁用极由骨架 `disabled` 驱动，皮肤整串替换为 `text-disabled-fg` + `cursor-not-allowed` 并去掉 hover。
8. 跳页与总页数（用户定 2026-12-16）：输入框是紧凑档带边框方形字段——`h-control w-11 shrink-0 rounded-none border-hair border-border bg-background px-1 text-center text-sm leading-5 tabular-nums text-foreground shadow-frame motion-frame focus-visible:focus-ring`，行高随根令牌落到 32px、宽 44px，数字居中，与选择器同直角、同描边、同投影；总页数文本 `shrink-0 whitespace-nowrap text-sm leading-5 tabular-nums text-foreground`，与输入框间距 6px 连读为 `x of total`。跳页本质是输入问题，不用 Select / Combobox。
9. 状态栏（用户定 2026-12-10 同前）：`flex w-full flex-wrap items-center justify-start gap-x-4 gap-y-1 text-sm leading-5 text-foreground`——独占一行、把 controls 挤到下一行，靠 start 从行首排布，条目间距按状态项分列。
10. 专属令牌：无；32px 紧凑档只在条根局部覆写五个控件尺寸令牌，不新增令牌与共享档位。