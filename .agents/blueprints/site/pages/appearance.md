# 主题编辑器（routes/appearance-view.tsx · routes/appearance.tsx · routes/neo-appearance.tsx · routes/flat-appearance.tsx · routes/neon-appearance.tsx）

- 四条车道同页：minimal `/:lang/tools/appearance`，neo-brutalist `/neo/:lang/tools/appearance`，flat-minimal `/flat/:lang/tools/appearance`，neon-gradient `/neon/:lang/tools/appearance`。主体只在 `routes/appearance-view.tsx` 一份，每道一个薄路由文件（同 `tools-color` 的分工形）。页面中文名「主题编辑器」（原「配色构筑」更名，用户定 2026-12-06），英文名 `Theme Editor`。
- 薄路由只做三件事：link 本道唯一样式入口（minimal `app/global.css`、neo `routes/neo-site.css`、flat `routes/flat-site.css`、neon `routes/neon-site.css`）、挂 `SiteSkinProvider`、给出带车道前缀的 canonical；主体不重复实现、不分支判车道。
- 页面用 `HomeShell` + `SiteSkinProvider`，页头左对齐（标题 + 一行副标题），标题右侧 outline 纯图标「返回」按钮语义同颜色工具（有站内来路 `navigate(-1)`，无来路回本车道 `/docs`）；`meta` canonical 随车道前缀，`toSchemeHref` 放行本页路径。
- 布局：内容容器 `max-w-288` 居中、上下留白 `py-8`；卡片网格 `grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))]`，窄屏纵叠；读数与预设码两张整宽卡；不新增全局令牌、不写死颜色。
- 四张卡顺序固定：实时预览、配色档、配色读数、预设码。
- 实时预览：当前车道皮肤的示例件（主按钮 / 次按钮 / 输入壳 / Slider / Card），全部读皮肤令牌类串，不内联颜色；`PaletteSection` 的 `applyAttr` 即时改根属性，预览随令牌即时更新，无需额外事件订阅。
- 配色档：四案同一套三档配置（`STYLE_TEMPLATES[].palettes` 四份相同），只有默认值不同——品牌 `data-brand`（14 档）、次要背景 `data-muted`（23 档：default + 8 近中性族 + 13 品牌命名档，无限制）、背景色板 `data-background`（9 档：default + 8 近中性族）。default 不单独出块、由各案 `:root` / `.dark` 身份值承担：minimal 中性表面、neo 白画布 + 酸绿 muted、flat 冷白 + 天蓝 muted、neon 淡紫 / 深蓝画布 + 紫粉渐变。命名档在四案取同一组 Tailwind 色阶值；`data-muted` 只切 `muted` / `muted-foreground`（中性族 200 / 800、彩色亮 200 / 800 暗 900 / 200），不带 `background`；`data-background` 只切族 `background`（亮族 100、暗族 800），`card` / `popover` 跟随。色样固定字面色（`PaletteOption.swatch`），不读运行期变量；muted 的彩色命名档色样与品牌同名字面。
- 配色读数：展示 `--primary` / `--muted` / `--background` 三枚令牌的原始计算值与各自配对前景的实算对比度；挂载与外观 / 车道切换后重算（`MutationObserver` 监听根 `class` / `data-brand` / `data-muted` / `data-background`，同 `palette-section.tsx` 的 `LiveSwatches` 形）；纯展示不复制。
- 预设码：读数卡下方一枚「复制预设码」按钮，按当前方案与 storage 中非空的档位生成 `litefy-preset:v1;style=<slug>;brand=<name>;muted=<name>;background=<name>`（未选档省略字段，缺省不写），复制走 `copyText` 与本地成功态（同颜色工具）；码只描述选择与方案，不含颜色字面值。CLI 不解析该码、不做构筑期裁剪：整套方案 CSS 分发是定案（用户定 2026-12-06），多余档是纯 CSS 块、无 JS 成本。
- 文案随 `lang`（`zh` / `en`），LABELS 内置在视图文件；不持久化自己的状态，全部落在 `useTheme`、`useMotionPreference`、路由与调色板 storage。
- 不预渲染，走 SPA 回退（同颜色工具）；车道完整性门禁把本页纳入四道页面族，`LANE_HREF` 放行 `/tools/appearance`。
