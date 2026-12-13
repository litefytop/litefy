# NavBar 皮肤（app/ui/skins/nav-bar.tsx）

做什么：NavBar 皮肤——条目格首尾相连（骨架 gap 0），边框分隔线与外框由消费方作答；支持横排（默认）与竖排（`orientation="vertical"`，骨架转列、条目拉伸满宽，不折叠）。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [nav-bar](../components/nav-bar.md) — 使用其 `NavBar`、`NavBarProps`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

1. 语义：**按钮组**——条目格首尾相连（骨架 gap 0），边框分隔线与外框由消费方作答；支持横排（默认）与竖排（`orientation="vertical"`，骨架转列、条目拉伸满宽，不折叠）。
2. 条目格：**44px 满格**——包裹层 `flex h-11 min-w-0 items-center whitespace-nowrap`，渲染子元素（锚 / 钮）经 `[&>*]:flex [&>*]:h-full [&>*]:min-w-0 [&>*]:items-center [&>*]:whitespace-nowrap` 整形撑满整格，悬停色带覆盖整个 44px 框而非文字行（用户定 2026-12-07，重做取代旧"whitespace-nowrap 行内条目"构型）；行内留白与钮形仍由消费方 renderItem 自带。
3. More 触发钮：**文字按钮**（`buttonVariants.text` + `flex h-11 min-w-0 items-center px-3 text-inherit` + `group/more`）——与条目格同高（44px）同色，尾随 chevron 槽位；箭头 `shrink-0`，`size` 随字，经 `group-data-[open]/more:rotate-180` 翻转，过渡只作用于 `transform`——不是描边钮；它是下拉菜单的触发器（x 轴自由车道）。
4. 超长折叠：横排保留——溢出条目收进 More 面板（骨架测量逻辑，竖排不折叠、整列全渲染）。
5. 面板：**菜单形态**（第 3 条 x 轴自由车道）——盒配方复用下拉菜单内容盒（`popoverClasses.content`）+ `w-48` + `p-[calc(var(--radius-md)/2)]`（`rounded-md` + `border-frame` + `bg-background` + `shadow-elevated`，`max-h-96` 滚动），宽度受 320px 与视口边沟封顶。
6. 面板条目：**菜单行形态**——`not-last:border-b-hair` 分隔线、`hover:bg-accent` / `hover:text-accent-foreground` 成对悬停态、`active:crush` 按压、`cursor-pointer select-none`；消费方内容经面板条目容器整形撑满整行、文字左对齐（`[&>*]:w-full [&>*]:justify-start`），整行可视区域即消费方链接的点击区；色带悬停与下划线悬停二选一，面板内经整形压掉消费方内容的 `hover:underline`（`[&>*]:hover:no-underline`），行内留白与钮形由消费方 renderItem 自带。
7. 专属令牌：无。
