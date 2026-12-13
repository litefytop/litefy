# Switch 皮肤（app/ui/skins/switch.tsx）

做什么：Switch 皮肤——label 行盒承担 44 下限（`min-h-control`），隐藏 input 保持 `size-6` 居中（`opacity-0`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [switch](../components/switch.md) — 使用其 `Switch`、`SwitchProps`

## 步骤

1. 命中区车道：label 行盒承担 44 下限（`min-h-control`），隐藏 input 保持 `size-6` 居中（`opacity-0`）。
2. 轨道：`w-10 h-5` 全圆 + `bg-track` 轨道底色（用户定 2026-12-10 方案 B：从 `bg-muted` 改读从画布派生的共享令牌 `--track`，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」）；轨已有 `shadow-frame` 承载壳层阴影，不另叠 `shadow-track`（避免两套阴影打架）；勾选（`data-[checked=true]`）背景转 `primary`（solid 方案，用户定 2026-12-05）；颜色过渡走 `motion-frame`（方案自答：minimal 颜色渐变 150ms，neo 按其动效律色值硬切）；焦点环 `has-[:focus-visible]:focus-ring`。
3. 滑块：`size-5` 圆块（与轨高齐平）+ `bg-background` background + 发丝描边 + `shadow-faint` 微浮；位移过渡 `transition-transform duration-frame ease-frame`（只动 transform，时长与缓动走方案帧动效令牌，reduced-motion 归零），双态显式平移：未选 `translate-x-0`、勾选 `translate-x-5`（行程 = 轨宽 40 − 滑块径 20，纯阶梯档无令牌）——双向均有具体值，保证开与关两个方向的过渡插值。
4. label 行：`text-base` + `font-label` + `gap-x-2`。
5. 禁用观感：轨道、标签与 input 按 `disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`；保留轨道、滑块与边框结构，thumb 的装饰性 `pointer-events-none` 保留。
6. 专属令牌：无。
（neo 阴影）承载面挂 shadow-frame——可交互件必有阴影（neo design.md 阴影律），minimal 无此工具类不渲染、零回归。
