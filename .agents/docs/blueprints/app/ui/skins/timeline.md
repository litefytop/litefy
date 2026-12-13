# Timeline 皮肤（app/ui/skins/timeline.tsx）

做什么：Timeline 皮肤——两向（皮肤 wrapper `orientation` prop 解析成两套类串，骨架不收方向参数；默认 `vertical`）：

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [timeline](../components/timeline.md) — 使用其 `Timeline`、`TimelineProps`

## 步骤

1. 两向（皮肤 wrapper `orientation` prop 解析成两套类串，骨架不收方向参数；默认 `vertical`）：
   - `vertical`：裸列表纵排（`flex-col`），条目 `pb-6` 节奏（末条 `pb-0`）。
   - `horizontal`：`flex-row items-start`，条目转纵向列（脊柱在上、内容在下），条目间距 `pr-6`（末条 `pr-0`）。
2. 脊柱：点与线的轴（`items-center`）；连接线以负缘延伸进条目间距空档、与下一项圆点相接（末条无连接线），成连续线而非一段段，圆点 `z-10` 盖住交接处——纵向 `w-px flex-1 -mb-6`，横向 `h-px flex-1 -mr-6`；`border` 描边色。
3. 标记：默认 `size-3` 实心点——`rounded-pill` + 免边框 + `bg-primary` 强色实底配 `primary-foreground` 文字色（solid 方案 + 小图标渐变豁免档 + 实心态免边框，契约见 schemes/base.md 职责 4——neon 4px 边框档只留 4px 内点，用户定 2026-11-22）；条目自带图标（`:has(svg)`）换大号带环 treatment——`size-5` + `border-frame` 边宽档 + `border-border` 描边色 + 底色方案自答。
4. 内容列：`gap-0.5`；时间 `text-xs` + 等宽数字 + `control-label` + `foreground` 文字色；标题 `text-sm` + 最重字重 + `foreground`；描述 `text-sm` + `font-label` + `foreground` 文字色。
5. 专属令牌：无。
