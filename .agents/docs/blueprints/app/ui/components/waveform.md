# Waveform 骨架（app/ui/components/waveform.tsx）

做什么：录音态的装饰性声波条——一组等高竖条按预置高度序列做 `scaleY` 起伏，只在 `active` 时播放，不采集音频、不解析声音。所谓"随机"是带种子伪随机从多套预置序列里选一套、再按相位轮转，避免固定动画的雷同感；`active=false` 时留静态一帧，不隐藏。边界：不做真实音频波形（业务要真波形用 promptbar 的 `waveformNode` 覆盖）、不管录音状态（吃 `active` 布尔）、不写时长与缓动的字面值（交 CSS 令牌）。

## 组合

- [use-motion-preference](../utils/use-motion-preference.md) — 减动效判定，reduced 时停播放、留静态帧

## 步骤

1. Props：继承 `React.ComponentProps<"div">` 去 `className`；`active?: boolean`（默认 `false`，播放开关）、`bars?: number`（默认 24）、`seed?: number`（默认 0，选哪套序列）、`step?: number`（默认 90，多少毫秒换一帧，行为参数）、`label?: string`（可访问名，英文缺省 "Recording"）、`className` / `classNames`（`root` / `bar`）、`styles`（`root` / `bar`），其余 `div` 属性透传。
2. 预置序列：`WAVE_PATTERNS` 为若干套固定高度序列（值域 0–1、长度统一），模块级常量；用确定性哈希把 `seed` 映射到某一套（`((seed % n) + n) % n`），SSR 与客户端同值，无 hydration 差异。
3. 播放状态：`const { reduced } = useMotionPreference()`；`playing = active && !reduced`。`tick` state 仅在 `playing` 时由 `setInterval(stepMs)` 递增、卸载或停播时清除；空闲与 reduced 时 `tick` 固定为 0（静态帧）。`bars` 夹到 ≥1、`step` 夹到 ≥16。
4. 结构：根 `div[role="img"][aria-label][data-active][data-playing]` → N 个 `span[data-wave-bar][aria-hidden]`，第 `i` 根的高度取 `pattern[(i + tick) % pattern.length]`，经内联 `style.transform = scaleY(h)` 表达，`h` 最小 0.15 避免竖条消失；`transform-origin` 与过渡时长交皮肤。
5. 无障碍：根 `role="img"` + `aria-label` 表达录音中语义，竖条 `aria-hidden`；reduced 与空闲都留静态帧、不靠 CSS 隐藏。
6. 骨架零样式：不写外观 class；内联 `transform` 是数据映射（同 lattice-loader 注入 `--lattice-cell-delay`），颜色、宽度、圆角、间距、`transition` 时长全交皮肤。
