# Showcase 页（routes/showcase.tsx · routes/neo-showcase.tsx · routes/flat-showcase.tsx · routes/neon-showcase.tsx）

- 四条车道：minimal 走 `/:lang/showcase/:slug`，neo-brutalist 走 `/neo/:lang/showcase/:slug`，flat-minimal 走 `/flat/:lang/showcase/:slug`，neon-gradient 走 `/neon/:lang/showcase/:slug`；slug 不可识别渲染 BareNotFound，minimal 车道收到 neo-brutalist / flat-minimal / neon-gradient 时分别重定向进各自车道
- 裸页壳：不挂 docs-shell，自带头部与页脚，观感由当前车道方案令牌渲染
- 头部：四车道内行统一收进居中内容容器（minimal / flat / neon 走 `mx-auto w-full max-w-320`，neo 走 `mx-auto max-w-288`），与正文共用同一内容车道，两侧留白、内容区域与满宽画布区分；左侧两词块字标标识符链接本车道首页——minimal `/:lang`、neo `/neo/:lang`、flat `/flat/:lang`、neon `/neon/:lang`，aria-label 与 title 标「主页」（同 docs-shell 字标回本车道首页惯例）+ 锚点导航（色盘 / 令牌 / 排版 / 交互 / 规则），标识符按方案名取两块——柔和极简 SOFT / MINIMAL、新粗野 NEO / BRUTAL、扁片极简 FLAT / MINIMAL、霓虹渐变 NEON / GRADIENT，不设单字字母标识，四道字标外观各随本方案语言；右侧控件组固定顺序——StyleMenu 风格切换（复用 components/style-select，经 toStylePath 跨 `/neo` 前缀往返并保持滚动位置）→ AppearancePanel 外观与动效 → 语言切换，三枚控件全部为纯图标方砖（同边框、同位移阴影、同高、aspect-square，各自独立并排，无拼接容器、无半砖手写件）；四车道顺序一致；语言切换同 docs-shell LangSwitch 形（当前 zh 显 Letters、en 显 Languages）；图标件的 aria-label 与 title 保留原文案；文档入口不设头部图标——入口由 hero 阅读文档 CTA 与页脚链接承担；纯图标一律经 `data-pure-icon` 属性 + `pure-icon` 类契约（链接型直挂属性并挂类答方型与零内距），禁手写 `px-0` / `aspect-square` 与 after 外扩命中（命中即盒，见 ui/skins/button.md 第 2 条）
- 页脚底行：版权文案右侧并排主页链接与语言切换 / 切换车道链接——主页链接 House 图标 + 主页文案、指本车道首页，四道齐备右对齐
- neo 车道导航条：未溢出时根经 `neo-nav-fit` 按内容收缩，溢出时保留骨架 `w-full` 供测量，宽度不随可见条目数反复变化；间距经 `styles.root` 显式设为 0（覆盖骨架内联的 `0.25rem`）；2px 外框贴根容器；分隔线走子元素左缘（`[&>*:not(:first-child)]:border-s-2` 配 `border-border`），不用 `divide-x`——隐藏面板居末位但 `display:none` 不豁免 divide 的右缘线，尾随线会贴上 More 钮或末条目右缘形成双线/空单元格（用户定 2026-12-05 改左缘，两端边缘对称 2px）；More 触发钮经 `classNames.more` 覆盖为条目规格（`h-auto py-1 gap-x-1 px-2` + `text-xs!` / `font-sans!` / `font-black!` / `tracking-widest!` 带 `!` 压过皮肤 `control-text` 字声，hover 对齐条目 `hover:bg-foreground hover:text-background hover:no-underline`），chevron 覆盖 `size-3.5`（用户定 2026-12-05：More 缩齐条目，不抬条目就钮）
- 正文（minimal 车道）：hero（kicker 眉标 + headline 档方案标题 + 方案描述 + 双 CTA + 实时色阶卡）与色盘、令牌清单、排版、交互、设计规则五块，文案双语内置路由内；双 CTA 各车道同对——primary 查看组件 → 本车道 `docs/overview`，outline 阅读文档 → 本车道 `docs`；neo 车道按新野兽派设计语言复刻同构信息，首屏题同走 headline 档（三行大字 + 描边字复刻保留，字号读方案 `--text-headline`，禁档外任意值与裸数字档名）
- 交互区（minimal 车道，四法则教学画布，按钮形态纪律豁免）：01 悬停上移——hover:lift 纵向上移半步、主色加深走 primary-accent 悬停态；02 按压先落回再内凹——active:crush 位移归零、active:shadow-frame-active 经 --press-inset-delay 延迟跟进，释放立即回弹；03 染色柔影——faint / subtle / base / elevated 四档静态陈列，随品牌色阶切换染色，暗档维持纯黑加白亮环；04 克制时长——motion-frame 150ms 微反馈，对照三档 150 / 300 / 500 与减动效归零；演示砖色值全走语义令牌，交互件挂 focus-visible:focus-ring。
- 规则卡文案随柔和激进档与染色柔光取值同步：大圆角阶梯（sm 8 / md 12 / lg 16 / xl 24，按钮族默认胶囊）、染色柔影（亮档品牌染色柔光层）、按压先落回再内凹；反模式清单答四项——渐变文字 / 悬停才显示的控件 / 页面写死色值 / 双线边框（玻璃拟态表面与白色模糊假阴影不在禁列）。
- 排版区四案同构：双卡网格——字阶样本卡（headline / kicker / h1–h6 / body / label / overline / code 全档，逐行挂方案单挂 utility，code 行挂 mono 族档、label 行挂 `--text-label` 机制族；按场景分组陈列——首屏展示档 headline / kicker、阅读档 h1–h6 / body、机制档 label / overline / code，组题挂机制族；headline 行样本与规格上下分行防溢出；规格文案读本方案令牌实值，只写尺寸与字重，不含语言相关注记）+ `.typography` 长文作用域卡（卡题在作用域外；作用域容器挂 `max-w-[40em]`，内容是真实长文样本——阅读主题短文：h2 题、连续两段正文、h3 小节、含行内 code 的正文句、三条列表、署名引文，四案共用同一样本文、双语内置；作用域卡不装系统自述文案）；四案只换方案画布与令牌，不各写一套陈列
- 按钮形态纪律：页面与 BareNotFound 中所有「按钮观感」的链接（hero CTA、工具组、页脚语言切换、404 返回）一律引用 buttonVariants 既有形态再叠差异类，禁止手写边框/阴影/位移按钮串，禁止 Link 内嵌 Button；法则演示砖为教学画布豁免（演示目标就是原始 utility 行为）
- 共享边框卡片表（BUILT DIFFERENT 六卡）：容器自带四边外框（闭合表格，与页内其余共享边框表一致）；卡片 `h-full` 撑满行高，行内底边齐平；分隔线按各断点列数（1 / 2 / 3 列）只落在非末行底边与非末列右边，末行末列不得出现悬空线或与容器叠加的双线
- 卡片两态：本页卡片区（hero 统计格、BUILT DIFFERENT、设计规则原则卡、页脚色块）均为静态展示——无 hover 动效、无光标动效；动效只属于真交互件（链接、按钮）与法则演示画布（hover 即教学内容）
- 滚动入场：minimal / flat-minimal / neon 三车道正文各块（色盘 / 令牌 / 排版 / 规则等）的内层容器包 `AnimatedContent`（`lg` 档 / `once`），hero 首屏不进入场；minimal 与 neon 答 `up` / `distance` 24（示例值），flat-minimal 方案禁位移答 `distance` 0 纯淡入；neo-brutalist 车道禁 opacity 过渡，不接入场件；时长随各案令牌自答，减动效直接呈现
- neon 车道 hero 装饰底层：hero 色带内铺 `ShaderBackground`（site/widgets/shader-background.md，`absolute inset-0` 包装、内容层相对定位在上），令牌取色读 neon 当前档实档、随外观切换重采样；同屏只此一处重量级装饰，其余车道不铺
- 动效四法演示对齐方案令牌：01 碾压（active 位移 = 静止阴影偏移，阴影清零）与 02 硬切（色不在过渡列表，无 opacity 淡入）照抄方案档；03 缓动的过渡列表写方案的 `box-shadow, translate`（禁 transition-all），150ms ease-out；04 命名避开方案 focus 语义（focus 是 2px 硬描边），悬停只增长阴影、不位移，演示走桌面档 8→12px（hover-12，primary 粉），避免边缘指针离开命中区后反复触发 hover；演示画布内元素不得自带嵌套 hover
- 调色板纪律：方案已删除默认调色板（`--color-*: initial`），页面一律语义令牌 utility——黑砖 `bg-foreground`、白砖 `bg-background`、其上文字互为 `text-background` / `text-foreground`，primary/hover 填充上的文字走 `text-primary-foreground` / `text-accent-foreground`，阴影色取 `var(--color-background | -foreground)`；禁 bg-black / bg-white / text-white / text-black / border-white / border-black 及未定义的自造令牌（如 --color-hover）
- 色盘的语义令牌纯色块（minimal / flat / neon 的 `TOKENS.map` 色砖、neo 的 `swatches`）为可点击复制件：点击复制该令牌原值（`getComputedStyle` 读 `--…` 原文，不转 HEX），`title` 与 sr-only `role="status"` 播报复制结果，成功态在色块上叠 check 徽标 3 秒收回；neo 的色卡与对比条一律读本方案令牌实时值，不展示硬编码 HEX、不冒充固定色板
- 实时色阶选择器：`STYLE_TEMPLATES[].palettes` 非空的三车道（minimal / neo / flat）在 hero 内挂共享 `components/palette-section.tsx` 的 `PaletteSection palettes={tpl.palettes}`，跟随 `data-brand`（三车道同属性名）切换；选择器色样一律固定字面色、含 `default` 在内不随档重绘（固定值见 `shell/appearance-panel.md` 调色板条），随档重绘的是演示砖；卡片观感随本车道方案，neon 不设梯、不出现该区；neo 本地色盘展示函数改名避让共享组件同名
- 可变文案：色盘与 hero 文案按各案运行期换色律（`ui/schemes.md`「运行期梯与 RampSync」第 2 条）陈述——品牌与悬停态可切换，骨架（描边、阴影、圆角、画布与次要容器身份色）锁定；禁「固定 / 不变 / 单一配色」类过时表述，`style-templates.ts` 的方案描述同步
- 复制行为抽 `components/copy-swatch.tsx` 共享：承载原生 `<button>`、`cursor-pointer`、`focus-visible:focus-ring`、复制成功态与 sr-only 播报，外观（色块、标注）由 `children` 透传，四车道色盘共用一份、不各写一套复制逻辑；hero 的 ramp 色样（`PaletteSection` 的 `ColorSwatch`）是选择器不是取色件，保持原样
- 色盘的配对对比条（各车道 `pairs` 的 `Aa` 块，neo 的 `pairs`）保持纯展示、不复制——配对含背景与前景两色，复制目标有歧义；前景文字一律读配对 `-foreground` 令牌，不由页面写死颜色
- 色块可复制是「真交互件」，可挂 `cursor-pointer` 与 `focus-visible:focus-ring`；色砖本身的静态观感（无 hover 动效、无位移）不变，复制态不引入阴影/位移
- 文字色配对（`site/shell/contrast.md`）：每条车道的 `bg-muted` 头部、hero、表面分区与页脚都配 `muted-foreground`；换回 `bg-background` 的卡片、轨道与嵌套演示面重新配 `foreground`。neon 的 hero 大标题、统计值、分区标题、收尾标题与表面图标盒不得继承画布白色；画布上的排版组题等次要文字读 `foreground`。`muted-foreground` 令牌说明统一为「表面文字 / Surface text」，不写成通用次级文字。
- minimal 车道漏项：hero 与页脚的 `text-on-surface` 改 `text-muted-foreground`；`DemoBrick` 的 press / duration 两枚 `bg-muted` 演示钮改 `text-muted-foreground`，duration 的 hover 继续切 `primary-foreground`；透明卡片与 `bg-background` 演示面上的说明、规格、令牌角色与统计标签改 `foreground`。hero 内透明色阶卡重新显式配 `foreground`。
- flat-minimal 车道漏项：`EYEBROW` / `LEAD` 常量不固定文字色，hero 与统计格调用时配 `muted-foreground`，画布上的 `SectionHead` 配 `foreground`；色卡角色、交互说明、轨道标签、排版规格、原则卡与收尾卡正文改 `foreground`；无状态背景的危险演示文字改 `text-destructive`。真实 `bg-muted` 色块、收尾分区标题与页脚保留 `muted-foreground`，收尾分区内的 `bg-background` 卡片及其中 `bg-muted` 图标盒分别重新配对。

- neo 车道色卡与对比对读本方案令牌实时值（`var(--primary)` 等）并复制 `--…` 原值，标签按角色命名（品牌 / 表面 / 强调 / 正文压画布），不写具体色名与 HEX；法则卡的固定演示色不冒充方案令牌。

## flat-minimal 车道（routes/flat-showcase.tsx · routes/flat-showcase.css）

- 裸页壳：不挂 docs-shell；独立 Tailwind 入口 flat-showcase.css（同 neo-showcase.css 形：`tailwindcss source(none)` + flat-minimal 方案，扫描 `ui/skins`、本页、appearance-panel、palette-section）；观感全部读 flat-minimal 令牌——冷白画布、天蓝表面、1px 发丝边界、全直角、零阴影，日夜两档随外观切换整页重绘
- 头部：muted 底 + 底部发丝线，左侧 FLAT / MINIMAL 两词块字标链接 `/flat/:lang`（aria-label 与 title 标主页）与锚点导航（色盘 / 交互 / 排版 / 规则），右侧控件组固定顺序 StyleMenu → AppearancePanel → 语言切换（纯图标，同 docs-shell LangSwitch 形）；按钮观感链接一律引用 buttonVariants 既有形态；纯图标经 `data-pure-icon` 属性 + `pure-icon` 类契约，禁手写方型 / 零内距类
- hero：muted 色带——kicker 眉标、headline 档大标题、方案描述、primary + outline 两 CTA（buttonVariants：primary 查看组件 → `/flat/:lang/docs/overview`，outline 阅读文档 → `/flat/:lang/docs`），底部统计格（0px 圆角 / 1px 描边 / 0 阴影 / 22 枚令牌）发丝线分隔；静态展示无 hover 动效
- 色盘：语义令牌色卡网格，色块内联读 `var(--token)`（随日夜档重绘），卡上令牌名与角色文字；前景/背景对比对（Aa）用令牌 utility 成对取色
- 交互四法则（教学画布，按钮形态纪律豁免）：01 悬停只换底色（accent 悬停态，并写它的配对前景，无位移无阴影）；02 按压只压暗（crush：位移 0 + brightness 0.95）；03 焦点是 2px primary 实线 outline、offset 2px（destructive 转 destructive-foreground）；04 克制时长（120ms ease-frame 颜色过渡，对照禁止的弹跳/位移）；演示件只挂颜色过渡，不挂位移动画
- 排版：同构双卡（见上），样本档名与规格文案读方案 `--text-*` 令牌
- 规则：七条识别点原则卡（冷调蓝系 / 发丝边界 / 全直角 / 零阴影 / 边界建层级 / 颜色带语义 / 克制）+ Do / Don't 两栏清单；原则卡静态
- 收尾：六卡「为什么选 flat-minimal」（企业密度 / 状态分明 / AA 对比 / 克制动效 / 无阴影层级 / 零装饰），共享边框卡片表发丝版——容器四边闭合，分隔线只落非末行底边与非末列右边
- 页脚：muted + 顶部发丝线，文档 / 样式 / 安装链接与语言切换，底行另设主页链接；文案双语内置路由内；meta 标题读方案名（用户定 2026-11-27：四车道全部放开收录，不再 noindex）
- 缩略图：`assets/showcase/flat-minimal.webp`（2:1，本页首屏截图）登记进 ShowcaseCard THUMBS

## neon-gradient 车道（routes/neon-showcase.tsx · routes/neon-showcase.css）

- 裸页壳：不挂 docs-shell；独立 Tailwind 入口 neon-showcase.css（同 flat-showcase.css 形：`tailwindcss source(none)` + neon 方案，扫描 `ui/skins`、本页、appearance-panel、palette-section、style-select、bare-not-found、icons）；观感全部读 neon 令牌——背景三档随外观切换（schemes.md「逐案签名」第 4 条），品牌与语义两档同值
- 头部：sticky、bg-muted（渐变填充车道自动上色），左侧 NEON / GRADIENT 两词块字标链接 `/neon/:lang`（aria-label 与 title 标主页）与锚点导航（色盘 / 交互 / 排版 / 规则）；右侧控件组固定顺序 StyleMenu → AppearancePanel → 语言切换（纯图标，同 docs-shell LangSwitch 形）；按钮观感链接一律引用 buttonVariants 既有形态；纯图标经 `data-pure-icon` 属性 + `pure-icon` 类契约，禁手写方型 / 零内距类
- hero：bg-muted 渐变色带——kicker 眉标、headline 档大标题（字重随方案令牌）、方案描述、primary + outline 两 CTA（primary 查看组件 → `/neon/:lang/docs/overview`，outline 阅读文档 → `/neon/:lang/docs`）；底部统计格（4px 描边 / 12px 圆角 / 500ms 色流 / 22 枚令牌）border-border 分隔；hero 不设标本卡、不使用 iframe（装饰底层 ShaderBackground 见共享条）；外框静态无 hover
- 色盘：22 枚语义令牌色卡（内联读 `var(--token)`，随外观切换重采样：背景三档变、品牌与语义不变）+ 前景/背景对比对（Aa 四对）+ 渐变填充车道色带：八族填充内联读 `var(--fill-*)` 作 background-image，渐变身份直接可见；色卡与填充带静态
- 交互四法则（教学画布，按钮形态纪律豁免）：01 色流悬停（品牌件 hover:bg-primary-hover，background-position 0%→100% 滑过 500ms ease-out，不位移不缩放）；02 按压电激活（active:shadow-frame-active 内白，lift / crush 显式空操作）；03 焦点光晕环（focus-visible:focus-ring 青实线加同族光晕，destructive 转 rose）；04 家族光晕（hover 换 shadow-frame-hover / shadow-block-hover 同族霓虹）；演示件只挂颜色 / background-position / 阴影过渡，不挂位移动画；对照轨道：500ms ease-out 色流 vs linear（此处禁止）
- 排版：同构双卡（见上），headline 档独立样本行（不复用 h1 档类）；规格文案读 neon YAML（h1 2.25rem/900、label 大写 0.08em、mono JetBrains Mono）
- 规则：七条识别点原则卡（背景分档 + 品牌语义单档 / 渐变填充车道 / 4px 对比边框 / 家族光晕（夜）与同族柔影（日） / 大圆角 / 大写标签与 mono / 色流不位移）+ Do / Don't 两栏清单（Don't 含 rounded-none、细边框、灰卡、渐变文字、纯色家族填充）；原则卡静态
- 收尾：六卡「为什么选 neon」（背景分档 + 品牌语义单档 / 渐变即身份 / 光晕建层级 / 色流反馈 / 成对文字色 / 打印恒白），共享边框卡片表——容器四边闭合，分隔线只落非末行底边与非末列右边
- 页脚：bg-muted + 顶部边框，文档 / 样式 / 安装链接与语言切换，底行另设主页链接；文案双语内置路由内；meta 标题读方案名（用户定 2026-11-27：四车道全部放开收录，不再 noindex）
- 缩略图：`assets/showcase/neon-gradient.webp`（2:1，标本卡：色卡带 + 渐变按钮行 + 输入框行 + 勾选/开关/滑杆行，同 flat-minimal 缩略图管线）登记进 ShowcaseCard THUMBS
- 通用车道重定向：showcase.tsx 收到 neon-gradient 时重定向 `/neon/:lang/showcase/neon-gradient`（同 flat-minimal 形）
