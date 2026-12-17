# Dialog 皮肤（app/ui/skins/dialog.tsx）

做什么：Dialog 皮肤——dialog 元素即全视口透明滚动壳——`h-dvh w-full max-w-none max-h-none m-0 border-0 bg-transparent p-0` 覆写 UA 定宽限高，`overflow-y-auto` + `overscroll-behavior: contain`，`[scrollbar-width:none]` 隐藏壳自身滚动条。

## 组合

- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [dialog](../components/dialog.md) — 使用其 `DialogCommandOptions`、`DialogProps`、`Dialog`、`dialog`

## 步骤

1. 壳（root）：全视口透明滚动壳 + `overscroll-behavior: contain` + 隐藏自身滚动条；消费者 `className` 与 `classNames.root` 经 `cn` 合并交骨架，其余槽走 `mergeSlots`。锁滚零 JS——top layer 命中测试挡背景滚动条与指针，原生 showModal 挡焦点。backdrop 遮罩为平色蒙层走 veil 档——不挂 backdrop-blur。
2. 定界层（stage）：`grid min-h-[calc(100dvh+1px)] w-full place-items-center grid-cols-[minmax(0,1fr)]`——比视口高 1px 保证壳恒有可滚区间；单列轨道 `minmax(0, 1fr)` 钉死轨道宽（防超宽 max-content 撑出视口）；`pointer-events-none` 不接指针，幕布点击穿透到壳，由骨架判 `target === currentTarget`。
3. 面板（content）：流内卡片，`relative` 承载骑线关闭钮，`pointer-events-auto` 接回指针；宽 `w-full max-w-[28rem]`，视口两侧由 `calc(100%_-_--spacing(8))` 上限自动让位，不写死下限；宽形态由消费方把上限换 32rem。`my-4` 呼吸，`rounded-lg` + `border-frame` + `accent` 面 + `shadow-elevated`，面板内边距 `p-4 pb-5`（底边距多一档补齐标题半行距），`text-base` + `leading-body`。
4. 头行：两端对齐 + `mb-3`；标题 `text-h3` + `leading-head` + 最重字重 + `case-label`，截断，`mr-auto`。
5. 关闭钮：引用 `buttonVariants.text` 再叠差异：`hover:no-underline`、`data-[inline=true]:static data-[inline=true]:shrink-0`；钮内节点由骨架渲染、皮肤经槽着装——`closeKey` 槽落 `kbd` 工具类，`closeIcon` 槽落 `size-4`；44 命中由 `h-control` 承担。
6. 状态图标：标题行内 `data-status` 装饰件前置——`inline-flex items-center gap-x-2`，svg `size-4` 且 `shrink-0`，按语义取 `success` / `destructive` / `warning` / `info` 文字色；error 位字形是 `circleX`。
7. 组合导出：`dialogPartClasses` 供 Command 面板等宿主装配；`dialog.success / error / warning / info` 命令入口整包接入同一皮肤。
8. 专属令牌：无。