# floating-position（app/ui/utils/floating-position.ts）

做什么：把锚定浮层（`popover="manual"` 面板）定位到锚点旁——读面板的 `data-float-*` 属性（锚名元素或坐标点、side / align / gap / matchWidth / matchMinWidth），算出 fixed 坐标写入内联样式；`showFloatingPanel` 先停到屏外防闪现，`showPopover` 后立即定位；`useFloatingPosition` 监听滚动与缩放持续重定位。

## 步骤
