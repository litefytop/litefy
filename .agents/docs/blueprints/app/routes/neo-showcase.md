# Showcase · neo-brutalist 车道（routes/neo-showcase.tsx · routes/neo-showcase.css）

做什么：Showcase · neo-brutalist 车道——正本 `app/routes/neo-showcase.tsx` + 独立 Tailwind 入口 `neo-showcase.css`；路由 `/neo/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`；入口扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、showcase-back-to-top

## 组合

- [appearance-panel](../components/appearance-panel.md) — 使用其 `AppearancePanel`
- [nav-bar](../ui/skins/nav-bar.md) — 使用其 `NavBar`
- [showcase-back-to-top](../components/showcase-back-to-top.md) — 使用其 `ShowcaseBackToTop`

## 步骤

- 正本 `app/routes/neo-showcase.tsx` + 独立 Tailwind 入口 `neo-showcase.css`；路由 `/neo/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`；入口扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、showcase-back-to-top
- 头部控件组：AppearancePanel → CopyStyleCss → 语言切换（面板与复制钮都走纯图标契约，复制钮文案 `md` 起显示）
- 头部导航条：根经 `neo-nav-fit`（`width: fit-content`）恒按可见内容收缩，外框溢出态也贴内容；可用宽由骨架测量时临时内联撑满取得，皮肤默认 `w-full` 骨架类不再参与溢出态；间距经 `styles.root` 显式设为 0（覆盖骨架内联的 `0.25rem`）；2px 外框贴根容器；分隔线走子元素左缘（`[&>*:not(:first-child)]:border-s-2` 配 `border-border`），不用 `divide-x`——隐藏面板居末位但 `display:none` 不豁免 divide 的右缘线，尾随线会贴上 More 钮或末条目右缘形成双线/空单元格（用户定 2026-12-05 改左缘，两端边缘对称 2px）；More 触发钮经 `classNames.more` 覆盖为条目规格（`h-auto py-1 gap-x-1 px-2` + `text-xs!` / `font-sans!` / `font-black!` / `tracking-widest!` 带 `!` 压过皮肤 `control-text` 字声，hover 对齐条目 `hover:bg-foreground hover:text-background hover:no-underline`），chevron 覆盖 `size-3.5`（用户定 2026-12-05：More 缩齐条目，不抬条目就钮）
- 正文按新野兽派设计语言复刻 minimal 车道同构信息（hero / 色盘 / 令牌 / 排版 / 交互 / 规则），首屏题走 headline 档（三行大字 + 描边字复刻保留，字号读方案 `--text-headline`，禁档外任意值与裸数字档名）；hero 只留徽标 / 三行题 / lead / 双 CTA / 底部三格数据条（0px 圆角 / 4px 描边 / 4px 阴影偏移，`grid-cols-2 md:grid-cols-3`，第三格 `max-md:col-span-2` 补满移动端次行，分隔线只落非末列右边与非末行底边）；hero 不挂令牌读数面板（用户定 2026-12-07：hero 堆叠过重，令牌色卡由色盘区承载）；CTA 一号 primary「查看组件」去 `/docs/overview`，二号 outline「查看模板」去 `/docs/templates`；meta 标题读方案名
- 动效四法演示对齐方案令牌：01 碾压（active 位移 = 静止阴影偏移，阴影清零）与 02 硬切（色不在过渡列表，无 opacity 淡入）照抄方案档；03 缓动的过渡列表写方案的 `box-shadow, translate`（禁 transition-all），150ms ease-out；04 命名避开方案 focus 语义（focus 是 2px 硬描边），悬停只增长阴影、不位移，演示走桌面档 8→12px（hover-12，primary 玫红），避免边缘指针离开命中区后反复触发 hover；演示画布内元素不得自带嵌套 hover
- 收尾共享边框卡片表（BUILT DIFFERENT 六卡）：容器自带四边外框（闭合表格，与页内其余共享边框表一致）；卡片 `h-full` 撑满行高，行内底边齐平；分隔线按各断点列数（1 / 2 / 3 列）只落在非末行底边与非末列右边，末行末列不得出现悬空线或与容器叠加的双线
- 页脚只留身份与版权、整块居中（用户定 2026-12-12，见 `shared.md` 页脚律）：无自身面、继承 muted 画布，顶部 primary / muted / accent 三段色条（`h-3`）；容器 `max-w-288` 居中、留白走大间距节奏（pt-12/16，底部 pb-24 给悬浮回顶钮留出落位、不压版权行）；品牌块（双词块标识、一段简介、三枚令牌小色块，块间 gap-4）`mx-auto max-w-96` 居中竖排、内部居中；版权文案独居末行、`text-center`、上缘 4px 分隔线横贯容器（mt-8/10 + pt-8/10）；页脚内无 NavBar、无导航链、无语言切换钮；页尾挂 `ShowcaseBackToTop`；次级文字（简介、版权）挂 `typo-secondary`（页脚自身不铺面、只继承页根表面墨，显式 `text-muted-foreground` 会被次要墨门禁拦下），分隔线与色块描边读 `border`
- 色彩系统区：八枚填充令牌（primary / primary-hover / muted / accent / destructive / info / success / warning）stylekit 式色卡（形态见 `shared.md`「色彩系统色卡」），共享边框表网格承载（`grid-cols-2 sm:grid-cols-4`，八枚正好两行，行内右分隔 / 行间下分隔）；对比对（Aa 四格）保持纯展示——配对含背景与前景两色，复制目标有歧义；色卡与对比对读本方案令牌实时值（`var(--primary)` 等）并复制 `--…` 原值，标签按角色命名（品牌 / 表面 / 强调 / 正文压画布），不写具体色名与 HEX；法则卡的固定演示色不冒充方案令牌
- 文案律（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：界面文案住文件开头字典按归一 `lang` 索引；方案名、描述等 `{ zh, en }` 数据一律 `tpl?.name[lang]` / `tpl?.desc[lang]` 形态取值，不写 `lang === "zh" ? …zh : …en` 三元；meta 标题的语种后缀（zh「方案」/ en「 Style」）住文件开头 `META_NAME_SUFFIX` 字典，与方案名拼接
