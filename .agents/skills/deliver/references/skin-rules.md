# 皮肤通用外观律（app/ui/skins/**）

1. 本文件约束所有皮肤 utility 串；方案取值看 `design.md`，无障碍下限看 `.agents/skills/check-ui-rules/SKILL.md`，令牌契约看 `.agents/docs/schemes.md`——已有律只引用不重复。
2. 视觉数值一律解析到令牌或命名档位：禁字面量色值（`#hex`、调色板类）、任意阴影（`shadow-[…]`）、自造阴影 / 圆角 / 间距档。
3. 语义色只表达状态，不作装饰、不当层级。
4. 组件默认样式只可经显式 props / 覆盖通道改写，禁隐式篡改底层全局样式。
5. 图标只用库内置图标组件，禁 emoji 当图标；禁渐变文字、渐变按钮、装饰性色块。
6. 成品与零件二选一：选了成品就禁再往 children 放它自己的零件（Dialog 已内置关闭按钮）；禁 Tabs 套 Tabs、Drawer / Popover 冒充侧栏。
7. 静态件（非交互内容）禁 hover 动效。
8. 禁后代选择器（`[&_svg]:size-*`）定消费方传入图标（`leading` / `trailing` / `icon` / `prefix`）的尺寸；皮肤自己的图标盒用 `size-*` 定档；骨架渲染节点 `[&_svg]:size-full` 吃满许可（如 `app/ui/skins/tree.tsx` 的 `icon`）。
9. 已删颜色槽位缺省不新增使用（词表见 `.agents/docs/schemes.md`「词表」第 1 条）；恢复前存量消费随组件重构清除。
10. 皮肤不自带定位类（`relative` / `absolute` 等）：仅组件自身渲染脱离文档流的子元素（伪元素命中区、绝对定位槽位）需要锚点时按该形态条件补写，写成同变体普通类，让消费方定位类经合并写胜出。
11. 形态复用优先：出现与既有变体同形态的串（文字钮、图标钮、危险钮等）一律引用既有变体（如 `buttonVariants`）再叠加差异 utilities；差异只写确实不同的部分。
12. 纵向间距按排布形态定，不设全局禁令：
   - 行式列表（menu / list / 设置行一族）默认 `not-last:border-b-hair` 分隔线 + `py-snug` 撑命中区，不插 `gap-y`（会断分隔线、留点不到的死区）；要留白节奏由消费方显式取舍。
   - 卡内「文本 + 控件」纵向衔接由行高 / 行高档 + 小块外距承担（`fieldChromeClasses` 的 `[&>*+*]:mt-1`）；尽量不引入 `gap-y`。
   - 分组靠分隔线与组眉（第 15 条），不靠留白。
   - 非行式交互件两轴 gap 都可用（滑块、工具栏、chip 流、chat / timeline 内容块）；换行流式组两轴都写。承载面容器（card / dialog）内排版必须自带默认纵向 gap（`gap-4`），不靠消费方补。
13. 间距走 Tailwind 数字乘道，禁自造间距令牌与命名档；栅格基础值全端恒定（`schemes.md`「风格包形态」第 6 条，取值见 `design.md` Layout §1）：
    1. 内外层级：组内间距 < 组间间距（`gap` < `mt`、控件 `px` < 控件间 `gap`），至少差一档（4 单位）。
    2. 大容器（card / dialog）内边距固定 `p-4`，不设容器查询升档；体量与形态差异由圆角档承担。
    3. 输入类控件内部保留横向内边距，禁贴边；固定格子（OTP）按格档例外。
    4. 组合输入类（group + input + icon）整面一层：字段壳承载整面背景（凸起档 `bg-background text-foreground`，见 `elevation.md`「选色与配对律」第 2 条）与框线；容器不设独立框距令牌（`p-well` 已撤，四案同答 0）；文字内边距 `px-3` 记在内层输入元素，附件（addon / 图标钮）自带 `px-3`；内层输入与附件透明、继承壳文字档（占位符 `placeholder:text-inherit`），纵向不加内距（`items-center` + 拉伸）。
    5. 宽度按第 16 条。
14. 下拉面板宽度两车道：y 轴锚定（随触发器上下开合）→ 精确同宽，`data-float-match-width` 锁触发器宽（Select / Combobox / ComboboxField）；x 轴自由（可横移）→ 不锁宽，固定档（DropdownMenu / ContextMenu / Menu 子面板 `w-48`）。
15. 分组标签（菜单 / 列表组眉）统一：`font-mono font-strong`（比交互正文重）+ `tracking-label` + `case-label` + `text-muted-fg`，`py-snug`、`text-sm leading-5` 与行同高同节奏；靠字族与字重区分，不靠字号差。
16. 宽度先选车道再取值，同一元素只写一条车道、一枚 `max-w-*`；多个上限合成 `min()`。任意值内禁空格，calc 空位写 `_`：
    1. 行宽车道——连续阅读正文：`max-w-[40em]`，随字号不随栅格。
    2. 字段车道——Input / Password / NumberField / Select / MultiSelect / Combobox / Cascader / ComboboxField / DatePicker / DateRangePicker / FilterCombobox / Upload：`w-full min-w-0 max-w-[20rem]`（320 设备常量，不随 `--spacing` 缩放，无固定最小宽，父容器更窄自动收缩）。字段行（Field chrome root）同上限，行、控件、按钮三者同宽对齐。Textarea 是块级控件，不在字段车道：`w-full min-w-0` 不限宽，字段根与 Field chrome root 都去 20rem 上限，需收窄由消费方覆盖。
    3. 内容容器车道——独立内容块用 `w-full min-w-0` + 固定 rem 上限：`sm` 20rem、`md` 24rem、`lg` 28rem、`xl` 32rem，Transfer 另加 `2xl` 40rem。默认 Card 24rem、ListBox 28rem、Chat 32rem、Transfer 40rem；可经尺寸 prop / `className` / `classNames.root` / `style` 覆盖。Form 不在此车道：`<form>` 为 `w-full` 结构车道，字段网格列轨读 20rem，列数由 `columns` 定、列组居中、按钮归 footer。
    4. 结构车道——Banner / Callout / Accordion / Collapse / Details，以及图表、量具、表格、树、页签、步骤、时间线：`w-full min-w-0`；内部滚动或换行负责窄容器，根不加固定最小宽。
    5. 浮层车道——popover 类按内容取宽，`max-w-[min(20rem,calc(100vw_-_1rem))]`，无固定最小宽；锚定字段的浮层可精确同宽。Dialog 默认 `max-w-[28rem]` 并受 stage 宽度让位；Drawer 主轴 `w-full` / `h-full` + 20 / 24 / 32rem 上限 + `min-w-0` / `min-h-0`。
    6. 定档车道——固定形态控件、Toc 固定栏、纸张与内部结构尺寸走 `--spacing` 数字乘道；控件级小容器取 11 的倍数，容器级取 16 的倍数。`min-w-control`、`min-w-11`、`size-*` 属内部稳定尺寸，不作通用根最小宽。
    7. 消费方只在需改语义默认值时覆盖，不重复默认档位；宽度 prop 运行期值可用内联样式，组件必须允许后写的 `style` 覆盖。
    8. 宽度稳定律：文档流中控件的宽 / 高固定档位，禁内容驱动自适应宽度——选中文案、计数、徽标数字变化不得改变控件宽度（父级定档 + 控件内 truncate）；trigger 型控件状态文案变化时必须处于定宽容器内。
17. 光学修正写成可计算式：
    1. 同心圆角：内圆角 = 外圆角 − 外件内边距 − 外件边框宽。方案 `:root` 静态派生 `--radius-field-inner`（契约见 `schemes.md`「圆角」第 4 条），皮肤只经 `rounded-(--令牌)`（角位 `rounded-s-(--令牌)`）引用，不写 calc 任意值；`max(0px,…)` 钳位在令牌定义内，无圆角方案自然归零；方案 CSS 间距写 `var(--spacing)*N`，新容器壳同式补派生令牌。
    2. 只有确实嵌套的两层写这条式子（面板里的卡片、输入区里的附件块）；同层并列件各取自己的圆角档。
    3. 图标与文字同排按视觉重心对齐（`items-center` 是几何居中，字形基线与图标外框不等高时由皮肤给图标盒定档补差），不靠消费方塞 margin。
18. 相连堆叠的条目不各自带阴影：整组投影归外根容器，条目间用分隔线；要每件独立投影就断开相连（留白或间距），别让阴影投进相邻件（手风琴先例）。
19. 状态档成对书写：换背景档就在同串写配对前景——`hover:bg-accent` 必带 `hover:text-accent-fg`，`data-[active]:bg-primary` 必带 `data-[active]:text-primary-fg`，`data-[highlighted=true]:bg-accent` 同理。同一 `-foreground` 对静置背景与 `-hover` 档都过 AA，日 / 夜不必再切文字色。填充态留在同族 `-hover` 档；边界见 `elevation.md`「交互态」与「选色与配对律」，门禁 `scripts/check-color-pairs.mjs` 逐案核。
20. 字段前后缀插槽（Field 的 `prefix` / `suffix`，字段控件的 `leading` / `trailing`、`suffix` 覆层与输入条后缀段）内的一切控件无 hover 外观反馈（用户定 2026-12-17）：不写任何 `hover:` 变体（背景、前景、下划线、阴影抬升、透明度都算），只保留 `cursor-pointer` 与字段根单源焦点环；禁用态不挂 hover。