# Group 皮肤（app/ui/skins/group.tsx）

1. 容器：`grid w-fit grid-flow-col auto-cols-fr`——零间距横向网格，列等宽（取最宽子件），子件等高拉伸。
2. 子件圆角由根串 `group-seam` 对应的子选择器原子类收编（用户定 2026-12-03，`group-seam` 从共享 utility 回写本皮肤）：中间件（非首非末）四角归零；首件 end 侧两角归零（start 侧保留原值）；末件 start 侧两角归零（end 侧保留原值）；`:not(:first-child)` / `:not(:last-child)` 双守卫——独子不削角；端帽读成员自带圆角档（首左末右胶囊观感）。实现为根类串上的 `[&>*]:...` 形式任意变体，不占 `base.css` 全局 utility。
3. 内部状态禁令（用户定 2026-12-05）：子件一律无阴影——`[&>*]:shadow-none!` 带 important 硬禁，盖过子件自带的 `shadow-frame` 及 hover/active 换档（`press-frame` 的 `hover:shadow-frame-hover`、`active:shadow-frame-active` 靠伪类加权会反超普通 child 变体，故必须 `!`）；子件 hover 禁止抬高——`[&>*:hover]:translate-none!` 盖过 `press-frame` / 卡片类的 `hover:lift`；按压 `active:crush` 不禁。胶囊观感的容器阴影（根上 `shadow-frame`）保留。
4. 不写分隔线、不写间距、不写边框重叠、不做内间距补偿——端距/补偿由消费方自理；纯图标子件与胶囊端帽组合会顶破圆弧，此类场景消费方弃用 Group，自行在调用点做小圆角拼接：容器只定位不设底（无背景、无阴影），子件保留各自 outline 面（边框、背景、阴影），`[&>*+*]:-ms-px` 接缝，首件 `rounded-s-md rounded-e-none`、末件 `rounded-e-md rounded-s-none`（用户定 2026-12-05，docs-shell 悬浮条按此实现，不复用本组件）。
5. 本期只做横向；垂直与外壳内连接（如 NumberField 步进钮与外壳圆角的联动）另立待定项。
6. 专属令牌：无。
