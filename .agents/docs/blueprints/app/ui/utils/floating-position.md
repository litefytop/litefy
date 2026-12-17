# floating-position（app/ui/utils/floating-position.ts）

做什么：把锚定浮层（`popover="manual"` 面板）定位到锚点旁——读面板的 `data-float-*` 属性（锚名元素或坐标点、side / align / gap / matchWidth），算出 fixed 坐标写入内联样式；`showFloatingPanel` 先停到屏外防闪现，`showPopover` 后立即定位；`useFloatingPosition` 监听滚动与缩放持续重定位。`matchWidth` 精确同宽保留（字段浮层契约）；不量锚宽写内联宽度，非锚定面板下限由皮肤固定档 `min-w-40` 承担（见 `skins/select.md`），消费方经 `classNames.panel` / `styles.panel` 接管。

## 步骤

（暂无）