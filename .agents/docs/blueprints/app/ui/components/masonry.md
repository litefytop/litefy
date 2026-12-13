# Masonry 骨架（app/ui/components/masonry.tsx）

做什么：瀑布流提供逐列高度均衡与浏览器静态多列两种布局。

## 步骤

### 行为 / 状态

- 导出泛型 `Masonry`、`MasonryColumn`（列容器）、`MasonryItem`（条目壳）；`items` + `renderItem(item, index)` + `getKey`（缺省 index）
- `columns` 为数字或 `{ base?, sm?, md?, lg?, xl?, 2xl? }`，断点 640 / 768 / 1024 / 1280 / 1536px，按容器 `clientWidth` 取最深命中，数字等价 `{ base: n }`；缺省 `{ base: 1, sm: 2, lg: 3, xl: 4 }`；取整且下限 1
- 性能约束：balanced 分配缓存与追加稳定——`layout="balanced"`（缺省）两遍渲染：第一遍把全部条目渲染进隐藏测量层——root 内绝对定位、`visibility: hidden`、`pointer-events: none`、高度归零且 `overflow: hidden`（自身不撑大外部滚动区域，条目 `offsetHeight` 照常可测）、宽度恒等于单列宽（`(容器宽 − 间距×(列数−1)) / 列数`），测量环境与列布局解耦；第二遍分配渲染正式列，分配只读测量层高度缓存；列高累加计入条目间距（读取 root 计算后的 row-gap 像素），均衡判据与视觉高度一致。分配追加稳定（滚动加载前提）：按 getKey 序列记忆最近一次实测分配（含平衡扫描结果），列数不变且键序列为旧序列的前缀延长（纯追加）时继承条目锁定原列、仅新条目最矮列贪心落位，条目高度变化只刷新列高不触发重排——消费方应让条目高度在测量时即稳定（如图片预先声明宽高比）；键序列断裂（删除/重排）或列数变化时全量重分配；贪心后做一轮单项移动与一轮跨列交换的平衡扫描，取列高差最小者执行，扫描只触碰未继承的新条目，本轮新条目多于 400 跳过交换扫描，被移条目落目标列末尾、列内其余条目相对顺序不变；未实测条目（heights 未回报）不渲染进正式列，实测回报后一次性落位，避免先进错列再跳列
- 测量时机：条目集合、`getKey` 结果、列数或容器宽度变化时重渲染测量层并逐项读取 `offsetHeight`；测量层条目同样套用 `classNames.item` / `styles.item`，并带 `data-masonry-measure-index`；测量完成前正式列按空高度均分占位
- 性能约束：尺寸自愈缓存——单个 ResizeObserver 观察根容器；测量层条目经 ref 回调进入观察、卸载时退出（React 19 ref cleanup），挂载即排队一次初始测量通知；根容器宽度变化即更新容器宽缓存，测量条目尺寸变化即重读全部测量高度并重分配；挂载首帧绘制前同步完成一轮容器宽读取与测量；列数与上次分配表不符时先按空高度均分占位
- `layout="static"`：使用 CSS `column-count` / `column-gap` 与 `break-inside: avoid`，按文档顺序先填满一列再进入下一列；不读取条目高度、不计算列分配、不观察条目尺寸；仅根容器 ResizeObserver 解析响应式列数
- 嵌套：Context 深度 > 0 时始终降级为静态多列，不参与配平；仅 balanced 嵌套在开发环境每进程警告一次
- 槽位：root `className` / `style`，`classNames.column/item` 与同名 `styles`；root 两种布局均默认 `width: 100%` 且 balanced 根带 `position: relative`（测量层定位基准），`style` 可覆盖；条目间距走 `--litefy-masonry-gap`（缺省 1rem），测量层与正式列共用；static 模式的 column 槽作用于 CSS 多列容器，item 槽作用于每个防断行条目壳
