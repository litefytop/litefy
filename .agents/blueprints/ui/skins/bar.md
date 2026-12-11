# Bar 皮肤（app/ui/skins/bar.tsx）

1. 组合（自上而下）：根（`w-full min-w-0`）+ 图例（ChartLegend 皮肤整包，居中）+ 读数行 + SVG（`mt-2 w-full`）。
2. 网格与轴：网格线发丝档 `stroke-border`、轴脊同色 `stroke-border`；刻度与类目标签 `fill-foreground` + `text-xs` + label 声（`control-label`）。
3. 柱：`transition-opacity duration-sm`；`data-[dimmed=true]` 折到 35% 显——读数靠明暗不靠换色（图表数据编码豁免）；柱色由骨架内联（运行期色板，同 LineChart 例外），皮肤不持色值。
4. 读数行：`mt-2 h-5 truncate` + `text-xs` + `leading-body` + `control-label` + `text-muted-foreground` + `tabular-nums`；固定行高保证无悬停时不留塌陷。
5. 专属令牌：无（序列填色为运行期数据色）。
