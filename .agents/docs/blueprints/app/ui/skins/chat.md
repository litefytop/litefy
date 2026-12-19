# Chat 皮肤（app/ui/skins/chat.tsx）

做什么：Chat 皮肤——`group/chat flex w-full min-w-0 max-w-[32rem] flex-col gap-y-4`，`size` 可选 `sm` 20rem / `md` 24rem / `lg` 28rem / `xl` 32rem（默认）；消费者 `className` 与 `classNames.root` 经 `cn` 合并交骨架，其余槽走 `mergeSlots`；列：消息行 `flex gap-x-3`，`data-align=leftRight` 时用户行 `flex-row-reverse`（头像居右、主列右对齐），`leftAlign` 一律左；主列 `flex flex-col gap-y-1 min-w-0 max-w-full`，用户行主列 `items-end`。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`、`buttonVariants`
- [chat](../components/chat.md) — 使用其 `Chat`、`ChatProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 根：同「做什么」所列；`className` / `classNames.root` 经 `cn` 合并，其余槽 `mergeSlots`。
2. 头像：`size-8 shrink-0 rounded-pill overflow-hidden border-hair border-border bg-muted`，`img` 吃满 `size-full object-cover`，首字回落居中 `text-sm`。
3. 头行：`flex items-baseline gap-x-2`，宽度随内容（不撑满主列，用户行随 `items-end` 贴右）；名字 `text-xs leading-4 text-foreground`；时间 `text-xs leading-4 text-muted-fg`，名字次位。
4. 气泡形态由根 `data-mode` 决定：`bubble` 双方带气泡（`bg-muted text-muted-fg`、`rounded-xl` + `px-3 py-2`，用户气泡右下直角 `rounded-br-sm`、助手左下直角 `rounded-bl-sm`）；`noBubble` 双方纯文字（`text-foreground`）；`userBubble` 仅用户带气泡。
5. 内容块：基座 `flex max-w-full flex-col gap-y-2 text-left text-sm leading-5`；气泡由骨架按 (mode, user) 变体选择、逐行只挂选中一枚——`contentBubbleUser`（`rounded-xl rounded-br-sm bg-muted text-muted-fg px-3 py-2`）、`contentBubbleAssistant`（`rounded-xl rounded-bl-sm bg-muted text-muted-fg px-3 py-2`）、`contentPlain`（`text-foreground`）；失败行（`failed` / `cancelled`）由骨架叠 `contentError`（`text-destructive`）。图片 `max-w-64 rounded-lg border-hair border-border`；文件块与 function_call 线框小盒（`border-hair border-border rounded-md px-2 py-1 text-sm`，function_call 加 `font-mono text-xs`）；reasoning 块 `text-sm text-foreground` + 左侧竖线 `border-l-2 border-border pl-2`。
6. 打字点：容器 `typing` 槽 `flex items-center gap-x-1 py-1`；圆点经 `typingDot` 槽逐节点着装——三枚 `size-1.5 rounded-pill bg-current` 圆点 `motion-safe:animate-pulse`，相位由骨架内联 `animation-delay` 错开。
7. 操作栏：`flex items-center gap-x-1`，动作钮复用 `buttonVariants.text` 收窄为小档（`h-control min-h-0 w-control` 纯图标钮，`pure-icon` utility 作答 + `[&_svg]:size-3.5`），默认 `text-foreground`，`data-active=true` 染 `primary`；`opacity-0` 至行 hover 或 focus-within 显形，触屏常显。
8. 提示词：`flex flex-wrap gap-x-2 gap-y-1`；hint 钮复用 `buttonVariants.outline` 收窄为小档（`h-control`、`text-sm` 常规字重、`rounded-lg`）。
9. 无障碍：列表 `role="log"`；操作钮带 `aria-label`；悬停显形不移除可聚焦性。
10. 专属令牌：无。