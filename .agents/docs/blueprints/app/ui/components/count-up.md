# CountUp 骨架（app/ui/components/count-up.tsx）

做什么：数字递增展示：元素进入视口才从起点值滚动到目标值，播完定格；纯展示件，非可聚焦控件。

## 组合

- [use-motion-preference](../utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

### 行为 / 状态

- 导出单件 `CountUp`，渲染根 `span[data-status="idle" | "playing" | "done"]`，内部两层：动画文本 `span[aria-hidden="true"]`（rAF 每帧经 ref 写 `textContent`，不走 state）+ 视觉隐藏的终值 `span`（稳定容器，朗读端只读终值一次）；隐藏类归皮肤，结构归骨架。
- Props：`to`（必传）、`from`（默认 `0`）、`duration`（秒，默认 `2`）、`delay`（秒，默认 `0`）、`decimals`（默认 `0`）、`separator`（默认 `","`，空串关闭）、`decimal`（默认 `"."`）、`prefix` / `suffix`（默认空串）、`easing`（`"linear" | "out"`，默认 `"out"` 即 easeOutCubic）、`format`（`(value: number) => string`，提供时其余格式参数不参与）；`className` / `style` 透传根 span。
- 槽位：`classNames.value`（动画文本层）与 `classNames.final`（终值层，皮肤注入视觉隐藏类）。
- 格式化按 `decimals` / `separator` / `decimal` 手写拼接，不经第三方库。
- 触发：IntersectionObserver 观察根自身，首次 `isIntersecting` 启动并断开（一次性）；进入视口前定格起点值文本，`data-status="idle"`。
- 服务端与挂载初渲染恒为起点值文本（无水合分叉）；进入视口那刻读 `useMotionPreference().reduced`：reduced 直接定格终值、不播动画。
- 动画：rAF 按 easing 插值，`from` 到 `to` 走 `duration`，`delay` 以起点时间偏移实现；播放中 `playing`，播完 `done`。
- 值变化：`to` 变化时已播过则从当前显示值滚到新 `to`（重走 `duration`）、未播过只更新目标；`from` 仅未播过可改；reduced 下值变化直接定格新终值。
- 卸载取消 rAF 与观察器。
- 外观交给皮肤：字体、等宽数字、终值层视觉隐藏由皮肤表达；骨架零样式 class，只发 `data-status`。