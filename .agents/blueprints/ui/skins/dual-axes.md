# DualAxes 皮肤（app/ui/skins/dual-axes.tsx）

1. 根与画布：根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色，底色由消费方背景承担。
2. 网格与轴：`grid` 槽 `stroke-border`、`axis` 槽 `stroke-border`；刻度文本 `fill-foreground text-xs control-label`；左侧 `textAnchor="end"`、右侧 `"start"` 属几何，由骨架内联写死，不进皮肤。
3. 柱：`transition-opacity duration-sm data-[dimmed=true]:opacity-35`，与 Bar 同款（读数靠明暗不靠换色，图表数据编码豁免），柱色由骨架内联（运行期色板），皮肤不持色值。
4. 线：`fill-none stroke-[1.5] [stroke-linejoin:round] [stroke-linecap:round]`，描边色由骨架内联；面积：`stroke-none`，填充色与 18% 透明度由骨架内联。
5. 读数：`mt-2 h-5 truncate text-xs leading-body control-label text-muted-foreground tabular-nums`，与 Bar 同款。
6. 图例：`root` 接 `ChartLegend` 皮肤类串，色块走 `square` 形态。
7. 专属令牌：无（序列色为运行期色板，同 LineChart 例外）。
