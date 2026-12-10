# Group 皮肤（app/ui/skins/group.tsx）

本文件只承载一种外观：默认导出 `Group` = 分段 chip 按钮簇（用户定 2026-12-09：group 就是 group，demo 展示按钮簇；2026-12-10 去胶囊，外壳圆角回归阶梯答 `rounded-md`；字段框类串迁至 `skins/field.tsx`，见 `skins/field.md`）。

1. 容器：`grid w-fit grid-flow-col auto-cols-fr`——零间距横向网格，列等宽（取最宽子件），子件等高拉伸。
2. 子件圆角由根串的 `[&>*]:...` 任意变体收编（用户定 2026-12-03）：中间件四角归零；首件 end 侧两角归零、末件 start 侧两角归零；`:not(:first-child)` / `:not(:last-child)` 双守卫——独子不削角；端帽读成员自带圆角档。不占 `base.css` 全局 utility。
3. 内部状态禁令（用户定 2026-12-05）：`[&>*]:shadow-none!` 硬禁子件阴影（盖过 `shadow-frame` 与 hover/active 换档），`[&>*:hover]:translate-none!` 硬禁子件 hover 抬高；容器自身 `shadow-frame` 保留。
4. 不写分隔线、不写间距、不写边框重叠、不做内间距补偿——纯图标子件与胶囊端帽组合会顶破圆弧，此类场景消费方弃用本形态，在调用点自行小圆角拼接（容器只定位不设底，子件保留各自 outline 面）。
5. 本期只做横向；垂直与外壳内连接另立待定项。
