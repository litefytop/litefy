# Pagination 皮肤（app/ui/skins/pagination.tsx）

做什么：Pagination 皮肤——条根（紧凑档，用户定 2026-12-10）：`@container` 查询容器 + 结构车道 `w-full min-w-0`（`container-type: inline-size` 让容器宽度与内容无关，根禁 `w-fit`——`w-fit` 时根宽实测归 0，容器查询永不命中、页码档永不出现在任何浏览器）；`flex flex-wrap items-center gap-x-2 gap-y-2`——根不设 `justify-between` 左右对拆，概要左聚拢（概要与簇的相对位置见第 7 条）；跳页档整条左聚拢不按宿主行宽摊开，页码档页码列两端对齐摊开（用户定 2026-12-11，见第 4 条）。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [pagination](../components/pagination.md) — 使用其 `Pagination`、`PaginationProps`

## 步骤

1. 条根（紧凑档，用户定 2026-12-10）：`@container` 查询容器 + 结构车道 `w-full min-w-0`（`container-type: inline-size` 让容器宽度与内容无关，根禁 `w-fit`——`w-fit` 时根宽实测归 0，容器查询永不命中、页码档永不出现在任何浏览器）；`flex flex-wrap items-center gap-x-2 gap-y-2`——根不设 `justify-between` 左右对拆，概要左聚拢（概要与簇的相对位置见第 7 条）；跳页档整条左聚拢不按宿主行宽摊开，页码档页码列两端对齐摊开（用户定 2026-12-11，见第 4 条）。根上经 field 的共享 `compactHeightClasses` 齐压五令牌 `[--height-control:var(--height-compact)] [--height-field:var(--height-compact)] [--width-control:var(--height-compact)] [--size-control:var(--height-compact)] [--min-width-control:var(--height-compact)]`（28px 紧凑档；用户定 2026-12-14 收口为共享串 + 方案令牌 `--height-compact`，不再写字面值）——派生令牌（`--width-control: var(--height-control)` 等）在 `:root` 按主题档求值后整串继承，子树单压 `--height-control` 不会令派生令牌重算（首轮只压 height 实测按钮 44×28 长方形，用户定 2026-12-10 修正），五令牌齐压才得 28px 正方；与数据表筛选面板同律的局部令牌覆写，非 `data-size` 阶梯、不外溢页面。controls 盒 `min-w-0 flex flex-wrap items-center gap-x-2 gap-y-2` 不变；容器比簇窄时钮在簇内换行，既保命中区也不横向溢出。元素查询不到自己，形态类一律写在子件上。
2. 两档形态，由 Tailwind 容器档 `@3xl`（48rem = 768px）裁决，同一时刻只有一档可见（`hidden` 分支不进焦点序与朗读树）：
   - 跳页档 `< @3xl`：翻页簇 `⏮ ‹ [输入] / 总 › ⏭`，首末钮同簇
   - 页码档 `≥ @3xl`：页码簇 `‹ 1 … n … 总 ›`；首末钮与跳页件让位，首页、末页与总页数由页码列首末项承担（首末项恒渲染且可点）
   - 下界口径：最宽页码簇 + 簇间距 + 概要预算 = 标准档 `@3xl`；28px 紧凑档下各簇实测宽度待施工后复测回填（旧 44px 档实测值 283 / 304 / 460 / 768px 随紧凑档作废）
3. 形态类名集中在皮肤常量、按形态分离：首末钮 `@3xl:hidden`、页码列 `hidden @3xl:flex grow justify-between`、跳页输入与总页数 `@3xl:hidden`；概要不带形态类（不定基、不截断）。消费方覆盖同名槽即改写形态，这是唯一的强制手段——组件不设形态 prop。
4. 页码列两端对齐（用户定 2026-12-11）：页码列 `grow justify-between` 撑满 controls 剩余行宽，首页恒靠列首、末页恒靠列尾（首末项恒渲染），中间窗口页码与省略号按剩余空间摊开；`gap-x-2` 保留为拥挤时的最小间距兜底。页码项本身为 text 角色按钮 + `w-control px-0`（28px 紧凑方格命中区，令牌级联所得）+ `tabular-nums` + `text-sm`，hover 随 text 角色加下划线；当前页由 `[aria-current=page]` 直答：文字转 `primary`（品牌文字读 `primary` 深色档，亮暗档画布可读，用户定 2026-12-05）+ 最重字重（`font-strong`）+ 下划线，不改背景色；动效束随按钮档。
5. 跳页档翻页钮（nav 与首末钮）：text 角色按钮 + `w-control`（28px 方格，图标居中由 `pure-icon` utility 作答，骨架钩子只发射属性）+ `text-sm`；禁用极由骨架 `disabled` 驱动，皮肤整串替换为 `text-disabled-foreground` + `cursor-not-allowed` 并去掉 hover。
6. 省略号：控件方格（`size-control min-w-control`）无按钮框，`foreground` 文字色 + `size-4` 图形——与两侧页码同盒同高；非交互件，无 hover。
7. 概要行：`shrink-0 max-w-full text-sm leading-5 font-field text-foreground`——自然宽占位，左聚拢；页码档页码列 `grow` 撑满行宽时概要独立成行（flex-wrap 换行所得，骨架不感知），概要自身比容器还长时 `max-w-full` 让它折行读完。不设省略号、不挂 `title`：`title` 在触屏与键盘通道都不显示（可操作律第 26 条），不能作为被裁文本的兜底。
8. 跳页输入：`w-11 shrink-0 rounded-sm border-hair border-border bg-background px-1 py-1 text-center text-sm leading-5 tabular-nums text-foreground shadow-frame focus-visible:focus-ring`——输入框铺 `bg-background` 并配 `text-foreground`（控件静置面归 background，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`），高度 4 + 20 + 4 = 28px 与紧凑令牌对齐；总页数读 `foreground`、`whitespace-nowrap tabular-nums`。跳页本质是输入问题，不用 Select / Combobox。
9. 页大小选择器（原生简化，用户定 2026-12-10）：骨架保持原生 `<select>` 不变（键盘行为归 HTML）；皮肤改穿 data-table 面板输入同款（`panelInput` 正本在 `skins/data-table.tsx`，蓝图见 data-table.md）：`h-7 w-auto shrink-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring`——无圆角 + 28px 定高与翻页钮齐平，宽度交给内容与原生箭头（`w-auto` 由浏览器按最长 option 收缩），与数据表筛选面板观感同族。
10. 专属令牌：无（28px 紧凑档为根上局部覆写，不发新令牌）。

（neo 阴影）页码数字盒挂 shadow-frame（背景色同步改 `muted` 承影），minimal 无此工具类不渲染。
