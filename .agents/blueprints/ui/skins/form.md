# Form 皮肤（app/ui/skins/form.tsx）

1. Form 本体无视觉外观：`<form>` 元素 `w-full min-w-0 flex flex-col gap-4`（结构车道，不设宽度上限，用户定 2026-12-01 移出内容容器车道）；结构槽默认类——body `grid justify-center gap-4`（列轨模板由骨架内联给出，`justify-center` 让列组在宽 form 内居中）、header `flex justify-center text-center`（用户定 2026-12-01 三槽居中：标题说明块居中、文字居中）、footer `flex justify-center gap-2`（操作按钮横排且居中，与 body 列组同一中轴）；`size` prop 已删除，宽度由 body 列轨（字段车道 20rem × columns）决定；`FormSubmit` 是 headless Button，直接叠 `buttonVariants.primary` 着主按钮角色——不另写按钮框；无 children 时补挂 `pure-icon` 类（与骨架自动属性同条件）。
2. 专属令牌：无。
3. 字段 chrome（`fieldChromeClasses` / `fieldFloatingLabelClasses`，随 Field 机制并入本文件承载）：root 承载字段行布局并同值上限 `w-full min-w-0 max-w-[20rem]`——与字段车道同值，水平布局下标签列与控件共占同一 20rem 行，字段行、控件、按钮三者同宽对齐（用户定 2026-12-01，skin-rules 16.2）；label / required / description / error 槽位随 root 的 `data-label-layout` 切换水平形态，error 槽绝对定位覆盖控件区。
