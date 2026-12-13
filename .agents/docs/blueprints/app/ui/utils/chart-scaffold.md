# 图表交互脚手架（app/ui/utils/chart-scaffold.ts）

做什么：图表族共享的交互状态机——类目悬停 / 图例悬停 / 系列隐藏三态加压暗判定函数，`useChartInteraction` 一个 hook 出全态；各图表骨架只答绘制，不各自抄状态机（裁决：用户定 2026-12-13，拆分候选重写案）。

## 组合

- 无项目内依赖（React hooks 唯一依赖），叶子 util

## 步骤

1. `useChartInteraction()`：`hover`（类目索引）/ `legendHover`（系列索引）/ `hidden`（`ReadonlySet<number>`）三态 + `setHover` / `setLegendHover` / `toggleHidden(index)`（增删集合一条）——八个图表骨架（bar、diverging-bar、dual-axes、funnel、donut、waterfall、treemap、radar）的状态声明全部换用本 hook，删除各自的 useState 抄本。
2. `chartDimmed(hover, legendHover, category, series)`：压暗判定纯函数——`(hover !== null && hover !== category) || (legendHover !== null && legendHover !== series)`；只有单轴悬停的图表（waterfall / treemap）以 `null` 传不参与的一轴。调用方挂属性时自加 `|| undefined` 保持 prop 缺省语义。
3. 边界：几何与绘制不进本文件（band / scale / tick 归 chart-kit，配色归 use-chart-palette）；line-chart 的 canvas 隐藏态同机器，暂不迁移（其绘制走 hiddenRef 旁路），后续需要再并。