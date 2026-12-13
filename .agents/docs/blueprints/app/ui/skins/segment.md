# Segment 皮肤（app/ui/skins/segment.tsx）

做什么：Segment 皮肤——原子件脸（Segment，类常量经 `segmentVariants` 导出供组合皮肤组装）：文字钮形态——`min-h-control min-w-0` + px 走 `px-control-x`（基础档 + 圆角补偿机制令牌，与按钮 regular 帧同律同值，用户定 2026-12-10：segment 要保持一定的 px——手写 px 字面量跨方案不同步、与同页按钮内距错位） + `gap-x-2` + `control-text`（整档捆绑同 button 帧，用户定 2026-11-24） + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；选中（`aria-[checked=true]`）换 primary 强色实底 + primary-foreground 前景色（solid 方案 = `primary` 深色档实底配 `primary-foreground` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4）；无 hover（2026-11-20 用户裁定）；与 `buttonVariants.text` 同形但无 hover，故不引用 button 变体；禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。

## 组合

- [button](./button.md) — 使用其 `buttonLayoutClasses`
- [cn](../utils/cn.md) — 使用其 `cn`
- [segment](../components/segment.md) — 使用其 `SegmentGroup`、`SegmentGroupProps`

## 步骤

1. 原子件脸（Segment，类常量经 `segmentVariants` 导出供组合皮肤组装）：文字钮形态——`min-h-control min-w-0` + px 走 `px-control-x`（基础档 + 圆角补偿机制令牌，与按钮 regular 帧同律同值，用户定 2026-12-10：segment 要保持一定的 px——手写 px 字面量跨方案不同步、与同页按钮内距错位） + `gap-x-2` + `control-text`（整档捆绑同 button 帧，用户定 2026-11-24） + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；选中（`aria-[checked=true]`）换 primary 强色实底 + primary-foreground 前景色（solid 方案 = `primary` 深色档实底配 `primary-foreground` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4）；无 hover（2026-11-20 用户裁定）；与 `buttonVariants.text` 同形但无 hover，故不引用 button 变体；禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。
2. 组合皮肤（SegmentGroup）住 `.agents/docs/blueprints/app/ui/skins/segment-group.md`，组装本脸与变体差异。
3. 专属令牌：无。
