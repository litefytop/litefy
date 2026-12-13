# 风格切换加载反馈（app/components/style-switch-overlay.tsx）

做什么：风格切换加载反馈——跨页常驻的短时反馈，由风格切换触发点消费；正文与 UI 库本体不变。

## 步骤

- 层：界面域·壳层——跨页常驻的短时反馈，由风格切换触发点消费；正文与 UI 库本体不变。
- 触发：`AppearancePanel` 里选定另一条车道的风格后、调用导航前进入等待态（反馈 hook 与遮罩渲染都在 `app/components/appearance-panel.tsx`）；目标路径由 `toStylePath` 给出，滚动位置沿用 `state.scrollY` 恢复。
- 外观：全视口固定浮层，铺 `bg-muted` / `text-muted-foreground`；居中一枚 `Loader2` 与文字「皮肤正在加载…」/「Loading skin…」。图标 `aria-hidden`，文案由 `role="status"` + `aria-live="polite"` 播报；无按钮、无焦点陷阱，浮层期间遮挡指针操作。
- 图标旋转：复用 `useSpin` 挂在 `Loader2` 上；减动效由 `useMotionPreference()` 决定，不转时文字仍在。
- 退出：目标路径已提交、导航状态回到 idle、且目标样式表加载完成后自动撤除。样式表以本次导航新插入的 `link[rel="stylesheet"]` 的 `load` / `error` 事件为准，2s 超时兜底；加载失败按成功撤除，不阻断导航。最短展示时长取方案 `--duration-md` 令牌的运行时值，令牌为 0 时不强制停留。
- 文案双语内置组件内，不进 `content/docs/`；不持久化状态。
- 待定项：无。
