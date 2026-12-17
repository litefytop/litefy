# ShaderBackground 着色器背景（app/components/shader-background.tsx）

做什么：展示区装饰底层——WebGL 极光流场铺在容器底部，不承担语义；装饰边界、预算与减动效契约见 deliver `references/decoration.md`。

## 组合

- [cn](../ui/utils/cn.md) — 使用其 `cn`
- [use-motion-preference](../ui/utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

- 导出单件 `ShaderBackground`，渲染 `div[aria-hidden="true"]` 容器（`pointer-events-none size-full`），effect 在容器内自建并追加 `canvas[aria-hidden="true"]`——每次挂载拿独立上下文；定位由消费方承担（`absolute inset-0` 包装）；Props：`speed`（默认 `0.12`）、`strength`（最大混合比，默认 `0.25`）、`className` 透传。
- 颜色全出令牌：底色读 `--muted`，流场四色读 `--primary` / `--primary-hover` / `--info` / `--accent`；运行期经计算样式取值，用 1×1 canvas 2d 采样转 sRGB，文件内不写色值。
- 渲染：全屏三角形 + simplex fbm 域扭曲流场，四色按噪声场插值后以 `strength` 封顶混入底色，叠轻微噪点打散色带；片元内插值近似 oklab 混合权重。
- 预算：分辨率上限 `min(devicePixelRatio, 1.5) × 0.75`；IntersectionObserver 离屏即停 rAF，`document.visibilitychange` 隐藏即停；ResizeObserver 随容器重设背板尺寸。
- 减动效：`useMotionPreference().reduced` 为真停循环、只渲一帧静态画面；偏好恢复即回循环。
- 主题切换：MutationObserver 观察根元素 `class`（日夜档）→ 重新采样令牌色。
- 兜底：WebGL 上下文不可用 → 不渲 canvas，改渲 `bg-muted` 填充车道 div（静态）。
- 卸载：取消 rAF、断开全部观察器、移除自建 canvas、`WEBGL_lose_context` 释放上下文。