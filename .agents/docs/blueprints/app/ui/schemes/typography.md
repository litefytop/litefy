# Typography 排版域（app/ui/schemes/<slug>/index.css）

蓝图：schemes.md rule 8 第 ⑤ 块的 `typo-*` 家族与第 ⑥ 块的长文作用域在本文件展开。

1. 定位：排版域只答「字符」——字号 / 行高 / 字距 / 字重 / 文字色，外加 code 与 link 的完整观感、list 的列表呈现（缩进与 `&:is(ul)` disc / `&:is(ol)` decimal 嵌套符号，preflight 清空后必须自带）、quote 的左边线与内边距。间距（块间margin）、边框线、表格、分隔线、行宽一律不属于排版域。
2. 两种用法、一套视觉——
   - 单挂：`typo-h1` ~ `typo-h6`、`typo-headline`、`typo-kicker`、`typo-body`、`typo-quote`、`typo-list`、`typo-code`、`typo-link`、`typo-inline-link`、`typo-overline`、`typo-secondary` 十六枚 `@utility`，任意元素单独挂即得该角色完整观感。
   - 区域：`typography` 类挂容器，由 `@layer base` 的 `@scope (.typography) to (.not-typography)` 把同一批 `@apply typo-*` 套到子孙的 h1–h6、p、ul/ol、blockquote、code、a 上；域内不含任何 margin 与结构样式，`.not-typography` 为逃生口；`pre code` 复位保留（pre 内 code 不吃芯片观感，属纠错非节奏）。
3. 链接档观感（用户定 2026-12-11 三定、四定）：按落点分两档，不共用一套——
   1. 导航档 `typo-link`：主色文字、静置无下划线、hover 下划线（offset 一格）；行尾 ArrowUpRight 导航箭头——`::after` 内联块 + mask 内联 SVG（lucide arrow-up-right 正本字形），尺寸 `--spacing`×3.5、箭头色 `muted-fg`、与文字间距一格、`vertical-align` -0.125em 随行对齐；箭头是 atomic inline，不吃文字下划线。链接整体不内折行：`white-space: nowrap`，文本与箭头不分离，折行时整枚链接换行。
   2. 正文档 `typo-inline-link`：在导航档全部观感之上常显下划线（offset 一格），hover 把下划线抬高一档（`--spacing`×2）。下划线是长文里链接唯一的非颜色识别符号——minimal 默认档主色 `oklch(20.5%)` 与正文 `oklch(14.5%)` 只有 1.19:1，flat-minimal 浅色 17.5% / 39.1% 是 2.14:1，均低于 WCAG 1.4.1 判「靠颜色可辨」所需的 3:1，箭头只标终点、不标起点，颜色与箭头都不足以替代下划线（实测值，2026-12-11 量）。
   3. 落点（用户定 2026-12-16）：`typography` 作用域内的 `a` 与站点件文字导航链接统一为「文本色 + 常显下划线 + 行尾随字色箭头」：`@apply typo-inline-link focus-visible:focus-ring`，常态 `color: var(--color-foreground)`，hover 换 `var(--color-primary-hover)` 且下划线偏移固定 `calc(var(--spacing) * 1)`（不抬升），`::after` 箭头色 `currentColor`。mdx 正文链接写普通 markdown 链接自动获得；站点件文字链接手写 `<a>` 沿用同一套 `typo-inline-link focus-visible:focus-ring text-foreground hover:text-primary-hover hover:[text-underline-offset:calc(var(--spacing)*1)] [&::after]:bg-current` 类串。页尾按钮、侧栏与 toc 不吃链接档。
   4. 单源：正文档以 `@apply typo-inline-link` 起头，再覆盖颜色、hover 偏移与箭头色，不复制导航档本体；两档共用同一份箭头与不折行规则。
4. 标题阶梯律（用户定则）：长文阅读层级的 h1–h6 字号逐级递减，下限为正文——任何标题档都不小于正文（h6 ≥ 1rem），深层级标题靠字重与字号双通道分层；headline / kicker / overline 是展示与标注角色，不在标题阶梯内（overline 保持「标注小于标题」）。
5. headline 展示档：落地页与展示页首屏的唯一大标题（首页 hero、404 大字、方案 showcase 首屏题），每屏至多一个。与相邻档的分界——h1 是长文阅读层级的顶格档（文档页标题），headline 是首屏展示级大字、不是阅读角色：只单挂、不进长文作用域，区域映射不含它。字号读 `--text-headline`（流动值 `clamp(2.25rem, 1.5rem + 3vw, 3.75rem)`，示例值：小屏约 2.25rem、768px 约 2.9rem、1200px 起顶到 3.75rem，四案同答），行高读 `--leading-headline`、字距读 `--tracking-headline`（字号越大行高越小、字距越紧，字距用 em），三令牌与字重每案必答；headline 靠 clamp 连续自适应视口，文字档不随视口或指针变动（文字档不动律照旧，几何 ramp 已废，第 12 条）。
6. overline 眉标档：分区眉标（showcase 分区题、文档分区之上的标注行），单行小字，与它标注的 h1 / h2 保持「标注小于标题」的层级。与相邻档的分界——`--text-label` 机制族（`font-label` / `case-label` / 四轴捆绑 `control-label`）是控件与字段标签、随控件走；`overline` 是排版展示角色：大写、最宽字距、小字号，只单挂、不进长文作用域，区域映射不含它。字号读 `--text-overline`、字距读 `--tracking-overline`（em），行高读 `--leading-label`（单行小字与标签同一行盒答案，不另设令牌）；大写内建于角色本体，字重每案必答。
7. kicker 引导档：首屏 headline 之上的引导行（hero 眉标），黄金比展示档——字号 = 正文 × φ（1.618），取斐波那契 13/8 有理近似答 `1.625rem`（正文 16px 下整 26px、无小数，示例值；链上再 ×13/8 得 42.25，落在 headline 流动区间 [2.25rem, 3.75rem] 内，链路自洽）；大写与最宽字距承 overline 的声腔，字距复用 `--tracking-overline`（em 随字号缩放）、行高读 `--leading-headline`（展示档行盒），字号读 `--text-kicker`，字重每案必答。只单挂、不进长文作用域。与 overline 的分界：kicker 与 headline 配对、比正文大；overline 与 h1 / h2 配对、比正文小——两个场景两档，不共用一个档名。
8. 单源约束：scope 元素规则与单挂 utility 一一对应，经 `@apply` 复用，域内零附加声明。
9. 逐档行高与字距：标题档读 `--leading-head`、正文档读 `--leading-body`、控件标签读 `--leading-label` 与 `--tracking-label`、headline 档读 `--leading-headline` 与 `--tracking-headline`、kicker 档读 `--leading-headline` 与 `--tracking-overline`、overline 档读 `--leading-label` 与 `--tracking-overline`，字号越大相对行高越小、字距越紧（规律见 delivery `references/typography.md`）；同一 line-height 不铺全档，字距用 em 不用 px。
10. 中文混排：中西文与中文数字之间的自动补隙（1/8 em，实测 16px 下每处边界 2px）由浏览器默认承担——`text-autospace` 初始值即 `normal`，不写同值冗余声明，方案要关闭或换档时才显式声明；标点挤压同理由默认 `text-spacing-trim: normal` 承担，换档才声明。两条都是继承属性、渐进增强——不支持的浏览器排版退化为默认，不用 JS 改文本。
11. 块间距与行宽由使用方自答：文档站正文壳（docs-shell article）用子代工具类（`[&_p]:mt-5` 一类）自答散文节奏；demo 用 `gap-*`；行宽挂 `max-w-[40em]`（车道见 delivery `references/skin-rules.md` 16.1），排版域自身不带宽度。
12. 专属令牌：无——全部引用各方案 typography 令牌。
13. 无组件、无导出、无安装：类名即约定，直接写在标记上；文档只说明用法，不放安装模块。
14. 正文字色：`typo-body` / `typo-quote` 落在文档画布，文字色读 `foreground`；`muted-fg` 只配实际表面背景，不承担长文正文或引文色。
15. `typo-code` 专属答值槽族：`--typo-code-border / -radius / -bg / -foreground` 四槽是 code 名下的机制值通道（同 `--link` / `--focus-*` 先例，不是色板槽位），兜底 `1px solid var(--border)` / 各案 `@theme` 的 `--radius-xs`（minimal 0.25rem、flat-minimal / neo-brutalist 0、neon-gradient 0.375rem）/ `muted` / `muted-fg`——code 芯片按表面配对律是 muted 小面用法（muted-fg 配表面墨色，非次级文字弱化，用户定 2026-12-04）。radius 槽值走令牌不写字面量（用户定 2026-12-04：方案圆角是 0 就处处 0，代码块不得自带圆角）；各案可整族答值覆盖，neon-gradient 先例四槽全答（bg / border 答带 alpha 紫调机制值字面，foreground / radius 走令牌引用）。
16. 次要文字档 `typo-secondary`（用户定 2026-12-12）：只答文字色，不答字号 / 行高 / 字重——几何随所挂角色类的既有档。值走 `--typo-secondary-color` / `--typo-secondary-color-dark` 两槽（机制值通道，同 `--link` / `--typo-code-*` 先例，不是色板槽位，不进 `check-color-pairs` 字面色板门禁），四案 `:root` 必答、对各自画布实测：minimal 日 `oklch(45% 0 none)` 7.13:1 / 夜 `oklch(78% 0 none)` 5.17:1；flat-minimal 日 `oklch(45% 0.045 243)` 6.92:1 / 夜 `oklch(76% 0.035 236)` 6.82:1；neo-brutalist 日 `#525252` 7.48:1 / 夜 `#d4d4d4` 9.86:1；neon-gradient 日 `oklch(46% 0.07 325)` 6.84:1 / 夜 `#c4b5fd` 6.90:1。用途是画布上的次级墨：图表读数、页签未选中、面板与卡片里的说明和文字钮、空态、注记、页脚。与 `muted-fg` 的分工是硬边界——后者是「次要背景上的墨」，只在铺了 `bg-muted` 系面（斑马行、表头、键帽、气泡、轨道格、muted 横幅）时用；画布上没有次要面却读 `muted-fg` 即违规（夜间亮面配深墨落到深画布上就是黑字，这正是 tabs / 读数夜间看不见的成因）。SVG `<text>` 同挂 `fill-current` 才取得到本档颜色。执行门禁 `scripts/check-muted-ink.mjs`。

## 待定项

- neo-brutalist showcase 车道的装饰数字与画布标本（hero 统计值、规则编号大字、Aa 对比标本）仍用 Tailwind 命名字号档，未迁回方案阶梯：它们是图形元素而非阅读角色，阶梯里没有对应档位；是否为「展示数字」增设档位待定。其余 showcase 档外类名（首屏题 `text-[96px]`、minimal `text-36` 一类死类、分区题与排版区裸用命名档）已迁回 `typo-*` 阶梯。
- 正文档目前沿用导航档的行尾箭头，正文里每枚链接都带箭头是否过重待定；若去掉，需同时决定「跳走」提示由什么承担。
