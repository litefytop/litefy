# Typography 排版域（app/ui/schemes/<slug>/index.css）

蓝图：schemes.md rule 8 第 ⑤ 块的 `typo-*` 家族与第 ⑥ 块的长文作用域。

1. 定位：排版域只答「字符」——字号 / 行高 / 字距 / 字重 / 文字色，加 code 与 link 的完整观感、list 列表呈现（缩进与 `&:is(ul)` disc / `&:is(ol)` decimal 嵌套符号）、quote 左边线与内边距。间距（块间 margin）、边框、表格、分隔线、行宽不属排版域。
2. 两种用法、一套视觉：
   - 单挂：`typo-h1` ~ `typo-h6`、`typo-headline`、`typo-kicker`、`typo-body`、`typo-quote`、`typo-list`、`typo-code`、`typo-link`、`typo-inline-link`、`typo-overline`、`typo-secondary` 十六枚 `@utility`，任意元素单挂即得完整观感。
   - 区域：`typography` 类挂容器，`@layer base` 的 `@scope (.typography) to (.not-typography)` 把同批 `@apply typo-*` 套到子孙 h1–h6、p、ul / ol、blockquote、code、a；域内不含 margin 与结构样式，`.not-typography` 为逃生口；保留 `pre code` 复位。
3. 链接档观感（按落点分两档）：
   1. 导航档 `typo-link`：主色文字、静置无下划线、hover 下划线（offset 一格）；行尾 ArrowUpRight 导航箭头——`::after` 内联块 + mask 内联 SVG（lucide arrow-up-right），尺寸 `--spacing`×3.5、箭头色 `muted-fg`、与文字间距一格、`vertical-align` -0.125em；箭头不吃文字下划线。整体 `white-space: nowrap`，折行时整枚链接换行。
   2. 正文档 `typo-inline-link`：在导航档观感之上常显下划线（offset 一格），hover 抬高一档（`--spacing`×2）。下划线是长文链接唯一的非颜色识别符号（白档主色与正文对比不足 3:1，箭头只标终点）。
   3. 落点：`typography` 作用域内的 `a` 与站点件文字导航链接统一「文本色 + 常显下划线 + 行尾随字色箭头」：`@apply typo-inline-link focus-visible:focus-ring`，常态 `color: var(--color-foreground)`，hover 换 `var(--color-primary-hover)`、下划线偏移固定 `calc(var(--spacing) * 1)`（不抬升），`::after` 箭头色 `currentColor`。mdx 普通链接自动获得；站点件手写 `<a>` 沿用同一套 `typo-inline-link focus-visible:focus-ring text-foreground hover:text-primary-hover hover:[text-underline-offset:calc(var(--spacing)*1)] [&::after]:bg-current`。页尾按钮、侧栏与 toc 不吃链接档。
   4. 单源：正文档 `@apply typo-inline-link` 起头再覆盖颜色 / hover 偏移 / 箭头色；两档共用箭头与不折行规则。
4. 标题阶梯律：长文 h1–h6 字号逐级递减，下限为正文（h6 ≥ 1rem），靠字重与字号双通道分层；headline / kicker / overline 是展示与标注角色，不在标题阶梯内。
5. headline 展示档：落地页 / 展示页首屏唯一大标题（首页 hero、404 大字、showcase 首屏题），每屏至多一个；与 h1 分界——h1 是长文顶格档，headline 是首屏展示级、只单挂、不进长文作用域。字号 `--text-headline`（`clamp(2.25rem, 1.5rem + 3vw, 3.75rem)`，四案同答），行高 `--leading-headline`，字距 `--tracking-headline`（em）；三令牌与字重每案必答；靠 clamp 连续自适应视口，文字档不随视口 / 指针变动。
6. overline 眉标档：分区眉标（showcase 分区题、文档分区标注行），单行小字，小于所标注的 h1 / h2；与 `--text-label` 机制族分界——后者是控件与字段标签，overline 是展示角色（大写、最宽字距、小字号），只单挂、不进作用域。字号 `--text-overline`、字距 `--tracking-overline`（em）、行高 `--leading-label`；大写内建，字重每案必答。
7. kicker 引导档：首屏 headline 之上的引导行；字号 = 正文 × φ 的 13/8 有理近似 `1.625rem`（示例值），大写与最宽字距承 overline 声腔，字距复用 `--tracking-overline`、行高 `--leading-headline`、字号 `--text-kicker`，字重每案必答；只单挂、不进作用域。与 overline 分界：kicker 与 headline 配对、比正文大；overline 与 h1 / h2 配对、比正文小。
8. 单源约束：scope 元素规则与单挂 utility 一一对应，经 `@apply` 复用，域内零附加声明。
9. 逐档行高与字距：标题 `--leading-head`、正文 `--leading-body`、控件标签 `--leading-label` + `--tracking-label`、headline `--leading-headline` + `--tracking-headline`、kicker `--leading-headline` + `--tracking-overline`、overline `--leading-label` + `--tracking-overline`；字号越大相对行高越小、字距越紧；同一 line-height 不铺全档，字距用 em。
10. 中文混排：中西文与中文数字间自动补隙（1/8 em）由 `text-autospace: normal` 默认承担，不写同值冗余声明，换档才声明；标点挤压同理由 `text-spacing-trim: normal` 承担；两条继承且渐进增强，不支持的浏览器退化默认，不用 JS 改文本。
11. 块间距与行宽由使用方答：docs-shell article 用子代工具类（`[&_p]:mt-5` 一类），demo 用 `gap-*`；行宽挂 `max-w-[40em]`（`skin-rules.md` 16.1），排版域自身不带宽度。
12. 专属令牌：无——全部引用各方案 typography 令牌。
13. 无组件、无导出、无安装：类名即约定，直接写在标记上；文档只说明用法，不放安装模块。
14. 正文字色：`typo-body` / `typo-quote` 不设文字色，跟随父容器；画布容器 `text-foreground`，`muted` 表面容器 `text-muted-fg`。
15. `typo-code` 专属答值槽：`--typo-code-border / -radius / -bg / -foreground` 四槽是机制值通道（不是色板槽位），兜底 `1px solid var(--border)` / 各案 `@theme` 的 `--radius-xs`（minimal 0.25rem、flat-minimal / neo-brutalist 0、neon-gradient 0.375rem）/ `muted` / `muted-fg`；code 芯片按表面配对律是 muted 小面。radius 走令牌不写字面量（方案圆角是 0 就处处 0）；各案可整族答值覆盖，neon-gradient 四槽全答。
16. 次要文字档 `typo-secondary`：不设颜色 / 字号 / 行高 / 字重（几何随所挂角色类），`color: inherit` 跟随父容器，不再设 `--typo-secondary-color*` 槽位。用途是语义标记（图表读数、页签未选中、面板 / 卡片说明与文字钮、空态、注记、页脚），颜色由所在容器决定：画布容器 `text-foreground`，实际 `muted` 面 `text-muted-fg`。与 `muted-fg` 的硬边界：后者是「次要背景上的墨」，只在铺了 `bg-muted` 系面（斑马行、表头、键帽、气泡、轨道格、muted 横幅）时用；画布无次要面却读 `muted-fg` 即违规。SVG `<text>` 同挂 `fill-current` 才取色。`check-text-background.mjs` 覆盖文字底色配对，`muted-fg` 边界靠评审。
17. 标签档 `font-label`：字族 / 字重读各案 `--label-font-family` / `--label-font-weight`，字号 / 行高 / 字距 / 大小写读 `--text-label` / `--leading-label` / `--tracking-label` / `--text-transform-label`；六槽与各案 `design.md` 的 `typography.label` 一致，由 `scripts/check-design-sync.mjs` 核验。minimal / flat-minimal / neon-gradient 为 sans 字族，neo-brutalist 为 mono 字族。

## 待定项

- neo-brutalist showcase 车道的装饰数字与画布标本（hero 统计值、规则编号大字、Aa 标本）仍用 Tailwind 命名字号档：属图形元素而非阅读角色，是否为「展示数字」增设档位待定。
- 正文档沿用导航档行尾箭头，正文每枚链接带箭头是否过重待定；若去掉，需决定「跳走」提示由什么承担。