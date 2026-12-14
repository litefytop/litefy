# floating-position（app/ui/utils/floating-position.ts）

做什么：把锚定浮层（`popover="manual"` 面板）定位到锚点旁——读面板的 `data-float-*` 属性（锚名元素或坐标点、side / align / gap / matchWidth），算出 fixed 坐标写入内联样式；`showFloatingPanel` 先停到屏外防闪现，`showPopover` 后立即定位；`useFloatingPosition` 监听滚动与缩放持续重定位。`matchMinWidth` 机制已撤销（用户定 2026-12-14）：运行期不再量锚宽写任何内联宽度，非锚定面板的下限由皮肤固定档 `min-w-40` 承担（skins/select.md 第 4 条），消费方经 `classNames.panel` / `styles.panel` 整体接管；`matchWidth` 精确同宽保留——宽即字段浮层的契约本身。

## 步骤
