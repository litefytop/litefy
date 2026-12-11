# Cascader 皮肤（app/ui/skins/cascader.tsx）

1. 组合：根（字段框 + 面包屑行）+ 每层一个 `PopoverContent` 面板（内嵌 ListBox，面板与字段框等宽——`placement.matchWidth`；面板复用 `popoverClasses.content` 叠圆角补偿 `p-[calc(var(--radius-md)/2)]`（律见 `ui/schemes.md`「浮层与面板」第 1 条），内嵌列在补偿内边距内排布）；crumb 是 text 角色的文本按钮（`aria-expanded` 开合、`aria-current="step"` 当前级），选项行复用 ListBox 的行。
2. 宽度契约：深度由 tree 自动推导；根使用字段车道 `w-full min-w-0 max-w-[20rem]`，不设固定最小宽。`width` prop 可选，传入时根内联 `max-width: min(100%, width)` 覆盖默认上限（运行期值、类表达不了——内联例外，蓝图 rule 6 注明；不引入任何组件 CSS 变量）；未传时使用 320px 默认上限。面包屑行 grid 列数由骨架按当前 path + selected 动态计算（`repeat(cols, minmax(64px, 1fr))`），初始 1 列铺满字段，每增一级多一列，每列最小 64px，超长 ellipsis、行内滚动兜底。
3. 禁用观感：根与选项行分别选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，移除正常 hover / active 类；面包屑触发钮是壳内交互件（用户定 2026-11-28 双容器律），prop 禁用时挂 `pointer-events-none` 并由骨架 JavaScript 守卫阻断动作，禁用颜色由壳承担，指针命中禁用外壳。交互由原生 `disabled` 或骨架 JavaScript 守卫阻断，不使用 inert 实现禁用。
4. 文字色：根 `bg-background` background 配 `text-foreground`（控件静置面归 background，见 `ui/schemes/elevation.md`）；面包屑与箭头默认 `text-foreground`，当前级只加字重，不用无背景的 `hover:text-accent-foreground`；禁用态用独立禁用类串。
5. 键盘提示车道（用户定 2026-12-11）：面板底部 footer 提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`←` 配 "Back"、`esc` 配 "Close"（骨架渲染，aria-hidden 装饰行）；骨架键盘导航见 components/cascader.md。
6. 专属令牌：无。
