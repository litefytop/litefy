---
version: alpha
name: Litefy UI — Flat Minimal
description: Design language of the Litefy UI flat-minimal style template — a calm, square-cornered system for enterprise consoles and information-dense applications. Cool white canvas, pale-sky surfaces, deep-sky brand, 1px hairline boundaries, zero radius, zero shadow. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(97.7% 0.009 236)'
  foreground: 'oklch(17.5% 0.032 243)'
  muted: 'oklch(95.1% 0.018 236)'
  muted-foreground: 'oklch(29.4% 0.066 243.157)'
  disabled: 'oklch(92.2% 0 none)'
  disabled-foreground: 'oklch(43.9% 0.066 243.157)'
  accent: 'oklch(82.8% 0.09 240.876)'
  accent-foreground: 'oklch(29.4% 0.066 243.157)'
  border: 'color-mix(in oklab, var(--foreground) 14%, transparent)'
  primary: 'oklch(39.1% 0.09 240.876)'
  primary-foreground: 'oklch(99.2% 0.005 236)'
  primary-hover: 'oklch(37.9% 0.078 243.435)'
  destructive-foreground: 'oklch(39.6% 0.141 25.723)'
  destructive: 'oklch(80.8% 0.114 19.571)'
  destructive-hover: 'oklch(88.5% 0.062 18.334)'
  info-foreground: 'oklch(37.9% 0.146 265.522)'
  info: 'oklch(80.9% 0.105 251.813)'
  info-hover: 'oklch(88.2% 0.059 254.128)'
  success-foreground: 'oklch(39.3% 0.095 152.535)'
  success: 'oklch(87.1% 0.15 154.449)'
  success-hover: 'oklch(92.5% 0.084 155.995)'
  warning-foreground: 'oklch(42.1% 0.095 57.708)'
  warning: 'oklch(90.5% 0.182 98.111)'
  warning-hover: 'oklch(94.5% 0.129 101.54)'
  dark-background: 'oklch(21.5% 0.04 243)'
  dark-foreground: 'oklch(96% 0.012 236)'
  dark-muted: 'oklch(16.5% 0.03 243)'
  dark-muted-foreground: 'oklch(90.1% 0.058 230.902)'
  dark-disabled: 'oklch(26.9% 0 none)'
  dark-disabled-foreground: 'oklch(70.8% 0.058 230.902)'
  dark-accent: 'oklch(37.9% 0.078 237.323)'
  dark-accent-foreground: 'oklch(90.1% 0.058 230.902)'
  dark-border: 'color-mix(in oklab, var(--foreground) 14%, transparent)'
  dark-primary: 'oklch(68.5% 0.169 237.323)'
  dark-primary-foreground: 'oklch(16.5% 0.03 243)'
  dark-primary-hover: 'oklch(74.6% 0.16 232.661)'
typography:
  sans:
    fontFamily: 'Inter, system-ui, sans-serif'
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  headline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 3.75rem)'
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.015em
  h1:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.01em
  h2:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.01em
  h3:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.4
  h4:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.4
  h5:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.4
  h6:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    lineHeight: 1.7
  description:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    lineHeight: 1.75rem
  label:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 600
    letterSpacing: 0.02em
  overline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 500
    letterSpacing: 0.1em
  kicker:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: 0.1em
    textTransform: uppercase
  code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.25rem
  table-code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.8125rem
rounded:
  none: 0px
  xs: 0px
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  2xl: 0px
  3xl: 0px
  4xl: 0px
  full: 9999px
  pill: 0px
spacing:
  base: 0.25rem
  pad-block: 3rem
heights:
  control: 2.75rem
  field: 2.75rem
borders:
  control: 1px
  hair: 1px
  frame: 1px
motion:
  duration-sm: 120ms
  duration-md: 240ms
  duration-lg: 480ms
  ease-frame: 'cubic-bezier(0.4, 0, 0.2, 1)'
---

## 总览

1. 整体观感：冷白画布、浅天蓝表面、深天蓝品牌色、1px 发丝边界、全直角、零阴影、充裕留白。识别点七条：**冷调蓝系、发丝边界、全直角、零阴影、边界建层级、颜色带语义、克制**。
2. 设计意图：为企业后台与信息密集应用设计——信息密度高、状态必须一眼分明、操作不容歧义。层级由边界线、两层底色与留白建立，禁止靠阴影、透明度或调淡文字表达；颜色永远携带含义，说不出某块颜色标的是哪种状态或动作，它就不该出现。
3. 运行期换色：开 `[data-brand]` 梯（用户定 2026-11-26；2026-12-05 随 primary 三令牌方案整梯重写）——每档自答 `--primary`（该色相 500 深档，solid 方案）与 `--primary-hover`（同源深化），昼夜异答，`-foreground` 全局作答不随档变；13 色相档值住 `index.css` 的 ramp 块，`default` 档并入 `:root` 基答（独立块撤销）。悬停车道随品牌同色相派生（用户定 2026-11-26）：每档加答 `--accent`，日档 `oklch(82.8% 0.09 <该档色相>)`、夜档 `oklch(37.9% 0.078 <该档色相>)`——L/C 锚定只换色相；`--accent-foreground` 单源由 `:root` / `.dark` 作答不随档变。成对达标由 `scripts/check-color-pairs.mjs` 全档核算。
4. 权威分工：文件头 YAML 块是 token **数值的唯一权威**；本方案 `index.css` 的 `@theme` 是其实现，两边逐档对齐，不一致以 YAML 为准并报告冲突。组件槽位与角色档位归 `.agents/blueprints/ui/skins/<name>.md`；通用外观律归 delivery 技能；无障碍下限归 ui-rules 技能——本文件只答方案数值与方案语言边界。
5. 冲突裁决：用户明确要求 > 本规范 > 模型自己的品味；用户要求违反硬性禁令时，先说明并给出合规替代，再按用户最终决定执行。代码审计只记录问题、不自动修复，等待指令处理。

## Colors

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布。页面根容器固定 `muted`；topbar / sidebar / footer 不设背景色、继承根层；main / hero 显式 `background`。dialog / popover 面板统一 `background`，靠遮罩或阴影分层。
2. `accent` / `accent-foreground` 只作 hover 交互态，不做静态区块背景；骨架屏、聊天气泡、代码片等静态块读 `muted`。`primary` / `primary-foreground` / `primary-hover` 三件按用户定 2026-12-05 三令牌方案作答：`primary` 强色变体走 solid 方案（控件激活面 `bg-primary` + `text-primary-foreground`：主按钮 / Segment / Toggle / Tabs primary 变体 / checked 态 / 日历选中日），并承担品牌文字（toc / tree / listbox 激活行、tabs line 变体、当前页 / 内链 / 勾选标）与行首 marker / 进度开关滑块填充 / 时间线圆点等图标级强指示——阅读面激活（toc / tree / listbox）是 marker + `text-primary`、不铺包裹底（`primary-light` 浅色变体与 fill 方案包裹机制已删除，用户定 2026-12-05）；`primary-hover` 同源深化档；`primary-foreground` 强色块配对前景。焦点描边、ring 与 shadow-checked 等笔画角色读 `primary` 强色档，亮暗档画布可读；`primary` 稀缺使用，不做大面积常驻区块背景。
3. 轨道与进度槽镂空透出底层 `muted`，靠 `border` 对比线识别；不要求 `background` 与 `muted` 达 3:1。控件静置面与画布同色，靠 `border` 与 focus ring 分离。
4. 四案三梯运行期档集合同一套（用户定 2026-12-06；同日修订选项集）：`data-muted` 23 档（default + 8 近中性族 + 13 品牌命名档，muted 无限制）只重指向 `muted` / `muted-foreground`（中性族与彩色命名档同构：亮族 200 / 800、暗族 900 / 200），不带 `background`；`data-background` 9 档近中性族（default + 8 族）只重指向 `background`（亮族 100 / 暗族 800，`card` / `popover` 跟随）；`data-brand` 十三色相档随 2026-12-05 三令牌方案整梯自答 `--primary` / `--primary-hover` 两件、`-foreground` 全局作答不随档变。本案悬停车道随品牌同色相派生（`data-brand` 每档加答 `--accent`），不随 muted 档变；default 档并入 `:root` / `.dark` 基答（冷白 + 天蓝 muted），不单独出块。禁用档固定中性灰，不随身份色移动；状态四族与 `-fg` 配对不变。`destructive` 词形保留，不引入 `card` / `popover`；`secondary` 不设（用户定 2026-12-04：非主按钮走 outline 变体）。
5. 色板数值的唯一权威是文件头 YAML；下表数值来自本方案 `index.css` 的 `:root` / `.dark`，两处已对齐。渐变只由 `--fill-*` 附加通道提供，基础令牌保持纯色。

## Typography

1. 单一 sans 族（`typography.sans`），代码用 `typography.mono`。九档**阅读角色**加两档**展示角色**（`headline` / `kicker`，只单挂、不进长文作用域），不是尺寸；阶梯已在方案 `@theme` 命名（`--text-h1…h6`、`--text-headline`、`--text-kicker`、`--text-overline`、`--leading-head`、`--leading-headline`、`--leading-body`、`--tracking-headline`、`--tracking-overline`、`--text-table-code`），业务写档名（`text-h1 leading-head`），不写自造值。
2. 档位表：

   | 档            | 令牌（工具类）                     | 字号           | 字重 | 用途                       |
   | ------------- | ---------------------------------- | -------------- | ---- | -------------------------- |
   | `headline`    | `typo-headline`                    | clamp 2.25rem → 3.75rem（随视口） | 700  | 仅首屏 / 展示时刻，每屏至多一个 |
   | `kicker`      | `typo-kicker`                      | 1.625rem，大写，最宽字距    | 500  | 首屏引导行（正文 × φ 黄金档） |
   | `h1`          | `text-h1 leading-head tracking-tight` | 1.75rem     | 700  | 页面标题                   |
   | `h2`          | `text-h2 leading-head tracking-tight` | 1.375rem    | 700  | 章节标题（自带底部分隔线） |
   | `h3`–`h6`     | `text-h3`…`text-h6`                | 1.25 → 1rem | 600 | 子章节；**严禁跳级**      |
   | `body`        | `text-base leading-body`           | 1rem / 1.7     | 400  | 段落                       |
   | `description` | `text-base` → `sm:text-lg`         | 1rem → 1.125rem | 400 | `foreground` 说明文字      |
   | `label`       | `text-xs font-semibold tracking-*` | 0.75rem，+0.02em 字距 | 600 | 字段标签、分组标题   |
   | `overline`    | `typo-overline`                    | 0.75rem，大写，最宽字距 | 500 | 章节眉标            |
   | 行内 code     | `text-sm`（mono）                  | 0.875rem       | 500  | 标题与正文里的行内代码     |
   | 表格里的 code | `text-table-code`                  | 0.8125rem      | 500  | 单元格密度最高的一档       |

3. 标题行高统一 `leading-head`（1.4），正文行高统一 `leading-body`（1.7）——长文阅读留足行间；段间距 ≥ 1.5 倍行高；禁止两端对齐；可读行宽走 `max-w-[40em]` 居中正文列（中文 40 字 / 拉丁 80 字符同时成立，随字号缩放），页面框 80rem；**小屏可聚焦输入字号不得低于 16px**（iOS Safari 聚焦低阈值输入会整页放大），这条下限由方案保证；错误与空状态文案写清「问题 + 下一步动作」。
4. 长文作用域：规则写在 `index.css` 的 `@layer base` 内的 `@scope (.typography) to (.not-typography)` 块里、选择器只写元素名——@scope 不加权，发射在 preflight 之后，变体、`className`、内联值都压得过它。排版字符经 `@apply typo-*` 复用单挂家族（约定见 schemes/typography.md 蓝图），scope 只补节奏；岛挂 `not-typography` 隔离；业务禁止在容器里重抄作用域已经给的东西。基线：Chrome 118+ / Safari 17.4+ / Firefox 128+。

## Layout

1. 留白一律走 Tailwind 数字乘道（`gap-3` / `p-6`），单基础值 `--spacing` 0.25rem（4px 栅格）、含 0.5 半步精修（2px），禁止手写固定 px 与更细刻度；语义档只作文档约定不进 CSS（`xs`≡1 / `sm`≡2 / `md`≡3 / `lg`≡4 / `xl`≡6 / `2xl`≡8），机制值（`px-control-x`、`py-snug` 这类反解档）另计；兄弟间隙基线 1rem（`gap-4`）。
2. 页面留白三角色，互不混用：内联留白（顶栏 / 侧栏 / `main`）`px-4` → `md:px-6` → `lg:px-8`；区块节奏 `py-12` → `md:py-16` → `lg:py-20`（同一组数值另有 `--pad-block` 3rem / 4rem / 5rem 供少数内联样式读取，必须同值）；卡面内边距读 `--padding-panel` 1.5rem 恒值。
3. `main` 是 container 不是 block；方案不给页面级裸元素挂全局样式，留白由 markup 自己写数字、按断点给档。
4. Layout 断点三档：40rem / 48rem / 64rem；长文栏自己的 80rem 分界线归 Toc，不占三档。容器查询断点按用途归族：紧凑布局族 28rem。新用途先归族，不发明新值。
5. 尺寸与布局：优先 max-width 自适应，内容列 `margin-inline: auto`；宽度与高度走 `--spacing` 数字乘道、随案缩放，`--container-*` 只任 `@container` 断点不作宽度 utility，不设跨案恒定盒、不写 rem 定值（唯一 em 例外是正文行宽），同一元素只挂一枚宽度 utility；定档件取 16n 单位、浮层宽度对视口负责，六条车道与选道顺序见 delivery `references/skin-rules.md` 第 16 条；浮层自带默认尺寸且不随内容跳动；自由尺寸走内联覆盖。
6. 命中区：`--height-field`（输入类带框壳）与 `--height-control`（其余一切可交互盒）同值 2.75rem（44px），语义分开为的是两类密度能各自调整。三条车道、外扩互压 12px 判据、连体组内层让位、输入壳热区细则见 ui-rules 技能 `operable.md` 8–12、23–25 条；禁止为组件开 `data-size` 尺寸阶梯。

## Elevation & Depth

1. **零阴影是本方案的身份**：`--shadow-frame` / `--shadow-block` / `--shadow-surface` / `--shadow-elevated` / `--shadow-hint` 与按压内阴影全部答 `none`，`--elevation-*` 不设档。皮肤串照常写 `shadow-frame` 系角色类，本车道得到「无阴影」而不是缺失——切换方案时改变的是观感而不是丢失。唯一豁免是 `shadow-checked` / `shadow-unchecked` 扁平双环（画布色间隙 + 主色/`muted-foreground` 外环，blur 为 0）：它们是选中与未选中环不是阴影，几何同构、足迹同档。
2. 层级三车道，只靠它们建立：**边界线**（1px `border`，control / hair / frame 同值 1px）、**两层底色**（`muted` 基底与局部容器、`background` 阅读画布，逐案数值见 YAML 与 `ui/schemes/elevation.md`）、**留白**。禁止用阴影或透明度补深度。
3. 浮层（Dialog / Drawer / Menu / Popover / Tooltip / 命令面板）一律带框：`border-frame` 描边 + `accent` 背景，无阴影派不出现；轻提示（Tooltip / Toast）同样只有描边（`shadow-hint` 答 `none`），Toast 卡面为语义浅底（状态块规则）。
4. 无边框宿主上的操作控件必须自带边界：控件默认形态「填充或文字 + 1px 边框」，承重面不裸放。容器自带边界宿主复位；业务侧出口 `data-border="none | solid"`。
5. 焦点（机制值，`index.css` 的 `--focus-*`）：2px 实线 outline、offset 2px、无阴影 glow，昼夜同读 `primary` 强色档（亮暗档画布可读）；invalid / destructive 在亮档转 `destructive-foreground`、暗档转 `destructive`，保持同形。方案不设全局 `:focus-visible` 兜底——每个可聚焦件由皮肤显式挂 `focus-visible:focus-ring`（destructive 挂 `focus-ring-destructive`），内层件不挂即无环；环是方案层机制，皮肤只挂角色类、不自绘样式。常态或选中已外挂双环的控件（Checkbox / Radio / ColorSwatch / CardSelect 的 `shadow-unchecked` / `shadow-checked`，占 2px 画布间隙 + 2px 外环）挂 `focus-ring-halo`：只画 2px outline、offset 取 `--focus-offset` + 4px，让开状态环足迹再留 2px 空隙，静置环与焦点环两层共存（`focus-ring` 的 box-shadow 会顶掉状态环，见 `ui/schemes.md`「共享角色类」第 6 条）。焦点环禁止消失，允许换形态，不得只去掉 outline 而不给替代。
6. 滚动条：全方案统一 6px 常显经典滚动条——`::-webkit-scrollbar` 定宽、thumb 答 `var(--border)`、track 与 corner 透明、箭头按钮隐藏；Firefox 车道（`@-moz-document`）标准属性答 `thin` + `var(--border)`。标准属性不得出现在 Chromium——非初始值会丢弃 webkit 定档、退化为覆盖式滚动条自动隐藏；组件层一律不设 scrollbar 样式。

## Motion

1. 动效人格：克制、利落、无位移。允许的动作只有颜色换档与淡入淡出（透明度 0↔100）、折叠展开；禁止弹跳、回弹、速度感应、位移抬升与戏剧化登场（格子波形、摇曳类不进本方案）。`lift` 在本车道位移为 0——悬停反馈只换色，不挪动。
2. 时长三档住 `--duration-*`（`sm` 120ms / `md` 240ms / `lg` 480ms），微交互默认档 `--transition-duration-frame` 120ms（`motion-frame` 束即读它）；缓动统一 `ease-frame` `cubic-bezier(0.4, 0, 0.2, 1)`。禁止裸时长与裸缓动（`duration-150`、`ease-[ease]` 这类绕档写法不出现——它们同时绕过减动效契约）。
3. 按压唯一入口是 `crush` 工具类：位移 0 + `brightness(0.95)` 压暗；禁止手写 `translate-(--translate-crush)` 丢掉压暗，禁止位移代替换色。
4. 悬停反馈只换色：可点条目悬停吃 `accent` 对，品牌件悬停吃 `primary-hover` 深化档；不升阴影档（没有阴影可升）、不位移。
5. 减动效契约：`prefers-reduced-motion: reduce` 或 `data-motion="reduce"` 时全部时长令牌清零、CSS 动画压到 1ms；JS 侧动效读 `useMotionPreference`。任何绕过令牌的时长都等于绕过契约。
6. 透明度豁免清单（全方案仅此五条，其余弱化态不在其中）：`border` 令牌自身的 14% 洗边、悬停显现过渡的 0↔100（tooltip、toast 关闭钮、字段提示）、遮罩渐隐（scroll-shadow 的画布色渐变）、图表数据编码的透明度（`fill-opacity` 与 donut / radar 的降权 dim——图表以透明度叠色为媒介）、日历外月日期文字的 50% 透明（`text-foreground/50` 文字色 alpha 而非元素 opacity，对画布实测约 3.7:1，用户接受取舍 2026-11-20）。其余弱化态按背景配对选择 `foreground` / `muted-foreground`，或用图形差异（划线、换色）表达，不用 opacity。

## Shapes

1. **全直角是唯一形状答案**：`@theme` 用 0px 回答半径阶梯每一档（含 `pill` / `swipe`），共享代码写来的 `rounded-lg` 在这里得到直角而不是不生成——切换方案时改变的是观感而不是丢失。皮肤禁止写 `rounded-full`（静态圆不读令牌，谁也答不成 0）——圆点、胶囊一律 `rounded-pill`（本方案答 0px，得直角），本方案无圆形。
2. 轨道族（滑块 / 进度条 / 开关轨）：矩形直角、无额外描边、纯色块，未填充底挂 `bg-border` 对比线（读 `--color-border`，用户定 2026-11-26，见 Elevation 第 2 条）、填充 `primary`；轨道一律连续条，格子形态不进本方案——输入滑块的反馈靠值气泡与按压，不靠格子与速度波。
3. 连体控制组（拼接输入 + 按钮）内角自然为 0，端帽无需处理。

## Components

1. 组件不拥有颜色与尺寸，只挑档位：颜色取 `colors` 语义名，间距取数字尺度，命中区按 44。数值唯一权威是文件头 YAML；逐属性 API 与变体归组件文档。已迁移组件的角色与槽位见 `.agents/blueprints/ui/skins/<name>.md`，此处不再重述。
2. Avatar 圆角走主题圆角阶梯（`rounded-md`，本方案答 0px）。SwipeActions 行体为方角轨道面（同 Banner），不用圆角（全直角宪法）。
3. 未迁移组件档位短条（随各组件重构迁入其皮肤蓝图）：

   1. Input / Select 触发器 / 字段壳：`background` 背景色 + `foreground` 前景色，1px `border` 描边 + `--height-field` 下限，无阴影；聚焦 = 描边转 `primary` 2px 或外壳换 `accent` 填充，`invalid` 转 `destructive-foreground`。
   2. Card：`background` 背景色 + `foreground` 前景色，1px `border-frame` 描边，盒内边距读 `--padding-panel`，流体尺寸；可点卡悬停只换边界与文字色，静态卡禁一切 hover 动效。
   3. 浮层（Dialog / Drawer / Menu / Popover / Tooltip / 命令面板）：`accent` 背景 + `foreground` 文字色 + `border-frame` 描边，无阴影——浮层一律带框。
   4. bar 形态容器（顶栏 / 侧栏 / 底栏 / hero）：`muted` 背景色 + `muted-foreground` 前景色，靠边界线分区，不叠阴影。
   5. 状态块与状态标签：静态背景取 `<status>` 静置背景色，文字取对应 `<status>-fg`；状态色只用于状态，不作装饰、不当大面积背景色。
   6. Toc：长文栏 80rem 分界线归它自己，不占 Layout 三档断点。
7. 组容器凹陷（recess）：凹陷不设独立色档——井档随两层底色撤销（用户定 2026-11-25）。字段族自 2026-11-28 整面统一：壳整面挂background `bg-background` 配 `text-foreground`，字段内区、值区、多行域透明融入壳面，不再挂 `bg-background`；轨道族改读 `border` 对比线（用户定 2026-11-26，见 Elevation 第 2 条）；旧 `--padding-well` 随井档删除（答 0，删后无位移）。

## Do / Don't（方案语言边界）

1. 禁圆角：任何非零半径；本方案皮肤只写 `rounded-none` 与 `rounded-pill`（本方案答 0px），禁止 `rounded-full` 与任何字面圆角值。
2. 禁阴影：`shadow-sm|md|lg|xl|2xl`、`drop-shadow-*`、任何 blur ≥ 0 的 box-shadow；唯一豁免 `shadow-checked` / `shadow-unchecked` 扁平双环（blur 0）。层级只靠边界线、两层底色与留白。
3. 焦点环原样保留——它是无障碍的下限；禁止 `focus:outline-none` 而不给替代描边。
4. 品牌色稀缺：一屏一个主操作，`primary` 禁止大面积铺面；状态色只用于状态，不当装饰、不当层级。暗档禁止白字压 sky-600 / sky-700 一类中亮蓝（4.12 / 5.34 的 700 虽过 4.5 但描边不过 3:1——品牌统一走 sky-500 + 深字）。
5. 层级禁止表达成透明度调深浅 / 灰字弱化；非当前态的弱化（图例隐藏、降权图标）按背景配对选择 `foreground` / `muted-foreground`，或用图形差异表达，不用 opacity——透明度只出现在 Motion §6 的豁免清单里（日历外月见其第六条）。
6. 禁手写焦点 / 禁用 / hover / 按压样式：交互态归方案层；禁悬停位移与升档阴影（无阴影可升）。
7. 禁灰边框（`border-gray-*` / `border-slate-*` / `border-neutral-*`）：边框一律读 `border` 令牌。
8. 通用外观禁令见 delivery `references/skin-rules.md`，排版见 `references/typography.md`，动效见 `references/motion.md`，装饰见 `references/decoration.md`，无障碍下限见 ui-rules 技能，此处不重述。
9. 交付自检：替换示例内容后页面仍一眼识别为冷静直角——**冷调蓝系 + 发丝边界 + 全直角 + 零阴影**；没有任一元素跳出数字间距或出现阴影；亮 / 暗两档来回切无破相。克制不等于空：密度靠排版与留白建立，不靠把元素调淡——宁可少一种颜色，不可少一个状态。
