# Showcase · minimal 车道（routes/showcase.tsx）

- 正本 `app/routes/showcase.tsx`，`links` 挂 `global.css`；路由 `/:lang/showcase/:slug`，共享律见同目录 `shared.md`
- 正文五块：hero（kicker 眉标 + headline 档方案标题 + 方案描述 + 双 CTA——primary 查看组件 → 本车道 `docs/overview`、outline 阅读文档 → 本车道 `docs`，+ 实时色阶卡）与色彩系统、排版、交互、设计规则四块，文案双语内置路由内；hero 实时色阶卡是标本位，保持 Card 默认宽度不取宽
- 交互区（四法则教学画布，按钮形态纪律豁免）：01 悬停上移——hover:lift 纵向上移半步、主色加深走 primary-accent 悬停态；02 按压先落回再内凹——active:crush 位移归零、active:shadow-frame-active 经 --press-inset-delay 延迟跟进，释放立即回弹；03 染色柔影——faint / subtle / base / elevated 四档静态陈列，随品牌色阶切换染色，暗档维持纯黑加白亮环；04 克制时长——motion-frame 150ms 微反馈，对照三档 150 / 300 / 500 与减动效归零；演示砖色值全走语义令牌，交互件挂 focus-visible:focus-ring
- 色彩系统区：12 枚语义填充令牌（画布 / 正文 / 次要容器 / 表面文字 / 品牌 / 品牌按压 / 强调背景 / 边框描边 / 危险 / 信息 / 成功 / 警示）stylekit 式色卡网格（形态见 `shared.md`「色彩系统色卡」），`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6`；色阶切换只由 hero 的 `PaletteSection` 承担，页面不静态陈列色阶可选项；独立令牌清单区删除（用户定 2026-12-05）
- 设计规则区：只放 Do 与 Don't 两个带标题面板（形态与代码示例见 `shared.md`「设计规则区形态律」），Do 四条——样式来自方案令牌 / 圆角与阴影逐档配对 sm 8 / md 12 / lg 16 / xl 24 / 悬停上移半步、按压先落回再内凹 / 留白走数字刻度、动效只答 150 / 300 / 500ms；Don't 四条——渐变文字 / 悬停才显示的控件 / 页面写死色值 / 双线边框；Do 与 Don't 条目数相等，文案随柔和激进档与染色柔光取值同步
- 文字色配对：hero 与页脚的说明文字 `text-muted-foreground`；`DemoBrick` 的 press / duration 两枚 `bg-muted` 演示钮 `text-muted-foreground`，duration 的 hover 切 `primary-foreground`；透明卡片与 `bg-background` 演示面上的说明、规格、令牌角色与统计标签 `foreground`；hero 内透明色阶卡显式配 `foreground`
