# Gauge 皮肤（app/ui/skins/gauge.tsx）

做什么：Gauge 皮肤——根（`w-full min-w-0`）+ SVG（`mt-2 w-full max-w-64 mx-auto`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [gauge](../components/gauge.md) — 使用其 `Gauge`、`GaugeProps`

## 步骤

1. 组合：根（`w-full min-w-0`）+ SVG（`mt-2 w-full max-w-64 mx-auto`）。
2. 轨道：`stroke-border` 弱化底弧；数值弧色由骨架内联（运行期色板首色或 `color`），皮肤不持色值；端点圆头由骨架的描边属性承担。
3. 读数：中心数值 `fill-foreground` + `text-h3` + `leading-head` + 最重字重 + `tabular-nums`；说明文字 `typo-secondary fill-current` + `text-xs` + label 声（`control-label`）。
4. 专属令牌：无。
