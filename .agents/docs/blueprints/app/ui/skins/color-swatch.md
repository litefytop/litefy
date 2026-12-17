# ColorSwatch 皮肤（app/ui/skins/color-swatch.tsx）

做什么：ColorSwatch 皮肤——骨架复用 `SegmentGroup`（不另立骨架文件）——radiogroup 语义、roving 方向键、受控 / 非受控全部继承；导出一个成品 `ColorSwatch`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [segment](../components/segment.md) — 使用其 `SegmentGroup`、`SegmentGroupProps`

## 步骤

1. 二次封装：同「做什么」。
2. 组布局：根节点挂 `flex w-fit flex-wrap items-center`（消费方 `className` 并入不覆盖）——色样靠盒对齐排成一条直线、窄容器流式换行。
3. 选项通道：消费方传 `{ value, label, color, disabled }`（`color` 为 CSS 颜色字面值，运行期数据）；皮肤映射为 Segment 选项——`style` 携带内联 `--swatch-color`，并以内联覆盖 `--shadow-checked` 注入同色外环（运行期值内联例外），`label` 保留为无障碍名、经 `text-transparent` 隐去字形；同源挂 `title`（消费方 `attrs` 可覆盖）。
4. 色样：24px 色块（`size-6`）+ `rounded-md` 方圆角档（固定色方案转直角），填充读 `--swatch-color`，发丝描边防浅色融底；间距 `m-1`。
5. 选中：共享 `shadow-checked` 双层环，环色经内联覆盖为色样同色；`aria-checked` 变体挂接（Segment 骨架发 `aria-checked` 不发 data-*）。
6. 无 hover 观感态——选中环是唯一强调反馈，悬停不升档阴影、不做位移；`title` 属信息层；焦点环显式挂 `focus-visible:focus-ring-halo`（见 `schemes.md`「共享角色类」第 6 条：选中环占 0–4px 足迹，焦点环外移到 6px 起的带、只画 outline；外移 6px 落在相邻色样 8px 外边距带内）。
7. 禁用观感：每个色样按 `option.disabled` 选独立禁用类串，替换正常背景、选中环、hover 与焦点类，保留尺寸、圆角和边框，显式 `cursor-not-allowed`；禁用时 `--swatch-color` 与选中环改读 `disabled` 令牌、关闭彩色选中环；交互由骨架原生 `disabled` 阻断，不用 `pointer-events: none` 或 `dim`。
8. 专属令牌：无——颜色全部来自运行期数据。
（neo 阴影）承载面挂 `shadow-frame`，minimal 无此工具类不渲染。