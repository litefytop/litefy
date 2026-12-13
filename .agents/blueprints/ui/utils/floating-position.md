# floating-position（app/ui/utils/floating-position.ts）

- 职责：把锚定浮层（`popover="manual"` 面板）定位到锚点旁——读面板的 `data-float-*` 属性（锚名元素或坐标点、side / align / gap / matchWidth / matchMinWidth），算出 fixed 坐标写入内联样式；`showFloatingPanel` 先停到屏外防闪现，`showPopover` 后立即定位；`useFloatingPosition` 监听滚动与缩放持续重定位。
- 定位写入：`position: fixed; margin: 0; left; top`，同时把 `right` / `bottom` 置 `auto`——UA 给 `[popover]` 的默认 `inset: 0` 在只覆盖 left / top 时，会把宽高不定的面板沿 right / bottom 钉满视口（宽高随内容的面板被拉伸满屏）；显式定宽的面板不受此清理影响。
- 宽度策略（用户定 2026-12-10 补 matchMinWidth；2026-12-13 改 min-width 实现）：`data-float-match-width="true"` 锁触发器宽——面板宽强制写成锚宽；`data-float-match-min-width="true"` 只抬下限——把面板内联 `min-width` 写成锚宽（按面板自身 `max-width` 计算值封顶），内容宽于锚宽时自然自适应。**不写 `width`**：来回写「锚宽 / 清空」会与面板的 ResizeObserver 形成每帧翻转，紧凑档面板刷到卡死（2026-12-13 事故）。两策略互斥，同帧只走其一。
- 越界：side 按可用空间翻转（bottom↔top、right↔left），对齐位置在视口内夹取；坐标点形态不做翻转，只按空间换侧。
- 性能约束：重定位节奏——scroll / resize 回调经 rAF 合帧，每面板每帧至多一次重定位；每次重定位先读锚点与面板几何、后写样式，宽度写入发生在几何读取之后。追踪期间另挂 ResizeObserver 观察面板自身——内容高度变化（如日历切视图）不触发 scroll / resize，必须由它触发重定位，否则向上开的浮层会按旧高度悬空；停止追踪时一并断开。
