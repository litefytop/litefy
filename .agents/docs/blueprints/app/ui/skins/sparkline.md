# Sparkline 皮肤（app/ui/skins/sparkline.tsx）

做什么：Sparkline 皮肤——`h-12 w-32` 默认盒（消费方可覆盖）；画布无底色。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [sparkline](../components/sparkline.md) — 使用其 `Sparkline`、`SparklineProps`

## 步骤

1. 组：同「做什么」。
2. 折线与面积：折线 `fill-none stroke-2` 加共享 `line-cap` / `line-join` 档（圆头 / 平头两答）；面积只承接骨架的 15% 洗色。
3. 涨跌色：`tone="trend"` 时骨架在折线 / 面积 / 柱上发 `data-tone`——折线 `data-[tone=up]:stroke-success-independent`、`data-[tone=down]:stroke-destructive-independent`；面积与柱 `data-[tone=up]:fill-success-fill`、`data-[tone=down]:fill-destructive-fill`。默认 `chart` / `current` 无 `data-tone`，走骨架内联色。
4. 专属令牌：`success-independent` / `destructive-independent`（折线）与 `success-fill` / `destructive-fill`（面积、柱，日 400 / 夜 500 图形填充档），仅按 `data-tone` 作答。