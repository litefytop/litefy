# Showcase · flat-minimal 车道（routes/flat-showcase.tsx · routes/flat-showcase.css）

做什么：Showcase · flat-minimal 车道——正本 `app/routes/flat-showcase.tsx` + 独立 Tailwind 入口 `flat-showcase.css`（`tailwindcss source(none)` + flat-minimal 方案，扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、bare-not-found、showcase-back-to-top、icons）；路由 `/flat/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`

## 组合

- [animated-content](../ui/skins/animated-content.md) — 使用其 `AnimatedContent`
- [appearance-panel](../components/appearance-panel.md) — 使用其 `AppearancePanel`
- [nav-bar](../ui/skins/nav-bar.md) — 使用其 `NavBar`
- [showcase-back-to-top](../components/showcase-back-to-top.md) — 使用其 `ShowcaseBackToTop`

## 步骤

- 正本 `app/routes/flat-showcase.tsx` + 独立 Tailwind 入口 `flat-showcase.css`（`tailwindcss source(none)` + flat-minimal 方案，扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、bare-not-found、showcase-back-to-top、icons）；路由 `/flat/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`
- 观感全部读 flat-minimal 令牌——冷白画布、天蓝表面、1px 发丝边界、全直角、零阴影，日夜两档随外观切换整页重绘
- 头部：muted 底 + 底部发丝线，锚点导航（色盘 / 交互 / 排版 / 规则），右侧控件组固定顺序 AppearancePanel → CopyStyleCss → 语言切换
- hero：muted 色带——kicker 眉标、headline 档大标题、方案描述、primary + outline 两 CTA（buttonVariants：primary 查看组件 → `/flat/:lang/docs/overview`，outline 阅读文档 → `/flat/:lang/docs`），底部统计格（0px 圆角 / 1px 描边 / 0 阴影 / 22 枚令牌）发丝线分隔；静态展示无 hover 动效；hero 不挂令牌读数面板（用户定 2026-12-07，令牌色卡由色盘区承载）
- 色盘：22 枚语义填充令牌 stylekit 式色卡网格（形态见 `shared.md`「色彩系统色卡」——色块内联读 `var(--token)` 随日夜档重绘，块内原值小签，卡下令牌名与角色）；前景/背景对比对（Aa）用令牌 utility 成对取色
- 交互四法则（教学画布，按钮形态纪律豁免）：01 悬停只换底色（accent 悬停态，并写它的配对前景，无位移无阴影）；02 按压只压暗（crush：位移 0 + brightness 0.95）；03 焦点是 2px primary 实线 outline、offset 2px（destructive 转 destructive-foreground）；04 克制时长（120ms ease-frame 颜色过渡，对照禁止的弹跳/位移）；演示件只挂颜色过渡，不挂位移动画
- 规则：Do / Don't 两卡（形态见 `shared.md`「设计规则区形态律」）+ 七条识别点原则卡（冷调蓝系 / 发丝边界 / 全直角 / 零阴影 / 边界建层级 / 颜色带语义 / 克制）；原则卡静态
- 收尾：六卡「为什么选 flat-minimal」（企业密度 / 状态分明 / AA 对比 / 克制动效 / 无阴影层级 / 零装饰），共享边框卡片表发丝版——容器四边闭合，分隔线只落非末行底边与非末列右边
- 页脚只留身份与版权、整块居中（用户定 2026-12-12，见 `shared.md` 页脚律）：顶部发丝线，内容容器同正文宽度，只有两行——首行品牌块（flat 小方标 + Litefy + 方案 tagline）居中，次行发丝线横贯容器、线内只有居中的版权文案；页脚内无导航链、无主页、无语言切换；页尾挂 `ShowcaseBackToTop`；文案双语内置路由内；meta 标题读方案名（用户定 2026-11-27：四车道全部放开收录，不再 noindex）
- 文案律（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：界面文案住文件开头字典按归一 `lang` 索引；方案名、描述等 `{ zh, en }` 数据一律 `tpl?.name[lang]` / `tpl?.desc[lang]` 形态取值，不写 `lang === "zh" ? …zh : …en` 三元；meta 标题的语种后缀（zh「方案」/ en「 Style」）住文件开头 `META_NAME_SUFFIX` 字典，与方案名拼接
- 缩略图：`assets/showcase/flat-minimal.webp`（2:1，本页首屏截图）登记进 ShowcaseCard THUMBS
- 文字色配对：`EYEBROW` / `LEAD` 常量不固定文字色，hero 与统计格调用时配 `muted-foreground`，画布上的 `SectionHead` 配 `foreground`；色卡角色、交互说明、轨道标签、排版规格、原则卡与收尾卡正文 `foreground`；无状态背景的危险演示文字 `text-destructive`；真实 `bg-muted` 色块、收尾分区标题与页脚 `muted-foreground`，收尾分区内的 `bg-background` 卡片及其中 `bg-muted` 图标盒分别重新配对
