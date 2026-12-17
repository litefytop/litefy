# AnimatedContent 骨架（app/ui/components/animated-content.tsx）

做什么：内容过渡容器——子内容进入视口时入场，或子内容变化时先退场再换入新内容；纯展示件，非可聚焦控件。

## 组合

- [use-motion-preference](../utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

### 行为 / 状态

- 导出单件 `AnimatedContent`（类型 `AnimatedContentProps` / `AnimatedContentDirection` / `AnimatedContentDuration`），渲染根 `div[data-state="in" | "out"][data-direction][data-duration]`，children 直渲根内，不设包装层。
- Props：`direction`（`"up" | "down" | "left" | "right"`，默认 `"up"`，语义为入场运动方向）、`distance`（px，默认 `24`，示例值）、`duration`（`"sm" | "md" | "lg"`，默认 `"lg"`，取值权威在各案 `--duration-*`）、`delay`（ms，默认 `0`）、`threshold`（IntersectionObserver 阈值，默认 `0.1`）、`once`（默认 `true`；`false` 时离屏退场、回屏再入场）；`className` / `style` / 其余 div props 透传根。
- 内联样式两枚：`--animated-content-distance` 答 `${distance}px`（皮肤位移类读它）；`transitionDelay` 答 `${delay}ms`（reduced 时归零）。
- 视口触发：IntersectionObserver 观察根自身，首次 `isIntersecting` 置 `data-state="in"`；`once=true` 即断开，`once=false` 离屏置 `out`（内容换入退场定时器运行中时不打断）；无 IntersectionObserver 环境直接置 `in`。
- 内容签名：元素子节点按 `key ?? 类型名` 判定、文本 / 数字子节点按值判定，拼接为签名；签名变化即内容变化——元素内容要重播须给显式 `key`。
- 内容换入：签名变化时若当前 `in` → 置 `out` 播退场，按根元素计算样式 `transitionDuration` 首值定时（令牌清零则立即换入），到点替换最新 children 并置 `in`；退场途中再变只重置定时器与目标内容，不排队；当前 `out` 直接替换。
- 减动效：`useMotionPreference().reduced` 为真时立即置 `in`、替换最新内容、清定时器、延迟归零；服务端与挂载初渲染恒 `out`，两端一致无水合分叉。
- 隐藏态无障碍：`data-state="out"` 时根挂 `inert`。
- 尺寸律：根本身不钉尺寸，内容换入引起的高度变化由消费方钉死外框，骨架不做 JS 测量。
- 卸载清观察器与定时器。
- 外观交给皮肤：过渡束、时长档类、方向位移与隐藏透明度全由皮肤经 `data-*` 表达；骨架零样式 class。