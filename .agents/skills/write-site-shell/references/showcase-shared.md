# Showcase 共享律（routes/*-showcase.tsx 三车道共用）

- 三车道：neo-brutalist `/neo/:lang/showcase/:slug`（`neo-showcase.tsx`）、flat-minimal `/flat/:lang/showcase/:slug`（`flat-showcase.tsx`）、neon-gradient `/neon/:lang/showcase/:slug`（`neon-showcase.tsx`）；slug 不可识别渲染 BareNotFound。默认车道（自定义槽）就是主题编辑器：`/:lang/showcase/custom`（见 `blueprints/app/routes/appearance-view.md`），其余 slug 薄重定向回首页。
- 裸页壳：不挂 docs-shell，自带头部与页脚，观感由当前车道方案令牌渲染。
- 头部：内容收进居中容器（flat / neon `mx-auto w-full max-w-320`，neo `mx-auto max-w-288`）。左侧两词块字标链接本车道首页（aria-label 与 title 标「主页」）+ 锚点导航（flat / neon：色盘 / 交互 / 排版 / 规则，neo：色板 / 法则 / 文字 / 规则）；字标按方案名取两块——`NEO / BRUTAL`、`FLAT / MINIMAL`、`NEON / GRADIENT`。右侧控件组固定顺序：`AppearancePanel` → `CopyStyleCss` → 语言切换；面板钮、CSS 钮与语言切换均为图标钮（纯图标用 `data-pure-icon` + `pure-icon` 契约，禁手写 `px-0` / `aspect-square` 与 after 外扩，见 `ui/skins/button.md`）。CSS 触发钮为纯图标钮（`FileCode`，无文案，aria-label / title「查看本风格 CSS」/ `View this style's CSS`），点开 Dialog 皮肤弹层。
- 页脚只留身份与版权、整块居中：品牌标识块（neo 另带简介与三枚令牌色块）+ 版权文案；`flex flex-col items-center text-center`，版权行上缘分隔线横贯内容容器；底部 `pb-24` 给悬浮回顶钮留位。页脚不承担导航——主页归页头字标、语言切换归页头、文档入口由 hero 主 CTA `/docs/overview` 承担，禁以 NavBar / 前后页 / 文字链簇重建第二组导航。
- 悬浮回顶（`app/components/showcase-back-to-top.tsx`）：页头锚点之外唯一悬浮件，`fixed end-4 bottom-4`（`md` 起 `end-6 bottom-6`）、`z-40`，滚过一屏出现、回顶消失；单钮只回顶，不接文档浮导航。三车道 Tailwind 入口是 `source(none)` 白名单扫描，必须各自 `@source` 这颗件——漏加则 `fixed` / 位置与阴影类不生成，按钮退化成文档流静态元素。
- 排版区三案同构：双卡网格——字阶样本卡（headline / kicker / h1–h6 / body / label / overline / code 全档，按场景分组：首屏展示档 / 阅读档 / 机制档，规格文案读本方案令牌实值）+ `.typography` 长文作用域卡（卡题在作用域外；作用域容器 `max-w-[40em]`，内容为真实长文样本：h2 题、两段正文、h3 小节、含行内 code 的句子、三条列表、署名引文，三案共用同一样本、双语内置）。
- 卡片形态纪律（全页通用，三选一，禁第四种）：等比网格看板（统一 gap、等宽等高、`h-full` 行内底边齐平，用于并列同类内容）；带标题面板（标题在卡内顶部、`text-muted-fg`，内容在下，可全宽或跨列）；共享边框表（全部合并无间距、行列分隔线对齐，用于地位平等的并列项）。禁长条卡、禁无归属孤立卡、禁自由流两列（masonry 只属 masonry 组件）；同一章节只用一种形态。示例：

  ```tsx
  <div className="grid gap-6 md:grid-cols-2">
    {RULES.map(rule => <PrincipleCard key={rule.no} {...rule} className="h-full max-w-none" />)}
  </div>

  <Card className="flex flex-col gap-3 max-w-none">
    <h3 className="text-sm font-medium text-muted-fg">{panel.title}</h3>
    <ul className="flex flex-col divide-y">{/* 行内容 */}</ul>
  </Card>

  <div className="border border-border">
    <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{/* 分隔线随断点 */}</div>
  </div>
  ```

- 网格取宽律：Card 皮肤默认 `max-w-[24rem]`，网格宿主里的 Card 一律叠 `h-full max-w-none`（去宽度帽、底边齐平）；单张全宽或跨列的带标题面板叠 `max-w-none`；hero 标本位卡保持默认宽度。
- 设计规则区形态律：只放 Do / Don't 两个带标题面板，`grid gap-4 md:grid-cols-2` 并排，两卡 `h-full max-w-none`；标题 `text-muted-fg` 居上，条目数两侧相等，每条一行；Do 行带 `text-success-fg` 的 ✓，Don't 行带 `text-destructive-fg` 的 ×，标记 `aria-hidden`；行 `divide-y` 分隔。正本：`routes/neo-showcase.tsx` 的 RulesBlock：

  ```tsx
  <div className="grid gap-4 md:grid-cols-2">
    {[{ ...r.do, mark: "✓", markClass: "text-success-fg" },
      { ...r.dont, mark: "×", markClass: "text-destructive-fg" }].map(list => (
      <Card key={list.title} className="flex flex-col gap-3 h-full max-w-none">
        <h3 className="text-sm font-medium text-muted-fg">{list.title}</h3>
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

- 按钮形态纪律：页面与 BareNotFound 中所有按钮观感链接（hero CTA、工具组、404 返回）引用 `buttonVariants` 再叠差异类；禁手写按钮串、禁 `Link` 内嵌 `Button`；法则演示砖为教学画布豁免。
- 卡片两态：页内卡片区均为静态展示（无 hover / 光标动效）；动效只属真交互件与法则演示画布。
- 滚动入场：minimal / flat-minimal / neon 正文各块内层容器包 `AnimatedContent`（`lg` 档 / `once`），hero 首屏不入场；minimal 与 neon 用 `up` / `distance` 24（示例值），flat-minimal 禁位移用 `distance` 0 纯淡入；neo-brutalist 禁 opacity 过渡，不接入场件；时长随方案令牌，减动效直接呈现。
- 调色板纪律：方案已删默认调色板（`--color-*: initial`），页面只用语义令牌 utility——黑砖 `bg-foreground`、白砖 `bg-background`，其上文字 `text-background` / `text-foreground`；primary / hover 填充上走 `text-primary-fg` / `text-accent-fg`；阴影色取 `var(--color-background | -foreground)`；禁 `bg-black` / `bg-white` / `text-white` / `text-black` / `border-white` / `border-black` 与自造令牌（如 `--color-hover`）。
- 色彩系统色卡（每枚令牌一卡）：上色块内联 `var(--token)` 实时填色，下令牌名 + 角色标签；可点击复制（`components/copy-swatch.tsx`），点击时从根元素读 `--…` 原文（不转 HEX），不经渲染期取色；色卡按钮叠 `h-auto flex-col items-stretch`、色块 `w-full`（避免 Button 的 `inline-flex h-control` 把色块塌成 0px）；成功态与 sr-only 播报沿用复制契约。令牌清单只列语义填充令牌，状态四族列不透明图形填充档 `--success-fill` / `--info-fill` / `--warning-fill` / `--destructive-fill`（`--success` 等是软色块面，不是填充），不列 `-foreground`。
- 色盘配对对比条（各车道 `pairs` 的 `Aa` 块）纯展示、不复制（配对含背景 / 前景两色）；前景文字读配对 `-foreground` 令牌，不写死颜色。
- 可变文案：色盘与 hero 文案陈述「预设整包换风格」——三条预设运行期不可改色，可改的是默认槽（主题编辑器改基色、圆角、阴影、字体并存快照）；不把预设写成固定三套；禁「品牌色档可切换 / 预设码 / 运行期换色」类过时表述，`style-templates.ts` 同步。
- 本风格 CSS 弹层（`components/copy-style-css.tsx` + `lib/style-export.ts`，三车道同构）：纯图标触发钮 `FileCode` → 居中 Dialog（`open` 受控、`close="icon"`，标题「本风格 CSS」/ `This style's CSS`，宽度上限 32rem）；打开时按需 `import.meta.glob` 拉 `schemes/base.css` 与该车道 `index.css` 原文拼自持单文件（头注释写方案名与日期）；代码区为发丝边界 mono 内滚块（`max-h` 视口限高、`overflow-y-auto`、`text-xs`，不接 shiki）；底部两钮——「复制 CSS」/ `Copy CSS`（`buttonVariants` 形态，`copyText`，成功切「已复制 CSS」/ `CSS copied` 两秒）、「导出 .css」/ `Export .css`（Blob 下载 `${slug}.css`）；复制只在弹层内反馈，不预置进 bundle、不改 registry；默认槽导出由编辑器承担。
- 文字色配对（`references/contrast.md`）：真实铺 `bg-muted` 的头部、hero 与表面分区配 `muted-fg`；页脚不铺面、随页根继承表面墨（次级文字按画布次墨 `typo-secondary`，neo 正本；显式 `text-muted-fg` 会被次要墨门禁判为无次要背景读表面墨）；换回 `bg-background` 的卡片、轨道与嵌套演示面重新配 `foreground`；卡题等面板标题用 `text-muted-fg`。`muted-fg` 令牌说明统一为「表面文字 / Surface text」，不写成通用次级文字。