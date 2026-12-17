# Switch 皮肤（app/ui/skins/switch.tsx）

做什么：Switch 皮肤——label 行盒承担 44 下限（`min-h-control`），隐藏 input 保持 `size-6` 居中（`opacity-0`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [switch](../components/switch.md) — 使用其 `Switch`、`SwitchProps`

## 步骤

1. 命中区车道：同「做什么」。
2. 轨道：`w-10 h-5` 全圆 + `bg-track`（读 `--track`，见 `schemes/elevation.md`「轨道车道」）；不另叠 `shadow-track`；勾选（`data-[checked=true]`）背景转 `primary`；颜色过渡走 `motion-frame`；焦点环 `has-[:focus-visible]:focus-ring`。
3. 滑块：`size-5` 圆块 + `bg-background` + 发丝描边 + `shadow-faint`；位移过渡 `transition-transform duration-frame ease-frame`（只动 transform，reduced-motion 归零），双态显式平移：未选 `translate-x-0`、勾选 `translate-x-5`。
4. label 行：`text-base` + `font-label` + `gap-x-2`。
5. 禁用观感：轨道、标签与 input 按 `disabled` 选独立禁用类串，禁用色 + `cursor-not-allowed`；保留轨道、滑块与边框结构，thumb 的装饰性 `pointer-events-none` 保留。
6. 专属令牌：无。
（neo 阴影）承载面挂 `shadow-frame`，minimal 无此工具类不渲染。