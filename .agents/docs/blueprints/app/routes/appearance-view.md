# 主题编辑器（routes/appearance-view.tsx）

做什么：主题编辑器——编辑器就是默认车道（自定义槽）的 showcase 页：`/:lang/showcase/custom`（`routes/showcase.tsx`，slug 取 `CUSTOM_STYLE_SLUG`）——slug 为 `custom` 时渲染编辑器，其余 slug 保留薄重定向回首页 `/{lang}`（lang 取路由参数，缺省站点默认语言）。页面中文名「主题编辑器」，英文名 `Theme Editor`；外观面板与首页引导卡的编辑入口经 `editorHref(lang)` 一律指向 `/{lang}/showcase/custom`。

## 组合

- [docs-shell](../components/docs-shell.md) — 使用其 `HomeShell`
- [style-derive](../lib/style-derive.md) — 使用其 `CHART_ANCHOR`、`DARK_SHELF`、`DEFAULT_SHADOW_INK`、`FACTORY_SNAPSHOT` 等
- [style-color](../lib/style-color.md) — 使用其 `parseOklch`、`formatOklch`
- [style-preset](../lib/style-preset.md) — 使用其 `encodeStylePreset`
- [use-theme-tint](../lib/use-theme-tint.md) — 使用其 `useThemeTint`
- [tailwind-palette](../ui/utils/tailwind-palette.md) — 使用其 `TAILWIND_FAMILIES`、`TAILWIND_SHADES`
- [use-theme](../ui/utils/use-theme.md) — 使用其 `useTheme`

## 步骤

### 页面骨架

- 页面用 `HomeShell` + `SiteSkinProvider`（`siteSkin`）；配色区的日 / 夜档位与全站主题同一个状态——档位读 `useTheme` 解析结果（浅色 / 深色同值，system 按系统偏好解析）；点日 / 夜即 `setTheme("light"/"dark")` 写入全局偏好并持久化，外观面板主题三档同步；编辑器页面随 `html.dark` 整页变夜档。
- 页头左对齐：标题 + 副标题「调整自定义风格的配色与形状，实时预览。」/ `Tune the custom style's colours and shape, preview it live.`；标题右侧 outline 纯图标「返回」按钮（有站内来路 `navigate(-1)`，无来路回 `/{lang}/docs`）；`meta` canonical 指向 `${siteUrl}/{lang}/showcase/custom`。
- 内容容器 `max-w-288` 居中、`py-8`；主体两栏 `lg:grid-cols-[20rem_minmax(0,1fr)]`——左栏控件卡、右栏假浏览器预览，窄屏纵叠（控件在前）。控件卡不做内部滚动（无 sticky、无 max-h），随页面自然展开；卡内边距 `p-3`。
- 左栏控件卡自上而下五节（共用 `Section`：标题 + 控件，`flex flex-col gap-3`）：配色、圆角、阴影、字体、操作区。
- 保存行为：任何控件变更 → 引擎即时派生并应用（防抖 ~100ms）→ 防抖写 `custom-style`；无显式「保存」按钮。控件值永远回填自快照（不读运行期令牌）。打开编辑器起点永远是自定义槽当前快照，不做「以当前预设为底拷贝起步」。
- 不设紧凑布局切换、不改 `--spacing`；不预渲染，走 SPA 回退；车道完整性门禁按四道页面族（首页 / docs / showcase / tools/color）核对（见 `app/react-router.config.md`）。

### 配色节

- 标题行右端一枚浅 / 深 SegmentGroup：英文 `Light` / `Dark`、中文「日档 / 夜档」；组名英文 `Light / dark shelf`、中文「日/夜档位」；选中值读解析后的主题档，切换写 `setTheme`。快照双档 `colors: { light, dark? }`，夜档缺省 = `DARK_SHELF`，不做派生。
- 六组基色（品牌色 / 图表色 / 次要背景 / 强调 / 画布 / 阴影色），每组收起一行：当前色点（`size-4` 方块）+ 槽名 + 右端命中名（「家族 档位」如「蓝 600」）+ 右箭头；整行 `button`，`aria-haspopup="dialog"`。
- 槽位映射：品牌色 → 当前档 `colors[shelf].primary`；图表色 → 当前档 `chart.light`（日）/ `chart.dark ?? chart.light`（夜），写 `tint.setChartColor(shelf, value)`；次要背景 → `.muted`；强调 → `.accent`；画布 → `.background`；阴影色按档读写——日档 `shadow.color`、夜档 `shadow.darkColor ?? shadow.color`，写 `tint.setShadowColor(shelf, value)`（hook 增 `mode` 入参，双档各自落盘）。出厂日 / 夜阴影色同为 slate-900 `oklch(20.8% 0.042 265.755)`。点色墙即 `tint.setColor(shelf, group, value)` 落盘（首笔夜档先种子默认夜档再写入）；无提示行。只提供这六组，前景 / 按压 / 状态色族一律派生或不开放。出厂图表色即 minimal 的 `--chart` 蓝 600 `oklch(54.6% 0.245 262.881)`。
- 点击挂出弹窗（`@/ui/skins` 的 `Dialog`，标题为槽名，右上图标关闭，ESC / 点遮罩可关；`classNames={{ content: "sm:max-w-[40rem]" }}` 桌面 40rem、手机 28rem 上限）。
- 色墙：Tailwind 22 个色相家族 × 11 档明度（50 → 950），全视口统一布局——每家族一段：家族名独占一行（14px），下面宽度适配网格排 11 格（`repeat(auto-fit / auto-fill, minmax(...))`，不写死列数）；每格 `aspect-square`、圆角 + 发丝描边（≥44px 命中），格下标该档数字（11px 灰色）；段间 `border-b`，末段不画。点任一格写入快照（规范化成 `oklch()`）并关窗。
- 品牌色与强调两槽排除语义四色：色墙挂载时读根元素 `--destructive` / `--info` / `--success` / `--warning` 当前实值，与这四值同值的格子按 `colorDistance` 判为语义格，渲染为禁用格（`disabled` + `opacity-35` + `cursor-not-allowed`，`title` / `aria-label` 带「语义色保留」），墙顶说明「危险 / 信息 / 成功 / 警告四色留给状态色」；画布 / 次要背景 / 阴影色三槽不排除；令牌读不到时不排除。
- 图表色槽色墙只出彩色家族：5 个中性家族 slate / gray / zinc / neutral / stone 整段不渲染，墙顶说明「图表色只给彩色家族——图表系列不能落成灰」；该槽不排语义四色。
- 选中态只圈中该格下方的档位数字 label（数字外加圆角描边并转 `text-foreground`），色块本身不加对勾、不加外轮廓。每格 aria-label / title「家族 档位」，色墙 `role="group"` 的 aria-label「<槽名> 色板」。色墙 `max-h-[62vh]` 内自滚；收起态只渲染六行，色格只在弹窗打开时挂载。
- 无色相滑杆、无手输；选中的就是 Tailwind 那一档原值。命中名按解析后分量取最近一档；色板 242 格两两唯一（zinc-50 微调为 `oklch(98.6% 0 none)`），点击哪格回显哪格。
- 出厂四色命中名：日档石板灰 900 / 100 / 300 / 50，夜档石板灰 200 / 600 / 200 / 700；出厂阴影色日 / 夜同为石板灰 900。
- 色板数据住 `app/ui/utils/tailwind-palette.ts`（22 × 11 v4 oklch 原值，`temp/build-palette.mjs` 生成）。

### 圆角节

- 四档（无 / 小 / 中 / 大 = 0 / 6 / 12 / 18px，写 `--radius-md`；出厂与重置落「中」12px）；标题「圆角」，四格连排分段框（`grid grid-cols-4 gap-1 rounded-md border-hair border-border p-1`）。
- 每格竖排转角图形 + 档名（11px）：图形 `size-8` 左上转角，`border-t-2 border-l-2 border-current`，`borderTopLeftRadius` 取该档 px；格内不嵌方片。选中格铺 `bg-primary` + `text-primary-fg`，未选中 `text-foreground` + 档名 `text-muted-fg`、hover `bg-muted` + `text-muted-fg`。无派生读数行、不写 px、无滑杆。

### 阴影节

- 标题「阴影」，六档系列预设（柔和 soft / 光晕 halo / 辉光 glow / 内阴影 inner / 分层 layered / 层级 elevation）按 3×2 排（`grid grid-cols-3 gap-x-3 gap-y-6`）。
- 每格一枚 `h-9` 小砖（`rounded-xs border-hair bg-background`，档名 11px 居中），`boxShadow` 挂该系列 base 档整串（`shadowSeriesCss(series, shelf)`，随当前主题档取值）。选中态 `border-primary` + 档名 `text-primary-independent font-medium`（不铺底）；未选中 `border-border` + `text-muted-fg`、hover `border-foreground` + `text-foreground`。无模糊 / 不透明度 / 偏移滑杆。
- 六套系列共用「阴影色」槽同一色源（含 halo / glow）；阴影色按档取。说明行随选中系列给语义提示、不硬限制：柔和 / 光晕 / 辉光「适合亮色阴影，想要发光感就选亮色」；内阴影 / 分层 / 层级「适合暗色阴影，想要投影感就选暗色」（`shadowHint` 的 `bright` / `dark`）；未选系列沿用静态说明。

### 字体节与操作区

- 字体：两个下拉 `--font-sans` 与 `--font-mono`，候选为该槽出厂栈 + 系统栈组合（Inter / system-ui、Segoe UI / Helvetica Neue、Gill Sans、Georgia 衬线、ui-monospace / Consolas 等）；不加载字体文件。
- 操作区两行：首行 primary「复制预设码」/ `Copy preset code`（`encodeStylePreset` 编码为 `litefy1.<base64url>` 写剪贴板并轻提示）；次行 `grid grid-cols-2 gap-2` 并排 outline「导出 Prompt」/ `Export prompt`（左，拼提示词要求项目根运行 `npx litefy style --preset "<code>"`，说明只重写 `styles/index.css` 与 `styles/design.md`、不动组件 / 皮肤 / 依赖并读取新 `styles/design.md`；写剪贴板 + 轻提示）与「重置」/ `Reset`（右，删快照 → 应用出厂身份 → 控件回填；出厂身份唯一找回入口）。不提供「导出 CSS」按钮。

### 右栏假浏览器预览

- 壳：`cardClasses` 做壳根；整页随 `html.dark` 变夜档，预览所见即所得；chrome 条（三圆点 `destructive` / `warning` / `success` + 地址样文本「litefy.top — 每个组件，都用您的主题」/ `litefy.top — every component, your theme`，底色 `bg-muted`）+ 预览画布。
- 画布内六张预览卡（本车道皮肤 `Card`）2 列网格（`sm:` 以下 1 列）：操作（三枚 Button + chip 三档 + Badge）、表单（Input + Checkbox + Switch + 整宽 Button）、阴影（`bg-muted` 浅槽里五枚 `bg-background` 方片，逐枚挂 `--elevation-faint/subtle/base/elevated/pressed`，标注「微弱 / 轻 / 基础 / 悬浮 / 按下」）、动效三张卡（悬停 / 按压 / 聚焦，与阴影卡构成下半田字）。整栏 `hidden lg:block`。
- 动效预览卡：每张卡 = 卡题（「悬停换色」/ `Hover — colour swap`、「按压压暗」/ `Press — dim`、「聚焦环」/ `Focus — visible ring`）+ 副注（`text-xs text-muted-fg`，按本车道实值陈述，minimal 位移档 0 只写压暗）+ mono 代码行（`text-xs text-muted-fg font-mono`）+ 可玩演示砖（`bg-muted` 浅槽居中；演示砖即教学内容，豁免静态展示律）：悬停砖（`hover:bg-accent hover:text-accent-fg motion-frame`，砖文「悬停我」/ `Hover me`）、按压砖（`active:crush motion-frame`，砖文「按住我」/ `Press me`）、聚焦砖（`focus-visible:focus-ring motion-frame`，砖文「聚焦我」/ `Focus me`，注「按 Tab 查看 2px 焦点环」）。演示砖 `border-hair border-border rounded-xs` 居中砖文（`text-sm font-semibold`），时长 / 缓动出自 `motion-frame`。三档时长实读（`--duration-sm` / `--duration-md` / `--duration-lg` 毫秒值，mono 灰字 tabular-nums）挂在聚焦卡尾一处；减动效下演示砖照实归零，不做替代态。
- 预览底部一行「浏览组件」链接 → `/{lang}`。
- 文案随 `lang`，LABELS 内置视图文件。