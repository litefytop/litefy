# Transfer 皮肤（app/ui/skins/transfer.tsx）

做什么：Transfer 皮肤——`flex w-full min-w-0 max-w-[40rem] items-center gap-x-3`，`size` 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem / `2xl` 40rem（默认）；左右两栏直接相邻，无中列动作，窄容器由面板 `min-w-0` 收缩。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [checkbox](./checkbox.md) — 使用其 `checkboxClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`、`SlotState`
- [transfer](../components/transfer.md) — 使用其 `Transfer`、`TransferProps`

## 步骤

1. 根：同「做什么」。
2. 面板：纵向弹列 `rounded-lg` + `border-frame` + 底色方案自答 + `shadow-surface`；头行两端对齐 + `border-b-frame` 下分隔——左侧 `head` 容器 `flex min-w-0 items-center gap-x-2`：首部全选复选框（`selectAll` 槽按面板禁用态中继 Checkbox 零件，label 叠 `min-w-6 shrink-0`），其后标题紧跟计数：标题由骨架直渲、皮肤包进自有 span 承担截断（`truncate`），缺省 `Source` / `Target` 由皮肤提供；计数 `text-xs` + `foreground` + `shrink-0`；右端移动钮占 header 尾部（当前列无勾选时禁用）；体 `h-64` 滚动 + `p-1`；空态 `foreground`。
   1. 头行与条目左缘对齐：头行 `px-4`、体 `p-1` + 条目 `px-3`——两者离面板边框都是 17px；头行 `gap-x-2` 接 24px 槽 → 标题起于 49px，与条目文字同轨。
3. 行：headless 渲染的 Checkbox——皮肤经 `item` 通道中继 Checkbox 零件并叠行 delta（`w-full` + `rounded-sm` + `px-3 py-2` + accent 悬停态悬停并写 `accent-fg`）；悬停染色落 label 行盒。
4. 移动钮：text 按钮直叠 `move` 槽，收进各面板 header 右端（源面板右移、目标面板左移）；皮肤 `move` 槽按 `disabled` 自答完整按钮外观——可用 `cn(buttonVariants.text, "pure-icon")`，禁用 `cn(buttonVariants.disabledText, "pure-icon")`。**不用 `data-variant` / `pickVariant` 通道**：transfer 骨架导入的是 headless `Button`，不消费 `data-variant`；样式通道在皮肤槽。纯图标态由 `pure-icon` utility 作答；`showMoveLabels` 开启时移动钮渲图标 + 文字，纯图标态自动退出。
5. 键盘提示车道：无——骨架未实现方向键导航，不设提示。
6. 专属令牌：无。