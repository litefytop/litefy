# 图表交互脚手架（app/ui/utils/chart-scaffold.ts）

做什么：图表族共享的交互状态机——类目悬停 / 图例悬停 / 系列隐藏三态加压暗判定；各图表骨架只答绘制，不各自抄状态机。

## 组合

- 无项目内依赖（仅 React hooks），叶子 util

## 步骤

1. `useChartInteraction()`：`hover`（类目索引）/ `legendHover`（系列索引）/ `hidden`（`ReadonlySet<number>`）三态 + `setHover` / `setLegendHover` / `toggleHidden(index)`；八个图表骨架（bar、diverging-bar、dual-axes、funnel、donut、waterfall、treemap、radar）统一使用本 hook。
2. `chartDimmed(hover, legendHover, category, series)`：压暗判定——`(hover !== null && hover !== category) || (legendHover !== null && legendHover !== series)`；只有单轴悬停的图表（waterfall / treemap）以 `null` 传不参与的一轴；调用方挂属性时自加 `|| undefined` 保持 prop 缺省语义。
3. 边界：几何与绘制不进本文件（归 chart-kit），配色归 use-chart-palette；line-chart 的 canvas 隐藏态走 hiddenRef 旁路，暂不迁移。