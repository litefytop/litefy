# Capsules 胶囊（app/ui/schemes/base.css 的 `@utility capsules`）

蓝图：schemes.md「共享角色类」第 6 条接缝捆绑与「风格包形态」第 5 条跨组件角色清单在本文件展开（对齐 card.md / kbd.md 先例）。

1. 定位（用户定 2026-12-11，Group 皮肤组件去组件化为纯样式类）：无组件、无导出、无安装、无 registry 条目——类名即约定；原生容器挂 `capsules` 得分段簇壳，子件用任意兄弟元素（按钮、chips 等），`role="group"` 与 `aria-label` 由消费方写在原生容器上（Field 的 `role="group"` 语义同源自答，见 `components/field.md`）。原 `app/ui/components/group.tsx`（Group）与 `app/ui/skins/group.tsx`（Group 皮肤）退场，`content/docs/component/group` 文档页迁 `content/docs/utility/capsules`。
2. `@utility capsules` 只答簇壳结构：零间距横向网格 `grid w-fit grid-flow-col auto-cols-fr`、子件 `[&>*]:min-w-0`（列等宽取最宽子件、等高拉伸）；外壳圆角 `rounded-md`（读圆角阶梯令牌，控件族禁胶囊）+ 容器投影 `shadow-frame` 归外层。
3. 接缝三律由任意变体收编（用户定 2026-12-03）：中间件四角归零、首件 end 侧两角归零、末件 start 侧两角归零；`:not(:first-child)` / `:not(:last-child)` 双守卫——独子不削角，端帽读成员自带圆角档；相邻子件 `[&>*+*]:-ms-px` 重叠一条防接缝露底。
4. 子件状态禁令：`[&>*]:shadow-none!` 硬禁子件阴影（盖过 `shadow-frame` 与 hover / active 换档），`[&>*:hover]:translate-none!` 硬禁子件 hover 抬高；投影归容器一体。
5. 配色不进 utility（schemes.md 风格包形态 5 同律）：子件自挂 `bg-*` / `text-*`（如按钮 outline 变体类串），消费串经 `cn` 合并、覆盖照常生效；不写分隔线、不写间距、不做内间距补偿——纯图标子件与端帽组合顶破圆弧时，消费方弃用本形态在调用点自行小圆角拼接。
6. 本期只做横向；垂直与外壳内连接另立待定项。
7. 专属令牌：无——全部读既有令牌（圆角阶梯、`shadow-frame` 系）。
