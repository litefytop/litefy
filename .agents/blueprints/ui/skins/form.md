# Form 皮肤（app/ui/skins/form.tsx）

1. Form 本体无视觉外观：`<form>` 元素 `w-full min-w-0 flex flex-col gap-4`（结构车道，不设宽度上限，用户定 2026-12-01 移出内容容器车道）；结构槽默认类——body `grid justify-center gap-4`（列轨模板由骨架内联给出，`justify-center` 让列组在宽 form 内居中）、header `flex justify-center text-center`（用户定 2026-12-01 三槽居中：标题说明块居中、文字居中）、footer `flex justify-center gap-2`（操作按钮横排且居中，与 body 列组同一中轴）；`size` prop 已删除，宽度由 body 列轨（字段车道 20rem × columns）决定；`FormSubmit` 是 headless Button，直接叠 `buttonVariants.primary` 着主按钮角色——不另写按钮框；无 children 时补挂 `pure-icon` 类（与骨架自动属性同条件）。
2. 专属令牌：无。
3. 字段 chrome（`fieldChromeClasses`，随 Field 机制并入本文件承载）：root 承载字段行布局并同值上限 `w-full min-w-0 max-w-[20rem]`——与字段车道同值，字段行、控件、按钮三者同宽对齐（用户定 2026-12-01，skin-rules 16.2）；label（`block ps-2 select-none text-sm control-label`）/ required（`text-destructive-independent`）/ description / error 槽位固定单一形态，error 槽绝对定位覆盖控件区。
4. 浮动标签共享串 `fieldFloatingLabelClasses`（同一份供 Input / Textarea / NumberField 字段模式共用）：`absolute start-3 top-1 z-10 origin-left text-sm leading-5` 沉底浮起（MUI fieldset 缺口式，用户定 2026-12-08：浮起后标签嵌进 fieldset legend 撑出的描边缺口，`translate-y-2` 沉底与浮起两态保留）；`transition-[translate,scale,max-width] duration-sm ease-frame`（max-width 归 legend，见 `ui/skins/input.md` 第 1 条）；上浮读法走 CSS 兄弟选择器——同壳内 input / textarea `:focus` 或 `:not(:placeholder-shown)` 时 `translate-y-0 scale-75`（缩左上角原点缩小）。
   - 宿主判据（用户定 2026-12-08）：只有 `label` 有内容才走浮动档（空串 / `null` / `false` 视为无标签）。
   - 带前置插件时宿主叠常浮串 `fieldFloatingLabelPinnedClasses`（`translate-y-0 scale-75`，与上浮终态同串）——标签**恒在上、永不落下**（用户定 2026-12-08：前缀存在即激活态，没有“沉底 ↔ 浮起”两个状态，`prefix && !disabled` 即钉住，禁用不钉、走独立文字色档），让位不靠 x 定值偏移（前缀宽度随时可能变化，任何 `start-*` 魔数都会在宽文本前缀下失效），改由附件槽跟着值区下沉承担，见 `ui/skins/input.md` 第 5 条。
   - 禁用时宿主叠独立文字色档。
