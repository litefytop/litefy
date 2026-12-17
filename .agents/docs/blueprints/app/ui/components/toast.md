# Toast 骨架（app/ui/components/toast.tsx）

做什么：全局 toast 队列、堆叠可见数与展开态、退场动画与暂停计时，附 imperative `Toaster` API。

## 组合

- [scheme-duration](../utils/scheme-duration.md) — 使用其 `getSchemeDurationMs`
- [use-spin](../utils/use-spin.md) — 使用其 `useSpin`

## 步骤

### 行为 / 状态

- 导出基础件 `ToastRoot` / `ToastIcon` / `ToastContent` / `ToastClose`，以及 `Toaster`（`ToastContainer` 与命令方法合并）；`ToastRoot` 固定 `role="status"`；`ToastClose` 固定 `type="button"`、`aria-label="Dismiss notification"`，无 children 时渲染 X 图标。
- 消息只有一个 `content` 槽；骨架不渲染 `title` / `description`，不导出对应零件。
- 队列为模块级单例：`addToast` 自增计数生成字符串 id（清空后复位），组件经 `useSyncExternalStore` 订阅；`Toaster.success/error/warning/info(options)` 强制 type 后入队并返回 id。
- 宿主唯一：首个挂载的 `ToastContainer` 用 symbol 认领，其余返回 null；无 toast 时也不渲染。
- 容器 `<section aria-label="Notifications" popover="manual" tabIndex={0}>`，数量变化后调用 `showPopover()`；`visibleToasts` 默认 3，取末 N 条后反转——DOM 首位是最新一条，也是折叠最前与展开最上的卡；被挤出的留队列等退场，不丢弃；展开态 `data-expanded`。
- 堆叠：容器按 `depth = DOM 序位` 下发 `stacked`（未展开且 depth > 0）与 `depth`，落根 `data-stacked` / `data-depth`；折叠视觉全归皮肤。
- 展开交互：mouseenter 展开并清收起定时器，mouseleave 延迟 100ms 收起，新 toast 入队立即收起；focus / blur 同路（聚焦容器展开），焦点归还后立即收起。
- `ToastItem` 自身状态 `isExiting`；根落 `data-expanded` / `data-stacked` / `data-depth` / `data-tapped` / `data-exiting` / `data-toast-id`；图标优先 `icon`，否则按 type 取内置（缺省 success），`ToastIcon` 带 `data-type`。
- 自动关闭：`duration` 默认 3000；`duration === Infinity` 或 `isExpanded` 不计时；暂停时剩余毫秒写回 ref，恢复后按剩余续算，超时按 `auto` 关闭。
- 入场无动画：挂载即完整呈现，只有位移与堆叠归位由容器 FLIP 负责。
- 退场流水线 `handleDismiss(closeType)`：`exitingRef` 幂等；先 `onClose({ type, id })`（auto / manual），退场时长取 `getSchemeDurationMs(el, "--duration-lg")`，Web Animations 只做「淡出 + 上移 6px」；不压高度、不抵消父级 rowGap；播完 `onClose({ type: "complete", id })` 并移出队列；时长为 0 直接移除。
- 重排：容器在列表变化与展开态切换后对存活项做 FLIP——记录上帧 `offsetTop`，纵向位移 > 0.5px 以 `--duration-lg` 归位；退场中与首帧新项不参与。
- `closable` 时渲染关闭钮，点击先 `stopPropagation` 再按 manual 关闭。
- `Toaster.dismiss(id?)` 逐条走退场；挂载中的 `ToastItem` 把 manual 关闭注册进 `dismissHandlers`，未挂载时直接回调 manual + complete 并移除。
- `updateToast(id, patch)` 合并更新并发布（id 字符串化比较）；`Toaster.promise(fn, { loading, success, error, classNames })` 始终单条——pending 无 `type`，`icon` 挂 spinner、`duration: Infinity`，settle 后 `updateToast` 原地转 success（可函数）或 error 并换 `content`、清 `icon`、还原 `duration`；自动关闭 effect 以 `duration` 为依赖，还原后才起算默认时长。
- 无倒计时进度条；单条 toast 的 `style` 不开放。
- 槽位：`classNames: root / surface / icon / content / close`；`styles: surface / icon / content / close`；`surface` 是根内首个 `aria-hidden` 背景层 span，带 `data-surface`。