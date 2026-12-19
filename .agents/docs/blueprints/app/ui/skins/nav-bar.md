# NavBar 皮肤（app/ui/skins/nav-bar.tsx）

做什么：NavBar 皮肤——**按钮组**：条目格首尾相连（骨架 gap 0），边框分隔线与外框由消费方作答；支持横排（默认）与竖排（`orientation="vertical"`，骨架转列、条目拉伸满宽，不折叠）。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [nav-bar](../components/nav-bar.md) — 使用其 `NavBar`、`NavBarProps`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

1. 语义：同「做什么」。
2. 条目格：**控件高满格**（`h-control`：桌面 36px / 触控 44px）——包裹层 `flex h-control min-w-0 items-center whitespace-nowrap`，子元素（锚 / 钮）经 `[&>*]:flex [&>*]:h-full [&>*]:min-w-0 [&>*]:items-center [&>*]:whitespace-nowrap` 整形撑满整格；行内留白与钮形由消费方 `renderItem` 自带。
3. More 触发钮：**文字按钮**（`buttonVariants.text` + `flex h-control min-w-0 items-center px-3 text-inherit` + `group/more`）——与条目格同高同色，尾随 chevron 槽位；箭头 `shrink-0`，`size` 随字，经 `group-data-[open]/more:rotate-180` 翻转，过渡只作用于 `transform`。
4. 超长折叠：横排保留——溢出条目收进 More 面板（骨架测量逻辑；竖排整列全渲染）。
5. 面板：**菜单形态**——盒配方复用 `popoverClasses.content` + `w-48` + `p-[calc(var(--radius-md)/2)]`（`max-h-96` 滚动），宽度受 320px 与视口边沟封顶。
6. 面板条目：**菜单行形态**——`not-last:border-b-hair` 分隔线、`hover:bg-accent` / `hover:text-accent-fg` 成对悬停态、`active:crush` 按压、`cursor-pointer select-none`；内容经面板条目容器整形撑满整行、文字左对齐（`[&>*]:w-full [&>*]:justify-start`），整行可视区域即点击区；压掉消费方内容的 `hover:underline`（`[&>*]:hover:no-underline`）。
7. 专属令牌：无。