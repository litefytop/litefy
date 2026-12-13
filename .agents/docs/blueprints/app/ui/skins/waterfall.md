# Waterfall 皮肤（app/ui/skins/waterfall.tsx）

做什么：Waterfall 皮肤——根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [waterfall](../components/waterfall.md) — 使用其 `Waterfall`、`WaterfallProps`

## 步骤

1. 根与画布：根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色。
2. 网格与轴：`grid` 槽 `stroke-border`、`axis` 槽 `stroke-border`；类目与刻度文本 `fill-foreground text-xs control-label`。
3. 柱：`data-[tone=up]:fill-success`、`data-[tone=down]:fill-destructive`；`transition-opacity duration-sm data-[dimmed=true]:opacity-35`，与 Bar 同款。
4. 数值标注：`fill-foreground text-xs control-label tabular-nums`；`data-[dimmed=true]` 折到 35%，与柱同明暗。
5. 连线：`stroke-border [stroke-dasharray:4_4]`，不参与悬停明暗——它是水位标注，不是数据标记。
6. 命中带：`fill-transparent`，只做指针承接。
7. 读数：`mt-2 h-5 truncate text-xs leading-body control-label typo-secondary tabular-nums`，与 Bar 同款（画布读数读 `typo-secondary`）。
8. 专属令牌：`success` / `destructive`（按柱上 `data-tone` 作答：上行 / 下行，取语义背景色档；合计柱同读涨跌，无中性档）。
