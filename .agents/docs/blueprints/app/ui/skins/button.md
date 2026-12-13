# Button 皮肤（app/ui/skins/button.tsx）

做什么：Button 皮肤——导出封装组件 `Button` 与 `buttonVariants`：复用骨架成品 `Button`，只供外观——变体串按 `data-variant` / `data-destructive` 经 `buttonVariants` 选取（primary 默认 / outline / text / destructive，见 3–6）；不自行组合零件。

## 组合

- [button](../components/button.md) — 使用其 `Button`、`ButtonProps`
- [cn](../utils/cn.md) — 使用其 `cn`

## 步骤

1. 导出封装组件 `Button` 与 `buttonVariants`：复用骨架成品 `Button`，只供外观——变体串按 `data-variant` / `data-destructive` 经 `buttonVariants` 选取（primary 默认 / outline / text / destructive，见 3–6）；不自行组合零件。另导出 `buttonTextFieldClasses`、`buttonTextFaceClasses`、`buttonDisabledTextFaceClasses`、`buttonTextIconFaceClasses` 与 `buttonSquareFieldClasses`，供字段触发件和骨架渲染的 text 图标钮复用同一帧与外观；纯图标 text 钮复用 `buttonTextIconFaceClasses`，不挂无可见文字的下划线。另导出紧凑变体串 `buttonCompactVariants`（与 `buttonVariants` 同键同选取机制），供 Popover / DropdownMenu 触发件等非 Button 宿主复用紧凑帧——宿主按自身 `data-variant` 取键。
2. 尺寸档位 `size`：`"regular"`（默认）与 `"compact"` 两档。紧凑档高度 `h-7`（28px）、横向内距 `px-2`、图标 `size-3.5`，圆角较 regular 降一档（用户定 2026-12-10：regular `rounded-md`、compact `rounded-sm`，紧凑降档），变体外观与文本档同机制（模块层按 `size` 组装帧，图标尺寸与高度/内距同源组串，禁止同元素两档图标类并存）；`size` 只换几何不改角色——compact 仍是完整按钮，变体、禁用、按压一律同机制。`size` 由消费方显式传，不做全局作用域（shadcn 口径：组件只出档位，防漏传靠规范约束）。
3. 帧类基础流 `inline-flex items-center justify-center gap-x-2`：buttonVariants 须被裸 `<a>` 整串穿戴（display 决定 h-control 是否生效），流自足成串；status 配置后的网格切换归骨架 `data-[status]:inline-grid`（specificity 胜帧类 flex），帧类不双写。高度恒 `h-control`（控制几何令牌，不骑数字乘道——乘道随 `--spacing` 逐案缩放会让 neo 按钮与 44px 控件车道断档）；帧圆角 `rounded-md`（用户定 2026-12-10：控件族回归圆角阶梯，按钮不固定胶囊——否则胶囊方案下 sm / md / lg 各档控件全成胶囊、阶梯失去区分度），px 读 `px-control-x`（字段族触发件同档同算式，见 `.agents/docs/schemes.md`「内边距补偿」第 1 条）；纯图标形态的样式作答归四案同构 utility `pure-icon`（`&[data-pure-icon=true]` 答方型 + 两轴内距清零，见 `.agents/docs/schemes.md`「共享角色类」第 4 条），不进帧基类——帧被全文字形态穿戴，携带即死代码（用户定 2026-11-23）；骨架钩子只发射 `data-pure-icon` 属性、零样式；皮肤 `Button` 与 `FormSubmit` 在无 children 时补挂 `pure-icon` 类（与骨架自动属性同条件），图标形态皮肤串（popover / command 触发、calendar / pagination 翻页、filter-combobox 四钮、transfer 移动、chat 动作）模块层直写该类，链接型穿戴处挂类并直挂属性；`p-0` 两轴一并归零防任何来源的纵向内距渗入（帧水平内距经 flex `min-width:auto` 的 min-content 把按高换算的宽度钳大，不清零正方形必失效）；命中即盒（命中区不越出视觉框，相邻件的间隙归间隙，不设外扩）；裸 `<button>` 零件（DialogClose / BannerClose / picker trailingClose）无钩子不导入，内距自答。图标尺寸由按钮统一强制 `[&_svg]:size-4`（单一数字乘道，随 `--spacing` 逐案定值、全端不缩放，图标/控件比例恒定；用户定 2026-11-23），icon 与 status.icon 同尺寸由此保证原位换标零位移。帧不声明 text-decoration：preflight 的 `a` 继承 text-decoration 默认即无下划线，`no-underline` 是同值冗余；长文作用域内裸 `a` 按钮承 `typo-link` 下划线，要去线由消费方自挂 `no-underline` 覆盖（用户定 2026-11-23）。帧文字档 `control-text`（字号 / 行高 / 标签声整档捆绑，见 `.agents/docs/schemes.md`「共享角色类」第 2 条）；链接型图标钮（裸 `a` / `Link` 整串穿戴）直挂 `data-pure-icon="true"` 并挂 `pure-icon` 类复用同一纯图标契约，禁手写 `px-0` / `aspect-square` 复写与 after 外扩命中（命中即盒）。帧基串 `buttonTextFieldClasses` 带字段车道同值上限 `max-w-[20rem]`（skin-rules 第 16 条 2 款的 320px 设备适配常量）：按钮与字段控件同宽上限，且与 Field chrome root 的字段行同上限对齐——表单场景按钮、字段行、控件三者同宽（用户定 2026-12-01 定稿）；自动宽度不受影响，上限随基底一处声明，buttonVariants 与 `buttonSquareFieldClasses`、`buttonCompactVariants` 等复用处同步生效。
4. primary（默认）：`primary` 强色实底 + `primary-foreground` 前景色 + `shadow-frame` 承重，hover 换 `primary-hover`——主按钮走 solid 方案（`primary` 深色档实底配 `primary-foreground` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4），不吃方案的包裹底与渐变填充；块状变体的抬升、悬停阴影、压平与按压阴影统一挂四案同构 utility `press-frame`，不再在皮肤串中展开四条状态类。
5. destructive（`data-destructive`）：`destructive` 背景色 + `destructive-foreground` 前景色 + 发丝描边 + `shadow-frame` 承重（可交换按钮一律承重，text 例外），hover 换 `destructive-hover`、文字色保持 `destructive-foreground`（`-foreground` 叠 `<status>` 与 `-hover` 两档背景实测均过 AA，见 `.agents/docs/schemes.md`「词表」第 3 条），描边不随悬停换档，焦点环转 destructive。
6. outline（`data-variant="outline"`）：`accent` 背景色 + `accent-foreground` 前景色（控件静置面归 background，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`）+ 发丝描边，hover 换 `accent` 背景色；另导出 `buttonSquareFieldClasses`——与 outline 同外观，圆角答 `rounded-md` 且省略 `px-pill-x`，供 command 触发件改挂 `px-control-x`，避免同元素两套横向内距竞争与圆角相互取消。
7. text（`data-variant="text"`）：无背景色、无框，有可见文字时文字色恒为 `foreground`，hover 加下划线（`underline-offset-4`）；纯图标 text 钮复用 `buttonTextIconFaceClasses`，不挂不可见下划线。不挂抬升/压平动效，不声明按压——text 角色零按压反应（按压由皮肤显式挂 `active:` utilities，text 不挂）。text 只有两种合法形态（用户定 2026-11-27）：①纯 text 文本——不改背景色，允许语义前景色：`data-destructive` 与 text 组合经 `pickVariant` 选 `destructiveText` 帧（纯文字 + `text-destructive` 前景 + destructive 焦点环 + hover 下划线，无背景无阴影，`focus-ring-destructive` 由焦点环令牌作答）；②text 按钮内套 chip 组成 chip 按钮（chip 形体与配色正本见 `.agents/docs/blueprints/app/ui/schemes/chip.md` 与 `content/docs/utility/chip.zh.mdx`）。禁给 text 按钮上背景色、阴影或边框。两形态示范：

   ```tsx
   <Button data-variant="text" onClick={onEdit}>编辑</Button>
   <Button data-variant="text" data-destructive onClick={onDelete}>删除</Button>
   <Button data-variant="text" onClick={onOpen}>
     <span className="chip bg-success text-success-foreground">已启用</span>
   </Button>
   ```
8. 禁用：`buttonVariants` 独立 `disabled` 与 `disabledText` 变体，`pickVariant` 在 `disabled` / `aria-disabled` 为真时直接选禁用变体，text 选 `disabledText`，不再从正常类串上叠加 `disabled:` 覆盖；`buttonCompactVariants` 同机制同键。块状禁用变体使用 `bg-disabled`、`text-disabled-foreground`、`cursor-not-allowed` 与禁用阴影；文字禁用变体保持透明背景、透明边框和无阴影，只换文字与光标。两者都不挂 hover / active / crush，也不使用 `pointer-events: none`；保留圆角档、控件高度与字号结构。`bg-disabled` 清空渐变填充；链接式按钮经 `aria-disabled` 与点击守卫达到同等阻断。
9. 专属令牌：无。
（frame 阴影）承载面阴影并入 `--shadow-unchecked`（引用 var(--shadow-frame)，随各案 frame 值走），不再单独挂 shadow-frame 类——可交互件必有阴影（neo design.md 阴影律）由令牌组合承担。
