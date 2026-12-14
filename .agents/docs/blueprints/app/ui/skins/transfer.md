# Transfer 皮肤（app/ui/skins/transfer.tsx）

做什么：Transfer 皮肤——`flex w-full min-w-0 max-w-[40rem] items-center gap-x-3`，`size` 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem / `2xl` 40rem（默认）；左右两栏直接相邻，无中列动作（用户定 2026-12-05，省横向空间），窄容器由面板 `min-w-0` 收缩。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [checkbox](./checkbox.md) — 使用其 `checkboxClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`、`mergeStateSlots`、`SlotState`
- [transfer](../components/transfer.md) — 使用其 `Transfer`、`TransferProps`

## 步骤

1. 根：`flex w-full min-w-0 max-w-[40rem] items-center gap-x-3`，`size` 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem / `2xl` 40rem（默认）；左右两栏直接相邻，无中列动作（用户定 2026-12-05，省横向空间），窄容器由面板 `min-w-0` 收缩。
2. 面板：纵向弹列 `rounded-lg` + `border-frame` 描边 + 底色方案自答 + `shadow-surface` 浮起；头行两端对齐 + `border-b-frame` 下分隔——左侧 `head` 容器 `flex min-w-0 items-center gap-x-2`：首部全选复选框（`selectAll` 槽按面板禁用态中继 Checkbox 零件，label 叠 `min-w-6 shrink-0`——指示框贴左、24px 命中区），其后标题紧跟计数：标题由骨架直渲、皮肤包进自有 span 承担截断（`truncate`，字号字重走头行），缺省 `Source` / `Target` 由皮肤提供；计数 `text-xs` + `foreground` + `shrink-0`；右端移动钮占 header 尾部（当前列无勾选时禁用）；体 `h-64` 滚动 + `p-1`；空态 `foreground`。
   1. 头行与条目左缘对齐（用户定 2026-12-10）：头行 `px-4`、体 `p-1` + 条目 `px-3`——两者离面板边框都是 17px（边框 1 + 内距），全选框指示框与行内指示框同 x；头行 `gap-x-2` 接 24px 槽 → 标题起于 49px，与条目文字起于 49px（指示框 16 + 条目 `gap-x-4`）同轨。计数器随标题。
3. 行：headless 渲染的 Checkbox——皮肤经 `item` 通道中继 Checkbox 零件并叠行 delta（`w-full` + `rounded-sm` + `px-3 py-2` + accent 悬停态悬停（并写它的配对前景 `accent-foreground`））；悬停染色落在 label 行盒上，框不吃行悬停。
4. 移动钮：text 按钮直叠 `move` 槽（用户定 2026-12-05：原 outline 改 text），收进各面板 header 右端（源面板右移、目标面板左移）；皮肤 `move` 槽按 `disabled` 自答完整按钮外观——可用 `cn(buttonVariants.text, "pure-icon")`（`cursor-pointer` + `text-foreground` + hover 下划线），禁用 `cn(buttonVariants.disabledText, "pure-icon")`（`cursor-not-allowed` + `text-disabled-foreground`，仅前景变淡）。**不用 `data-variant` / `pickVariant` 通道**（用户定 2026-12-05 纠正）：transfer 骨架导入的是 headless `Button`（`@/ui/components/button.tsx`），它不消费 `data-variant`、也不跑 skins 层 `pickVariant`；皮肤若只答 `pure-icon` 会把按钮外观与光标全丢（实测 computed cursor 为 `default`）。骨架仍传 `data-variant="text"` 作语义标记，但样式通道在皮肤槽。纯图标态（骨架发 `data-pure-icon`）方型与零内距由 `pure-icon` utility 作答；骨架 `showMoveLabels` 开启时移动钮渲图标 + 可见文字（children 非空，纯图标态自动退出），头行文字档随之变宽、标题保留截断。
5. 键盘提示车道：无（用户定 2026-12-11）——骨架未实现方向键导航，不设提示；后续补导航时按 Select 同款 footer 车道加（显形律见 schemes/kbd.md 第 4 条）。
6. 专属令牌：无。
