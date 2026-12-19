# Cascader 皮肤（app/ui/skins/cascader.tsx）

做什么：Cascader 皮肤——字段框（Field 皮肤车道 + 面包屑行）+ 每层一个 `PopoverContent` 面板（内嵌 ListBox，面板与字段框等宽——`placement.matchWidth`；面板复用 `popoverClasses.content` 叠圆角补偿 `p-[calc(var(--radius-md)/2)]`，见 `schemes.md`「浮层与面板」第 1 条）；crumb 是 text 角色的文本按钮（`aria-expanded`、`aria-current="step"`），选项行复用 ListBox 的行。

## 组合

- [cascader](../components/cascader.md) — 使用其 `Cascader`、`CascaderProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldClassesByState`、`fieldFloatingLabelClasses`
- [popover](./popover.md) — 使用其 `popoverClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxViewportClasses`

## 步骤

1. 组合：字段框 + 每层 PopoverContent 面板（内嵌 ListBox）；面包屑按钮与选项行复用各自零件。
1a. 焦点环单源（见 `skins/field.md` 第 2 条）：字段框走键盘车道 `fieldClassesByState(disabled, "keyboard")` + `cursor-pointer` + 展开态 `has-[[aria-expanded=true]]:border-primary`；**框内触发钮一律 `outline-none`**，不自绘焦点环。禁用走 `fieldClassesByState(true)` 叠 `bg-disabled`。
1b. 标签：`label` 存在时 `fieldClassNames` 走 `fieldChromeClasses` + `fieldFloatingLabelClasses`（禁用叠 `text-disabled-fg`）；**不提供 placeholder**，空值未聚焦时标签停在值线上即唯一空态文案。
2. 宽度契约：根使用字段车道 `w-full min-w-0 max-w-[20rem]`，不设固定最小宽。`width` prop 可选，传入时根内联 `max-width: min(100%, width)` 覆盖默认上限（内联例外，蓝图 rule 6 注明；不引入组件 CSS 变量）；未传时 320px 默认上限。面包屑行 grid 列数由骨架动态计算（`repeat(cols, minmax(64px, 1fr))`），初始 1 列铺满字段，每列最小 64px，超长 ellipsis、行内滚动兜底。
3. 禁用观感：根与选项行分别选独立禁用类串（禁用色 + `cursor-not-allowed`，移除 hover / active）；面包屑触发钮是壳内交互件，prop 禁用时挂 `pointer-events-none` 并由骨架 JS 守卫阻断，禁用颜色由壳承担。不使用 inert。
4. 文字色：字段框走 `fieldFrameBaseClasses`，不自写 `bg-background` / `shadow-base`；面包屑与箭头默认 `text-foreground`，当前级只加字重；禁用态用独立禁用类串。
5. 键盘提示车道：cascader 左右键换级是非默认自定义交互，提示保留。面板浮层根加 `@container` 使其成为查询容器；footer 三槽本文件内联自答——`flex-nowrap`（不换行）、`@max-[18rem]:hidden`（容器宽度不足一行的自然宽度就整条隐藏），顶部发丝分隔、触屏与窄视口整条隐藏；`hint` 行串 `items-center gap-x-2 whitespace-nowrap text-xs text-foreground`；`hintKey` `kbd bg-muted text-muted-fg`。内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`←` 配 "Back"、`esc` 配 "Close"（骨架渲染，aria-hidden 装饰行）。`@container` 与 `@max-[18rem]` 走 Tailwind 4 原生容器查询变体，不新增令牌。
6. 专属令牌：无。