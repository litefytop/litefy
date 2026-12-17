# CountUp 皮肤（app/ui/skins/count-up.tsx）

做什么：CountUp 皮肤——根（消费者 `className` 通道）：行内元素即用即排，不加盒模型与背景色；数字排版挂 `tabular-nums`，文字色继承上下文，不显式设色。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [count-up](../components/count-up.md) — 使用其 `CountUp`、`CountUpProps`

## 步骤

1. 根：同「做什么」。
2. 终值层（朗读端文本）：视觉隐藏——绝对定位 + `size-px` + `opacity-0` + `pointer-events-none`；非可聚焦件，不挂焦点环。
3. 无状态分支：静置即终态样式，`data-status` 仅作皮肤扩展钩子；减动效由骨架判读，皮肤无动画职责。
4. 专属令牌：无。