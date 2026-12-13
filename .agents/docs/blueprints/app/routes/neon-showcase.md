# Showcase · neon-gradient 车道（routes/neon-showcase.tsx · routes/neon-showcase.css）

做什么：Showcase · neon-gradient 车道——正本 `app/routes/neon-showcase.tsx` + 独立 Tailwind 入口 `neon-showcase.css`（`tailwindcss source(none)` + neon 方案，扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、bare-not-found、icons、shader-background、showcase-back-to-top）；路由 `/neon/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`

## 组合

- [animated-content](../ui/skins/animated-content.md) — 使用其 `AnimatedContent`
- [appearance-panel](../components/appearance-panel.md) — 使用其 `AppearancePanel`
- [nav-bar](../ui/skins/nav-bar.md) — 使用其 `NavBar`
- [shader-background](../components/shader-background.md) — 使用其 `ShaderBackground`
- [showcase-back-to-top](../components/showcase-back-to-top.md) — 使用其 `ShowcaseBackToTop`

## 步骤

- 正本 `app/routes/neon-showcase.tsx` + 独立 Tailwind 入口 `neon-showcase.css`（`tailwindcss source(none)` + neon 方案，扫描 `app/ui/skins`、本页、appearance-panel、style-swatch、style-switch-overlay、copy-style-css、bare-not-found、icons、shader-background、showcase-back-to-top）；路由 `/neon/:lang/showcase/:slug`；共享律见 `.agents/skills/site-shell/references/showcase-shared.md`
- 观感全部读 neon 令牌——背景三档随外观切换（schemes.md「逐案签名」第 4 条），品牌与语义两档同值
- 头部：sticky、bg-muted（渐变填充车道自动上色），锚点导航（色盘 / 交互 / 排版 / 规则），右侧控件组固定顺序 AppearancePanel → CopyStyleCss → 语言切换
- hero：bg-muted 渐变色带——kicker 眉标、headline 档大标题（字重随方案令牌）、方案描述、primary + outline 两 CTA（primary 查看组件 → `/neon/:lang/docs/overview`，outline 阅读文档 → `/neon/:lang/docs`）；底部统计格（4px 描边 / 12px 圆角 / 500ms 色流 / 22 枚令牌）border-border 分隔；hero 不设标本卡、不使用 iframe；hero 装饰底层：hero 色带内铺 `ShaderBackground`（.agents/docs/blueprints/app/components/shader-background.md，`absolute inset-0` 包装、内容层相对定位在上），令牌取色读 neon 当前档实档、随外观切换重采样；同屏只此一处重量级装饰；外框静态无 hover
- 色盘：22 枚语义令牌 stylekit 式色卡（形态见 `shared.md`「色彩系统色卡」——内联读 `var(--token)` 随外观切换重采样：背景三档变、品牌与语义不变；块内原值小签，卡下令牌名与角色）+ 前景/背景对比对（Aa 四对）+ 渐变填充车道色带：八族填充内联读 `var(--fill-*)` 作 background-image，渐变身份直接可见；色卡与填充带静态
- 交互四法则（教学画布，按钮形态纪律豁免）：01 色流悬停（品牌件 hover:bg-primary-hover，background-position 0%→100% 滑过 500ms ease-out，不位移不缩放）；02 按压电激活（active:shadow-frame-active 内白，lift / crush 显式空操作）；03 焦点光晕环（focus-visible:focus-ring 青实线加同族光晕，destructive 转 rose）；04 家族光晕（hover 换 shadow-frame-hover / shadow-block-hover 同族霓虹）；演示件只挂颜色 / background-position / 阴影过渡，不挂位移动画；对照轨道：500ms ease-out 色流 vs linear（此处禁止）
- 规则：Do / Don't 两卡（形态见 `shared.md`「设计规则区形态律」）+ 七条识别点原则卡（背景分档 + 品牌语义单档 / 渐变填充车道 / 4px 对比边框 / 家族光晕（夜）与同族柔影（日） / 大圆角 / 大写标签与 mono / 色流不位移），Don't 含 rounded-none、细边框、灰卡、渐变文字、纯色家族填充；原则卡静态
- 收尾：六卡「为什么选 neon」（背景分档 + 品牌语义单档 / 渐变即身份 / 光晕建层级 / 色流反馈 / 成对文字色 / 打印恒白），共享边框卡片表——容器四边闭合，分隔线只落非末行底边与非末列右边
- 页脚只留身份与版权、整块居中（用户定 2026-12-12，见 `shared.md` 页脚律）：bg-muted + 顶部边框，内容容器同正文宽度，只有两行——首行品牌块（N 小方标 + Litefy + 方案 tagline）居中，次行边框横贯容器、线内只有居中的版权文案；页脚内无导航链、无主页、无语言切换；页尾挂 `ShowcaseBackToTop`；文案双语内置路由内；meta 标题读方案名（用户定 2026-11-27：四车道全部放开收录，不再 noindex）
- 文案律（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：界面文案住文件开头字典按归一 `lang` 索引；方案名、描述等 `{ zh, en }` 数据一律 `tpl?.name[lang]` / `tpl?.desc[lang]` 形态取值，不写 `lang === "zh" ? …zh : …en` 三元；meta 标题的语种后缀（zh「方案」/ en「 Style」）住文件开头 `META_NAME_SUFFIX` 字典，与方案名拼接
- 缩略图：`assets/showcase/neon-gradient.webp`（2:1，标本卡：色卡带 + 渐变按钮行 + 输入框行 + 勾选/开关/滑杆行，同 flat-minimal 缩略图管线）登记进 ShowcaseCard THUMBS
- 文字色配对：hero 大标题、统计值、分区标题、收尾标题与表面图标盒不得继承画布白色；画布上的排版组题等次要文字读 `foreground`
