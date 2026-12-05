# Showcase 共享律（routes/*-showcase.tsx 四车道共用）

- 四条车道：minimal 走 `/:lang/showcase/:slug`（routes/showcase.tsx），neo-brutalist 走 `/neo/:lang/showcase/:slug`（routes/neo-showcase.tsx），flat-minimal 走 `/flat/:lang/showcase/:slug`（routes/flat-showcase.tsx），neon-gradient 走 `/neon/:lang/showcase/:slug`（routes/neon-showcase.tsx）；slug 不可识别渲染 BareNotFound，minimal 车道收到其它三道时分别重定向进各自车道，showcase.tsx 收到 neon-gradient 时重定向 `/neon/:lang/showcase/neon-gradient`
- 裸页壳：不挂 docs-shell，自带头部与页脚，观感由当前车道方案令牌渲染
- 头部：四车道内行统一收进居中内容容器（minimal / flat / neon 走 `mx-auto w-full max-w-320`，neo 走 `mx-auto max-w-288`），左侧两词块字标标识符链接本车道首页（aria-label 与 title 标「主页」）+ 锚点导航（minimal 走 色彩 / 排版 / 交互 / 规则，flat 与 neon 走 色盘 / 交互 / 排版 / 规则，neo 走 色板 / 法则 / 文字 / 规则），标识符按方案名取两块——SOFT / MINIMAL、NEO / BRUTAL、FLAT / MINIMAL、NEON / GRADIENT；右侧控件组固定顺序 StyleMenu → AppearancePanel → 语言切换，三枚纯图标方砖独立并排；纯图标经 `data-pure-icon` 属性 + `pure-icon` 类契约，禁手写 `px-0` / `aspect-square` 与 after 外扩命中（命中即盒，见 ui/skins/button.md 第 2 条）
- 页脚底行：版权文案右侧并排主页链接与语言切换 / 切换车道链接，主页链接 House 图标 + 主页文案、指本车道首页，四道齐备右对齐
- 排版区四案同构：双卡网格——字阶样本卡（headline / kicker / h1–h6 / body / label / overline / code 全档，按场景分组陈列——首屏展示档 / 阅读档 / 机制档，组题挂机制族；规格文案读本方案令牌实值）+ `.typography` 长文作用域卡（卡题在作用域外；作用域容器挂 `max-w-[40em]`，内容是真实长文样本——h2 题、连续两段正文、h3 小节、含行内 code 的正文句、三条列表、署名引文，四案共用同一样本文、双语内置）；四案只换方案画布与令牌，不各写一套陈列
- 卡片形态纪律（全页通用，三选一，禁第四种）：等比网格看板——统一 gap 令牌、等宽等高（宽高成比例）、`h-full` 行内底边齐平，用于并列的同类内容（原则卡、统计格、功能卡）；带标题面板——标题在卡内顶部、标题用 muted 色调（`text-muted-foreground`），内容在标题之下，单卡可全宽或跨列，用于一个主题下的分组陈列（组件演示、清单、Do/Don't）；共享边框表——全部合并无间距、行列分隔线对齐，用于一组地位完全平等的并列项。禁长条卡（通栏细长、无标题归属的横条）；禁无归属卡（既不入看板也无标题的孤立悬浮卡）；禁自由流两列（高度参差加大间距散排；masonry 只属于 masonry 组件本身，页面禁用）；同一章节只用一种形态，间距只用统一 gap 令牌。三形态示例：

  ```tsx
  {/* 合法 1：等比网格看板——并列同类内容，统一 gap + h-full 底边齐平 */}
  <div className="grid gap-6 md:grid-cols-2">
    {RULES.map(rule => <PrincipleCard key={rule.no} {...rule} className="h-full max-w-none" />)}
  </div>

  {/* 合法 2：带标题面板——标题 muted 居上，内容居下，可全宽或跨列 */}
  <Card className="flex flex-col gap-3 max-w-none">
    <h3 className="text-sm font-medium text-muted-foreground">{panel.title}</h3>
    <ul className="flex flex-col divide-y">{/* 行内容 */}</ul>
  </Card>

  {/* 合法 3：共享边框表——全部合并，闭合容器 + 分隔线只落非末行底边与非末列右边 */}
  <div className="border border-border">
    <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{/* 各断点列数对应各自分隔线 */}</div>
  </div>

  {/* 非法：无标题长条卡 / 无归属孤立卡 / 自由流两列高度参差 */}
  ```
- 网格取宽律：Card 皮肤默认 `max-w-[24rem]`，放进 max-w-320 容器的多列网格会被宽度帽卡住、卡间留出大片空档——网格宿主的 Card 一律叠 `h-full max-w-none`（去宽度帽、行内底边齐平）；单张全宽或跨列的带标题面板叠 `max-w-none`；hero 标本位卡保持默认宽度不取宽
- 设计规则区形态律（四车道同构）：只放 Do 与 Don't 两个带标题面板，`grid gap-4 md:grid-cols-2` 并排，两卡 `h-full max-w-none`；标题 muted 色调居上，条目数两侧相等（平衡律），每条一行；Do 行带 `text-success-foreground` 的 ✓、Don't 行带 `text-destructive-foreground` 的 ×，标记 `aria-hidden` 纯装饰；行内 `divide-y` 分隔。示例（正本：routes/showcase.tsx 的 RulesBlock）：

  ```tsx
  <div className="grid gap-4 md:grid-cols-2">
    {[{ ...r.do, mark: "✓", markClass: "text-success-foreground" },
      { ...r.dont, mark: "×", markClass: "text-destructive-foreground" }].map(list => (
      <Card key={list.title} className="flex flex-col gap-3 h-full max-w-none">
        <h3 className="text-sm font-medium text-muted-foreground">{list.title}</h3>
        <ul className="flex flex-col divide-y">
          {list.items.map(item => (
            <li key={item} className="flex items-center gap-2 py-2 text-sm text-foreground">
              <span aria-hidden className={list.markClass}>{list.mark}</span>
              {item}
            </li>
          ))}
        </ul>
      </Card>
    ))}
  </div>
  ```
- 按钮形态纪律：页面与 BareNotFound 中所有「按钮观感」的链接（hero CTA、工具组、页脚语言切换、404 返回）一律引用 buttonVariants 既有形态再叠差异类，禁止手写边框/阴影/位移按钮串，禁止 Link 内嵌 Button；法则演示砖为教学画布豁免（演示目标就是原始 utility 行为）
- 卡片两态：页内卡片区均为静态展示——无 hover 动效、无光标动效；动效只属于真交互件（链接、按钮）与法则演示画布（hover 即教学内容）
- 滚动入场：minimal / flat-minimal / neon 三车道正文各块的内层容器包 `AnimatedContent`（`lg` 档 / `once`），hero 首屏不进入场；minimal 与 neon 答 `up` / `distance` 24（示例值），flat-minimal 方案禁位移答 `distance` 0 纯淡入；neo-brutalist 车道禁 opacity 过渡，不接入场件；时长随各案令牌自答，减动效直接呈现
- 调色板纪律：方案已删除默认调色板（`--color-*: initial`），页面一律语义令牌 utility——黑砖 `bg-foreground`、白砖 `bg-background`、其上文字互为 `text-background` / `text-foreground`，primary/hover 填充上的文字走 `text-primary-foreground` / `text-accent-foreground`，阴影色取 `var(--color-background | -foreground)`；禁 bg-black / bg-white / text-white / text-black / border-white / border-black 及未定义的自造令牌（如 --color-hover）
- 色彩系统色卡（四车道同构，每枚令牌一张卡）：上色块内联 `var(--token)` 实时填色（随外观 / 色阶重绘），下令牌名 + 角色标签；色卡是可点击复制件（`components/copy-swatch.tsx`），复制值在点击时从根元素读 `--…` 原文（不转 HEX），不经渲染期取色、不禁用按钮——皮肤 Button 的 `inline-flex h-control items-center` 会把无宽色块塌成 0px（用户定 2026-12-05 修复），故色卡按钮叠 `h-auto flex-col items-stretch`、色块一律 `w-full`；复制成功态与 sr-only 播报契约不变；令牌清单只列语义填充令牌，状态四族列填充档 `--success` / `--info` / `--warning` / `--destructive`，不列 `-foreground` 文字档
- 实时色阶选择器：`STYLE_TEMPLATES[].palettes` 非空的三车道（minimal / neo / flat）在 hero 内挂共享 `components/palette-section.tsx` 的 `PaletteSection palettes={tpl.palettes}`，跟随 `data-brand`（三车道同属性名）切换；showcase 不静态陈列色阶全部可选项——可选项只经切换器动态切换（选中即整页色卡重绘），静态选项网格删除（用户定 2026-12-05）；选择器色样一律固定字面色、含 `default` 在内不随档重绘（固定值见 `shell/appearance-panel.md` 调色板条），随档重绘的是演示砖与色彩系统色卡；卡片观感随本车道方案，neon 不设梯、不出现该区；neo 本地色盘展示函数改名避让共享组件同名
- 色盘的配对对比条（各车道 `pairs` 的 `Aa` 块）保持纯展示、不复制——配对含背景与前景两色，复制目标有歧义；前景文字一律读配对 `-foreground` 令牌，不由页面写死颜色
- 可变文案：色盘与 hero 文案按各案运行期换色律（`ui/schemes.md`「运行期梯与 RampSync」第 2 条）陈述——品牌与悬停态可切换，骨架（描边、阴影、圆角、画布与次要容器身份色）锁定；禁「固定 / 不变 / 单一配色」类过时表述，`style-templates.ts` 的方案描述同步
- 文字色配对（`site/shell/contrast.md`）：每条车道的 `bg-muted` 头部、hero、表面分区与页脚都配 `muted-foreground`；换回 `bg-background` 的卡片、轨道与嵌套演示面重新配 `foreground`；卡题等面板标题按卡片形态纪律用 `text-muted-foreground`（表面文字令牌的本职）。`muted-foreground` 令牌说明统一为「表面文字 / Surface text」，不写成通用次级文字
