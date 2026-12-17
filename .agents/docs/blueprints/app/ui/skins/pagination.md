# Pagination 皮肤（app/ui/skins/pagination.tsx）

做什么：Pagination 皮肤——条根 `w-full min-w-0` 结构车道 + `flex flex-wrap items-center justify-end gap-x-2 gap-y-2`，四区范式（label → pagesize select → message → actions）状态栏靠 start、分页控件行整簇靠 end 右对齐，装不下按行换行；整条走 32px 紧凑档（条根局部覆写五个控件尺寸令牌，不恢复全局紧凑档）；跳页簇常显，动作簇只保留前进 / 后退，跳页输入与总页数文本连读为 `x of total`。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [pagination](../components/pagination.md) — 使用其 `Pagination`、`PaginationProps`

## 步骤

1. 条根：`flex w-full min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-2`——通栏承托，控件行整簇靠 end（簇内相邻项不左右分推）；同串挂五令牌局部覆写 `[--height-control:2rem] [--height-field:2rem] [--width-control:2rem] [--size-control:2rem] [--min-width-control:2rem]`，条内 `h-control` / `w-control` / `size-control` 落到 32px（派生令牌在根求值后继承，五枚须齐压）。controls 盒 `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2` 随内容宽靠 end 排布；容器更窄时簇内换行，不横向溢出。不使用 `@container` / `@3xl`；形态类写在子件上。
2. label 区：`shrink-0 whitespace-nowrap text-sm leading-5 text-foreground`。
3. pagesize select：骨架保持原生 `<select>`；行高随根局部令牌落 32px：`h-control w-auto shrink-0 rounded-none border-hair border-border bg-background px-2.5 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring`；`w-auto` 由浏览器按最长 option 收缩；条内控件全部直角。
4. body 车道：`flex min-w-0 items-center gap-x-2`——message 与 actions 同车道紧排不 `grow`：桌面整条簇靠右，窄容器整车道换行成第二行，message 与 actions 永不拆行。
5. message 区：`max-w-full shrink-0 text-sm leading-5 font-field text-foreground`——自然宽；自身比容器长时 `max-w-full` 折行读完；不设省略号、不挂 `title`。
6. actions 区：`flex items-center gap-x-1.5`——紧接 message 随整簇靠 end；簇内间距 6px；依次 Prev / 跳页输入 / 总页数文本（`of N`）/ Next。
7. 翻页钮（nav，只保留 Prev / Next）：text 角色按钮（`buttonInlineClasses`，图标 16px 居中由 `pure-icon` utility 作答）+ `h-control w-control` 落 32px 方格 + `text-sm`；可用档挂 `hover:bg-accent hover:text-accent-fg`；`rounded-none` 压掉 `buttonInlineClasses` 的 `rounded-md`；禁用极由骨架 `disabled` 驱动，整串替换为 `text-disabled-fg` + `cursor-not-allowed` 并去掉 hover。
8. 跳页与总页数：跳页输入框 `h-control w-11 shrink-0 rounded-none border-hair border-border bg-background px-1 text-center text-sm leading-5 tabular-nums text-foreground shadow-frame motion-frame focus-visible:focus-ring`（32px 高、44px 宽）；总页数文本 `shrink-0 whitespace-nowrap text-sm leading-5 tabular-nums text-foreground`，与输入框间距 6px 连读为 `x of total`。跳页本质是输入问题，不用 Select / Combobox。
9. 状态栏：`flex w-full flex-wrap items-center justify-start gap-x-4 gap-y-1 text-sm leading-5 text-foreground`——独占一行、把 controls 挤到下一行，靠 start 排布。
10. 专属令牌：无；32px 紧凑档只在条根局部覆写五个控件尺寸令牌，不新增令牌与共享档位。