# Cascader 皮肤（app/ui/skins/cascader.tsx）

做什么：Cascader 皮肤——字段框（Field 皮肤车道 + 面包屑行）+ 每层一个 `PopoverContent` 面板（内嵌 ListBox，面板与字段框等宽——`placement.matchWidth`；面板复用 `popoverClasses.content` 叠圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），内嵌列在补偿内边距内排布）；crumb 是 text 角色的文本按钮（`aria-expanded` 开合、`aria-current="step"` 当前级），选项行复用 ListBox 的行。

## 组合

- [cascader](../components/cascader.md) — 使用其 `Cascader`、`CascaderProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldClassesByState`、`fieldFloatingLabelClasses`
- [hint](./hint.md) — 使用其 `hintFooterClasses`、`hintKeyClasses`、`hintRowClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxViewportClasses`
- [popover](./popover.md) — 使用其 `popoverClasses`

## 步骤

1. 组合：字段框（Field 皮肤车道 + 面包屑行）+ 每层一个 `PopoverContent` 面板（内嵌 ListBox，面板与字段框等宽——`placement.matchWidth`；面板复用 `popoverClasses.content` 叠圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），内嵌列在补偿内边距内排布）；crumb 是 text 角色的文本按钮（`aria-expanded` 开合、`aria-current="step"` 当前级），选项行复用 ListBox 的行。
1a. 焦点环单源（用户定 2026-12-12，律见 `.agents/docs/blueprints/app/ui/skins/field.md` 第 2 条）：字段框走键盘车道 `fieldClassesByState(disabled, "keyboard")`（`has-[:focus-visible]:focus-ring`）+ `cursor-pointer` + 展开态 `has-[[aria-expanded=true]]:border-primary`（对齐 Select 的 `has-[[data-open]]`）；**框内触发钮一律 `outline-none`**，不再自绘焦点环——原先根上的 `focus-within:focus-ring` 已删除，双层环由此消失。禁用走 `fieldClassesByState(true)` 叠 `bg-disabled`（保留文档口径的禁用填充）。
1b. 标签：`label` 存在时 `fieldClassNames` 走 `fieldChromeClasses` + `fieldFloatingLabelClasses`（与 Select 同串，禁用叠 `text-disabled-foreground`）；**不提供 placeholder**（用户定 2026-12-12：field 与 placeholder 冲突），空值未聚焦时标签就停在值线上，是唯一的空态文案。
2. 宽度契约：深度由 tree 自动推导；根使用字段车道 `w-full min-w-0 max-w-[20rem]`，不设固定最小宽。`width` prop 可选，传入时根内联 `max-width: min(100%, width)` 覆盖默认上限（运行期值、类表达不了——内联例外，蓝图 rule 6 注明；不引入任何组件 CSS 变量）；未传时使用 320px 默认上限。面包屑行 grid 列数由骨架按当前 path + selected 动态计算（`repeat(cols, minmax(64px, 1fr))`），初始 1 列铺满字段，每增一级多一列，每列最小 64px，超长 ellipsis、行内滚动兜底。
3. 禁用观感：根与选项行分别选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，移除正常 hover / active 类；面包屑触发钮是壳内交互件（用户定 2026-11-28 双容器律），prop 禁用时挂 `pointer-events-none` 并由骨架 JavaScript 守卫阻断动作，禁用颜色由壳承担，指针命中禁用外壳。交互由原生 `disabled` 或骨架 JavaScript 守卫阻断，不使用 inert 实现禁用。
4. 文字色：字段框走 `fieldFrameBaseClasses`（描边 + 透明面 + `text-foreground`），不再自写 `bg-background` / `shadow-base`（与 Select 同壳，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`）；面包屑与箭头默认 `text-foreground`，当前级只加字重，不用无背景的 `hover:text-accent-foreground`；禁用态用独立禁用类串。
5. 键盘提示车道（用户定 2026-12-11）：面板底部 footer 提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`←` 配 "Back"、`esc` 配 "Close"（骨架渲染，aria-hidden 装饰行）；骨架键盘导航见 components/cascader.md。
6. 专属令牌：无。
