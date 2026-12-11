# DualAxes 骨架（app/ui/components/dual-axes.tsx）

- 职责：共享类目轴的双值轴组合图——柱与折线/面积同图叠加，左、右各一套值域与刻度。

## 行为 / 状态

- 导出 `DualAxes`；`categories: string[]`、`series: DualAxesSeries[]`（`{ label, type: "bar" | "line" | "area", values, axis? = "left", color?, smooth? = false, valueFormatter? }`，`values` 与 `categories` 对齐）、`height` 默认 300、`stacked` 默认 false（只作用于柱系列，按轴分组累加）、`showLegend` 默认 true、`ariaLabel`
- 只做竖向：横排双轴会出现两条横向值轴，刻度挤在两缘无法读数，`orientation` 不设
- 轴归属：`axis` 缺省 `"left"`；左轴系列与右轴系列各自求域、各自出刻度
- 量程：左轴恒含零（柱的基线所在，负值向零轴另一侧长）；右轴不强含零——率类指标被压到零会丢分辨率，只在数据本身跨零时含零；左右各自 `niceTicks`，右轴取与左轴相同的刻度数量保证两侧横线对齐，但网格线只由左轴出（双网格会糊成一片）
- 几何：`bandScale` 切类目带；左轴 `scaleLinear` 映射左轴柱与线，右轴独立 `scaleLinear` 映射右轴系列；刻度文本分居左右缘（右侧 `textAnchor="start"`，几何属性由骨架内联），两侧各一条脊线
- 颜色：`useChartPalette`（utils/use-chart-palette，`count = max(1, series.length)`、`defaultMode: "mono"`、`probeParentRef` 指向根）按**声明顺序由强到弱**分配——第一条系列取 `--primary` 原值，后续逐档变弱；`series.color` 直通覆盖。先写的就是主角，不按柱/线分色（各组件各自成派的配色规则会让同一张图出现两套逻辑）
- 绘制：柱按 `stacked` 分组或堆叠，逐类目累加后按各自轴映射；线/面积走 `linePath` / `areaPath`（`smooth` 开单调三次），面积填充同色 18% 透明度；折线不画拐点圆点（类目轴无逐点读数需求）
- 悬停：每个类目一条透明命中带（`rect` 铺满类目带宽），`mouseenter` / `mouseleave` 写 `hover`；`readout` 槽显示类目名与各可见系列的格式化值，移出清空；`data-hovered` / `data-dimmed` 落在命中类目的标记上（柱、线、面积同享）
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden；hidden 系列不参与绘制、量程与读数
- 结构：root > legend（顶部，`showLegend` 时）> readout（恒渲染占位，无悬停时为空）> svg
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐
- 槽位：`classNames: root / svg / grid / axis / leftAxis / rightAxis / label / bar / line / area / hit / readout / legend`；`styles: root / svg / label / legend`
