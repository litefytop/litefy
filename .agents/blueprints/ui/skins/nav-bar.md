# NavBar 皮肤（app/ui/skins/nav-bar.tsx）

1. 根：`w-full min-w-0`（跟随父容器并允许收缩，布局与固定间距由骨架内联表达）。
2. 行内条目：`whitespace-nowrap`（消费方 renderItem 自带钮形）。
3. More 触发钮：**文字按钮**（`buttonVariants.text` + `px-3 text-inherit` + `group/more`）+ 尾随 chevron 槽位；`px-3 text-inherit` 与消费方 renderItem 的文字链接（`buttonVariants.text + px-3 text-inherit`）同尺寸同色，保证与行内条目完全一致；箭头 `shrink-0`，`size` 随字，经 `group-data-[open]/more:rotate-180` 翻转，过渡只作用于 `transform`——不是描边钮；它是下拉菜单的触发器（x 轴自由车道）。
4. 面板：**菜单形态**（第 14 条 x 轴自由车道）——盒配方复用下拉菜单内容盒（`popoverClasses.content`）+ `w-48` + `p-[var(--radius-md)]`（`rounded-md` + `border-frame` + `bg-background` + `shadow-elevated`，`max-h-96` 滚动），宽度受 320px 与视口边沟封顶。
5. 面板条目：**菜单行形态**——`not-last:border-b-hair` 分隔线、`hover:bg-accent` / `hover:text-accent-foreground` 成对悬停态、`active:crush` 按压、`cursor-pointer select-none`；消费方内容经面板条目容器整形撑满整行、文字左对齐（`[&>*]:w-full [&>*]:justify-start`），整行可视区域即消费方链接的点击区；色带悬停与下划线悬停二选一，面板内经整形压掉消费方内容的 `hover:underline`（`[&>*]:hover:no-underline`），行内留白与钮形由消费方 renderItem 自带。
6. 专属令牌：无。
