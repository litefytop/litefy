# Toast 骨架（app/ui/components/toast.tsx）

做什么：全局 toast 队列、堆叠可见数与展开态、退场动画与暂停计时，附 imperative `Toaster` API。

## 组合

- [scheme-duration](../utils/scheme-duration.md) — 使用其 `getSchemeDurationMs`
- [use-spin](../utils/use-spin.md) — 使用其 `useSpin`

## 步骤

### 行为 / 状态

- 导出基础件 `ToastRoot` / `ToastIcon` / `ToastContent` / `ToastClose`，以及 `Toaster`（`ToastContainer` 与命令方法合并）；`ToastRoot` 固定 `role="status"`（polite live region，单条播报不打断）；`ToastClose` 固定 `type="button"`、缺省 `aria-label="Dismiss notification"`，无 children 时渲染 X 图标
- 消息只有一个 `content` 槽（用户定 2026-12-13：轻提示不带标题，一句话一条）；骨架不渲染 `title` / `description`，也不导出对应零件
- 队列为模块级单例：`addToast` 自增计数生成字符串 id（队列清空后计数复位），组件经 `useSyncExternalStore` 订阅；`Toaster.success/error/warning/info(options)` 强制 type 后入队并返回 id
- 宿主唯一：首个挂载的 `ToastContainer` 用 symbol 认领，其余实例返回 null；无 toast 时也不渲染
- 容器 `<section aria-label="Notifications" popover="manual" tabIndex={0}>`，toast 数量变化后调用 `showPopover()`；`visibleToasts` 默认 3，取末 N 条后反转——DOM 首位是最新一条，也是折叠时最前面的卡，展开后仍在最上面（旧卡不跳到它上面）；被挤出的留在队列里等前面的退场，不丢弃；展开态以 `data-expanded` 标记
- 堆叠：容器按 `depth = DOM 序位` 给每条下发 `stacked`（未展开且 depth > 0）与 `depth`，落到根的 `data-stacked` / `data-depth`；折叠视觉全归皮肤，骨架只管这一层标记（定位、缩放、探出高度都不进骨架）
- 展开交互（也就是「悬停展开」的行为面）：mouseenter 展开并清除收起定时器，mouseleave 延迟 100ms 收起，新 toast 入队立即收起；focus / blur 与 enter / leave 同路（键盘聚焦容器同样展开），焦点归还后立即收起
- `ToastItem` 自身状态：`isExiting`；`data-expanded` / `data-stacked` / `data-depth` / `data-tapped` / `data-exiting` / `data-toast-id` 落在根；图标优先 `icon`，否则按 type 取内置（type 缺省按 success），`ToastIcon` 带 `data-type`
- 自动关闭：`duration` 默认 3000（短时长）；`duration === Infinity` 或 `isExpanded` 时不计时；暂停时把剩余毫秒写回 ref，恢复后按剩余时间续算，超时按 `auto` 关闭
- 入场无动画（用户定 2026-12-13）：挂载即完整呈现，只有位移与堆叠归位由容器 FLIP 负责
- 退场流水线 `handleDismiss(closeType)`：`exitingRef` 幂等；先 `onClose({ type, id })`（auto / manual），退场时长取 `getSchemeDurationMs(el, "--duration-lg")`（utils/scheme-duration），以 Web Animations 只做「淡出 + 向上 6px 位移」；不压缩高度、不抵消父级 rowGap——收高度是卡片自我折叠的观感来源，栈内让位交给容器的 FLIP；播完再 `onClose({ type: "complete", id })` 并移出队列；时长为 0 时直接移除
- 重排：容器在列表变化与展开态切换后对存活项做 FLIP——记录上一帧 `offsetTop`，纵向位移超过 0.5px 时以 `--duration-lg` 归位；退场中的项与首帧新项不参与；折叠 / 展开时旧卡的绝对定位与纵列落位之差也由这层抹平
- `closable` 时渲染关闭按钮，点击先 `stopPropagation` 再按 manual 关闭
- imperative：`Toaster.dismiss(id?)` 逐条走退场；挂载中的 `ToastItem` 把 manual 关闭注册进 `dismissHandlers`，未挂载时直接回调 manual + complete 并移除
- 队列更新：`updateToast(id, patch)` 合并更新指定项并发布（id 匹配按字符串化比较）；`Toaster.promise(fn, { loading, success, error, classNames })` 始终单条——pending 期无 `type`（`data-type` 缺省），以 `icon` 挂内置 spinner、`duration: Infinity` 不计时入队，settle 后经 `updateToast` 把同一条原地转为 success（`success` 可为 `(data) => ReactNode`）或 error（`error` 可为 `(error) => ReactNode`）并换 `content`，同时清 `icon`、把 `duration` 还原为缺省；`ToastItem` 自动关闭 effect 以 `duration` 为依赖，settle 把 `duration` 从 `Infinity` 改回缺省后才起算默认时长倒计时
- 无倒计时进度条：卡内不渲染任何剩余量图形，计时只在骨架内部（剩余毫秒 ref + 暂停续算）
- 单条 toast 的 `style` 不开放，只有槽位 styles
- 槽位：`classNames: root / surface / icon / content / close`；`styles: surface / icon / content / close`；`surface` 是根内首个 `aria-hidden` 背景层 span，带 `data-surface`
