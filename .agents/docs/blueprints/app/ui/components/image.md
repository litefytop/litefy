# Image 骨架（app/ui/components/image.tsx）

做什么：先预加载探测再渲染的图片：骨架垫底、低清预览渐进加载、可选大图点击放大，加载完成直接显示（无过渡动画）。

## 组合

- [use-image-status](../utils/use-image-status.md) — 使用其 `useImageStatus`

## 步骤

### 行为 / 状态

- 导出 `ImageRoot` / `ImageView` / `ImagePreview` / `ImageZoom`（裸 `dialog` 零件）/ 组合 `Image`；零件命名不叠词：`root`（容器）/ `view`（主图）/ `preview`（低清预览图）/ `zoom`（查看层）；`ImageView` 固定 `loading="lazy"` 与 `decoding="async"`
- `Image` 经 `useImageStatus(src)`（utils/use-image-status）探测：内部 `new Image()` 加载，`src` 变化回到 `loading`，卸载后忽略迟到的 onload/onerror；`src` 为空时直接判定 `failure`
- 渲染块按周期替换，每个子节点只属于一个周期：`loading` → `preview ?? loadingNode`（低清图非必备——有则只挂 preview 覆盖，无则挂骨架，互斥不叠放），`success`/`failure` 后被 `ImageView` / `fallback` 替换卸载；主图直接显示，无透明度过渡，渐进感由低清图承担。撑盒责任在调用方显式尺寸
- `loadingNode` 未传时皮肤默认供骨架屏（pulse 层，`??` 语义，不可关闭），传节点整层替换；骨架只在 loading 期挂载，pulse 用普通 `motion-safe:animate-pulse`（无需状态门控）
- 性能约束：放大查看按需挂载（成功周期的能力）——`fullSrc` 非空且 `status === "success"` 时根节点发射 `data-zoom="true"` 并接管点击（`role="button"`、`tabIndex=0`、Enter/Space 打开、皮肤给 `cursor-zoom-in`）；loading/failure 期与无 `fullSrc` 时根节点是纯 div，不聚焦不接事件。查看层为组件内原生 `<dialog>`（`showModal` 顶层托管 Esc 与焦点），内容仅在 `zoomed` 时挂载（关闭即卸载，避免全量条目预载大图）；查看层内部嵌套一个 headless `Image`（`src=fullSrc` + `previewSrc=当前 src`）复用渐进加载——当前图已缓存，开层即垫底，大图加载完盖上。层内所有点击 `stopPropagation`（否则冒泡回根 onClick 会把 zoomed 置回 true，表现为无法关闭），点背景（`e.target === e.currentTarget`）、Esc、右上关闭按钮三者关闭，`onClose` 回写状态；`fullSrc` 不参与三态探测
- 只有 `success` 才输出主 `<img>`，`alt` 与其余 img 属性原样透传到该节点
- 根 div 的 className 为 `classNames.root + className`（拼接为空则不输出），`style` 落在根
- 无重试；不接管方向键切图（相册级查看器需求出现时再抽独立组件）；骨架与预览及查看层的默认类名由皮肤提供，headless 本身不带样式
- 槽位：`classNames: root / view / preview / zoom / full / close`（`full` 同时用于查看层嵌套 Image 的 view 与 preview 槽）；`styles: view`
