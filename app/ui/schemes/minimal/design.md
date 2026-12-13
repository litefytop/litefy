---
version: alpha
name: Litefy UI — Minimal
description: Design language of the Litefy UI soft-minimal style template (slug minimal) — a minimal skeleton over quiet soft surfaces: monochrome-first with a single brand colour, diffuse paired shadows, field shells carrying the two-layer base with hover-only `accent`, and a 4px numeric spacing grid. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(98.4% 0.003 247.858)'
  foreground: 'oklch(14.5% 0 none)'
  muted: 'oklch(96.8% 0.007 247.896)'
  muted-foreground: 'oklch(14.5% 0 none)'
  disabled: 'oklch(87% 0 none)'
  disabled-foreground: 'oklch(43.9% 0 none)'
  accent: 'oklch(86.9% 0.022 252.894)'
  accent-foreground: 'oklch(14.5% 0 none)'
  border: 'color-mix(in oklab, var(--accent) 50%, transparent)'
  primary: 'oklch(20.8% 0.042 265.755)'
  primary-foreground: 'oklch(98.5% 0 none)'
  primary-hover: 'oklch(42.8% 0.042 265.75)'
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
  dark-background: 'oklch(37.2% 0.044 257.287)'
  dark-foreground: 'oklch(98.5% 0 none)'
  dark-muted: 'oklch(44.6% 0.043 257.281)'
  dark-muted-foreground: 'oklch(98.5% 0 none)'
  dark-disabled: 'oklch(26.9% 0 none)'
  dark-disabled-foreground: 'oklch(70.8% 0 none)'
  dark-accent: 'oklch(92.9% 0.013 255.508)'
  dark-accent-foreground: 'oklch(14.5% 0 none)'
  dark-border: 'color-mix(in oklab, var(--accent) 50%, transparent)'
  dark-primary: 'oklch(92.9% 0.013 255.508)'
  dark-primary-foreground: 'oklch(14.5% 0 none)'
  dark-primary-hover: 'oklch(70.9% 0.013 255.508)'
typography:
  sans:
    fontFamily: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif'
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  headline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 3.75rem)'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.025em
  h1:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.35
  h2:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.35
  h3:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.35
  h4:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.35
  h5:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.35
  h6:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    lineHeight: 1.75
  description:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    lineHeight: 1.75rem
  label:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 600
    letterSpacing: 0.025em
  overline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 500
    letterSpacing: 0.1em
  kicker:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: 0.1em
    textTransform: uppercase
  code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.25rem
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
  pill: 9999px
spacing:
  base: 0.25rem
  pad-block: 3rem
heights:
  control: 2.75rem
  field: 2.75rem
borders:
  control: 0px
  hair: 1px
  frame: 1px
motion:
  duration-sm: 150ms
  duration-md: 300ms
  duration-lg: 500ms
  press-inset-delay: 80ms
  ease-frame: 'cubic-bezier(0.4, 0, 0.2, 1)'
---

## 总览

1. 整体观感：扁平的浅灰中性面、发丝软边界、扩散柔影、8–24px 大圆角、亮档近黑（暗档近白）的一支品牌色、充裕留白、零多余颜色；字段族整面统一background——壳与内层件同面。识别点七条：**单色优先、发丝软边界、扩散柔影、同色muted、大圆角阶梯、一处品牌色、留白分层**。
2. 设计意图：柔和极简是「极简骨架 × 软表面」的混合语言——骨架层无色即品牌，颜色永远携带含义，说不出某块颜色标的是哪种状态或动作，它就不该出现；表面层借轻新拟态的思路表达凹凸（muted底色沉一阶），不做高对比立体。层级由字号、留白、边界线与凹凸沉浮建立，禁止靠降低透明度或调淡文字表达；服务信息密度高的产品界面（工具、控制台、文档、表单）。
3. 权威分工：文件头 YAML 块是 token **数值的唯一权威**；本方案 `index.css` 的 `@theme` 是其实现，两边逐档对齐，不一致以 YAML 为准并报告冲突。组件槽位与角色档位归 `.agents/blueprints/ui/skins/<name>.md`；通用外观律归 delivery 技能；无障碍下限归 ui-rules 技能——本文件只答方案数值与方案语言边界。
4. 冲突裁决：用户明确要求 > 本规范 > 模型自己的品味；用户要求违反硬性禁令时，先说明并给出合规替代，再按用户最终决定执行。代码审计只记录问题、不自动修复，等待指令处理。

## Colors

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布。页面根容器固定 `muted`；topbar / sidebar / footer 不设背景色、继承根层；main / hero 显式 `background`。dialog / popover 面板统一 `background`，靠遮罩或阴影分层。
2. `accent` / `accent-foreground` 只作 hover 交互态，不做静态区块背景；骨架屏、聊天气泡、代码片等静态块读 `muted`。`primary` / `primary-foreground` / `primary-hover` 三件按用户定 2026-12-05 三令牌方案作答：`primary` 强色变体走 solid 方案（控件激活面 `bg-primary` + `text-primary-foreground`：主按钮 / Segment / Toggle / Tabs primary 变体 / checked 态 / 日历选中日），并承担品牌文字（toc / tree / listbox 激活行、tabs line 变体、当前页 / 内链 / 勾选标）与行首 marker / 进度开关滑块填充 / 时间线圆点等图标级强指示——阅读面激活（toc / tree / listbox）是 marker + `text-primary`、不铺包裹底（`primary-light` 浅色变体与 fill 方案包裹机制已删除，用户定 2026-12-05）；`primary-hover` 同源深化档；`primary-foreground` 强色块配对前景。焦点描边、ring 与 shadow-checked 等笔画角色读 `primary` 强色档，亮暗档画布可读；`primary` 稀缺使用，不做大面积常驻区块背景。
3. 轨道与进度槽镂空透出底层 `muted`，靠 `border` 对比线识别；不要求 `background` 与 `muted` 达 3:1。控件静置面与画布同色，靠 `border` 与 focus ring 分离。
4. `muted` 运行期梯（`data-muted`）23 档（default + 8 近中性族 + 13 品牌命名档，用户定 2026-12-06 muted 无限制）：只重指向 `muted` / `muted-foreground`，不再带 `background`（背景族由 `data-background` 独立承担）——中性族与彩色命名档同构取值：亮档 `muted` 族 200 / 前景族 800，暗档 `muted` 族 900 / 前景族 200；各 muted 块另答该族 `--accent`（亮 300 / 暗 700，交互签名随 muted 走）；default 档并入 `:root` / `.dark` 基答（日 slate 100、夜 slate 600）。`data-background` 是近中性族梯（9 档：default + 8 族，用户定 2026-12-06 从明度档改色板）：亮档 `background` 答所选族 Tailwind 100 档、暗档答 800 档，块序排在 muted 梯之后，`card` / `popover` 自动跟随、`muted` 与 `accent` 不动；default 并入 `:root` / `.dark` 基答（日 slate 50 / 夜 slate 700）；`primary` 品牌梯（`data-brand`）13 色相全部按三令牌方案重答（用户定 2026-12-05）：每档自答 `--primary`（该色相 500 深档，solid 方案）与 `--primary-hover`（同源深化），昼夜异答（夜档 `primary` 取亮档），`default` 档并入 `:root` / `.dark` 基答（独立块撤销）；`-foreground` 由 `:root` / `.dark` 全局作答不随档变。禁用档固定中性灰，不随身份色移动；状态四族与 `-fg` 配对不变。`destructive` 词形保留，不引入 `card` / `popover`；`secondary` 不设（用户定 2026-12-04：非主按钮走 outline 变体）。
5. 色板数值的唯一权威是文件头 YAML；下表数值来自本方案 `index.css` 的 `:root` / `.dark`，两处已对齐。渐变只由 `--fill-*` 附加通道提供，基础令牌保持纯色。

## Typography

1. 单一 sans 族（`typography.sans`），代码用 `typography.mono`。九档**阅读角色**加两档**展示角色**（`headline` / `kicker`，只单挂、不进长文作用域），不是尺寸；阶梯已在方案 `@theme` 命名（`--text-h1…h6`、`--text-headline`、`--text-kicker`、`--text-overline`、`--leading-head`、`--leading-headline`、`--leading-body`、`--tracking-headline`、`--tracking-overline`、`--text-table-code`），业务写档名（`text-h1 leading-head`），不写自造值。
2. 档位表：

   | 档            | 令牌（工具类）                     | 字号                        | 字重 | 用途                       |
   | ------------- | ---------------------------------- | --------------------------- | ---- | -------------------------- |
   | `headline`    | `typo-headline`                    | clamp 2.25rem → 3.75rem（随视口） | 700  | 仅首屏 / 展示时刻，每屏至多一个 |
   | `kicker`      | `typo-kicker`                      | 1.625rem，大写，最宽字距    | 500  | 首屏引导行（正文 × φ 黄金档） |
   | `h1`          | `text-h1`                          | 1.75rem                     | 600  | 页面标题                   |
   | `h2`          | `text-h2`                          | 1.375rem                    | 600  | 章节标题（自带底部分隔线） |
   | `h3`–`h6`     | `text-h3`…`text-h6`                | 1.25 → 1rem                 | 600  | 子章节；**严禁跳级**       |
   | `body`        | `text-base leading-body`           | 1rem / 1.75                 | 400  | 段落                       |
   | `description` | `text-base` → `sm:text-lg`         | 1rem → 1.125rem             | 400  | `foreground` 说明文字      |
   | `label`       | `text-xs font-semibold tracking-*` | 0.75rem，+0.025em 字距      | 600  | 字段标签、分组标题         |
   | `overline`    | `typo-overline`                    | 0.75rem，大写，最宽字距     | 500  | 章节眉标                   |
   | 行内 code     | `text-sm`（mono）                  | 0.875rem                    | 500  | 标题与正文里的行内代码     |

3. 标题行高统一 `leading-head`（1.35），正文行高统一 `leading-body`（1.75）；段间距 ≥ 1.5 倍行高；禁止两端对齐；可读行宽走 `max-w-[40em]` 居中正文列（默认案 1rem 字号下即 40rem，中文 40 字 / 拉丁 80 字符同时成立，随字号缩放），页面框 80rem；**小屏可聚焦输入字号不得低于 16px**（iOS Safari 聚焦低阈值输入会整页放大），这条下限由方案保证；错误与空状态文案写清「问题 + 下一步动作」。
4. 长文作用域（`typography` 类约定，无组件、无导出）：规则写在 `index.css` 的 `@layer base` 内的 `@scope (.typography) to (.not-typography)` 块里、选择器只写元素名——@scope 不加权，特异度仍只有元素自身，发射在 preflight 之后，变体、`className`、内联值都压得过它（层优先级高于特异度）。排版字符经 `@apply typo-*` 复用单挂家族（`typo-h1…h6` / `typo-body` / `typo-quote` / `typo-list` / `typo-table` / `typo-code` / `typo-link`，约定见 schemes/typography.md 蓝图），scope 只补节奏。节奏只住块间，容器不给首块加顶部外边距；非长文岛（demo 面板、代码块、自带节奏的组件）挂 `not-typography` 隔离（`to` 挖洞语义）；皮肤外观与作用域默认不同的复位由该皮肤自己声明；业务禁止在容器里重抄作用域已经给的东西。基线：Chrome 118+ / Safari 17.4+ / Firefox 128+。

## Layout

1. 留白一律走 Tailwind 数字乘道（`gap-3` / `p-6`），单基础值 `--spacing` 0.25rem（4px 栅格）、含 0.5 半步精修（2px），禁止手写固定 px 与更细刻度；语义档只作文档约定不进 CSS（`xs`≡1 / `sm`≡2 / `md`≡3 / `lg`≡4 / `xl`≡6 / `2xl`≡8），机制值（`px-control-x`、`py-snug` 这类反解档）另计；兄弟间隙基线 1rem（`gap-4`）。
2. 页面留白三角色，互不混用：内联留白（顶栏 / 侧栏 / `main`）`px-4` → `md:px-6` → `lg:px-8`；区块节奏 `py-12` → `md:py-16` → `lg:py-20`（同一组数值另有 `--pad-block` 3rem / 4rem / 5rem 供少数内联样式读取，必须同值）；盒内边距固定 `p-6`，卡片组件与裸元素同一个数。
3. `main` 是 container 不是 block；方案不给页面级裸元素挂全局样式，留白由 markup 自己写数字、按断点给档。
4. Layout 断点三档：40rem / 48rem / 64rem；长文栏自己的 80rem 分界线归 Toc，不占三档。容器查询断点按用途归族：紧凑布局族 28rem（Pagination）。新用途先归族，不发明新值。
5. 尺寸与布局：优先 max-width 自适应，内容列 `margin-inline: auto`（正文 `max-w-[40em]` 行宽车道、页面框 `max-w-320` 80rem）；宽度与高度走 `--spacing` 数字乘道、随案缩放，`--container-*` 只任 `@container` 断点不作宽度 utility，不设跨案恒定盒、不写 rem 定值（唯一 em 例外是正文行宽），同一元素只挂一枚宽度 utility；定档件取 16n 单位、浮层宽度对视口负责，六条车道与选道顺序见 delivery `references/skin-rules.md` 第 16 条；浮层自带默认尺寸且不随内容跳动；自由尺寸走内联覆盖。
6. 命中区：`--height-field`（输入类带框壳）与 `--height-control`（其余一切可交互盒）同值 2.75rem（44px），语义分开为的是两类密度能各自调整。三条车道（整盒 `min-height` 到 44 / 伪元素外扩 / 行内文字豁免）、外扩互压 12px 判据、连体组内层让位、输入壳热区细则见 ui-rules 技能 `operable.md` 8–12、23–25 条；禁止为组件开 `data-size` 尺寸阶梯。

## Elevation & Depth

1. 阴影严格分级，与圆角一一配对，语义四级住 `--elevation-*`：`faint`（sm，发丝元素、极小占位）/ `subtle`（sm，小标签、紧凑行内控件、轻悬浮）/ `base`（md，按钮、输入框、标准卡片静止态）/ `elevated`（xl，弹窗、抽屉、浮层、顶级面板）；第五枚 `--elevation-pressed` 按压内阴影只归组件层。出厂答引擎纯墨版（用户定 2026-12-11；单一权威律下本文件是出厂令牌唯一权威，引擎出厂快照由 scripts/sync-factory-snapshot.mjs 从本文件生成，派生律输出与静态 CSS 逐槽一致由 tests/factory-face-sync.test.ts 锁定）：色源唯一 `--shadow-ink`（日/夜同墨 slate-900 `oklch(20.8% 0.042 265.755)`），日档浓度 5/6/4、8/6、10/6、10%，夜档同形 ×5（钳 ≤75%）、影子恒墨色不反相（引擎 `INK_NIGHT_BOOST` 同律，柔和扩散、弥散不锐利，见蓝图 `ui/schemes.md`「逐案签名」第 5 条）；语义四级之外的自造档位与任意值阴影一律不出现。轻提示角色 `shadow-hint`（Tooltip / Toast 皮肤点名）答 `elevated` 同值，不另设第五档。选中/未选中环 `shadow-checked`（昼阅读 `primary` 强色档）与 `shadow-unchecked`（Radio / Checkbox / ColorSwatch）是 blur 0 双环不是阴影，几何四案同构、足迹同档，不占阴影档位。
2. 焦点（机制值，`index.css` 的 `--focus-*`）：1px outline 加 3px 50% 透明光晕，昼夜同读 `primary` 强色档（亮暗档画布可读）；invalid / destructive 在亮档转 `destructive-foreground`、暗档转 `destructive`，轮廓与光晕同形。零间隙网格控件（日历日期格）另有内画档 `focus-ring-inset`：outline 与光晕同形内画（offset 取 `--focus-offset` 负值、光晕读 `--focus-glow-inset`），聚焦足迹不超 44×44 控件盒。方案不设全局 `:focus-visible` 兜底——每个可聚焦件由皮肤显式挂 `focus-visible:focus-ring`（destructive 挂 `focus-ring-destructive`），内层件不挂即无环；环是方案层机制，皮肤只挂角色类、不自绘样式。常态或选中已外挂双环的控件（Checkbox / Radio / ColorSwatch / CardSelect 的 `shadow-unchecked` / `shadow-checked`，占 2px 画布间隙 + 2px 外环）挂 `focus-ring-halo`：只画 1px outline、offset 取 `--focus-offset` + 4px，让开状态环足迹再留 2px 空隙，静置环与焦点环两层共存（`focus-ring` 的 box-shadow 会顶掉状态环，见 `ui/schemes.md`「共享角色类」第 6 条）。
3. 边界系统（发丝是唯一宽度）：全局中性组件默认边框 = `var(--border)`；品牌交互组件统一走 Brand 色板。输入类规范形态「边框 + `base` 阴影」成套，边框不裸用；裸边框只给微小指示器（Checkbox / Radio / Steps marker）、虚线占位、分隔结构线、浮层内嵌面板。
4. 边框与阴影二选一：带边框的盒子再叠大阴影即 Ghost card，出现即改。
5. 控件边框与宿主互补：无边框宿主上的操作控件必须自带边框；已有边界线的宿主内行内控件只用文字 / 填充形态。
6. 容器自带边界，宿主负责复位：可独立承载内容的容器（列表视口、折叠根、卡片、浮层面板）边框写在方案里，消费方不补；嵌进别的组件时宿主复位（去边框 + 去圆角）。业务侧出口 `data-border="none | solid"`。
7. 滚动条：全方案统一 6px 常显经典滚动条——`::-webkit-scrollbar` 定宽、thumb 答 `var(--border)`、track 与 corner 透明、箭头按钮隐藏；Firefox 车道（`@-moz-document`）标准属性答 `thin` + `var(--border)`。标准属性不得出现在 Chromium——非初始值会丢弃 webkit 定档、退化为覆盖式滚动条自动隐藏；组件层一律不设 scrollbar 样式。
8. 两层底色：常驻底色只有 `muted`（基底与局部容器）与 `background`（阅读画布）；静态块一律不占 `accent`，`accent` / `accent-foreground` 只在 hover 态出现。`primary` 给选中态与主操作；轨道镂空靠 `border` 识别，不要求两层底色达 3:1。逐案实测数值见文件头 YAML 与 `ui/schemes/elevation.md`。

## Motion

1. 动效人格：安静。允许的动作只有淡入淡出、位移与压暗（`lift` / `crush`）和折叠展开；禁止弹跳、回弹、速度感应与戏剧化登场（格子波形、摇曳类不进本方案）。动画与过渡只做变换、透明度与颜色（`--transition-frame-properties` 清单），布局属性一律禁止——唯一豁免是折叠高度（`grid-template-rows` 技法，collapse / tree 专用，时长走档）。
2. 时长三档住 `--duration-*`（`sm` 150ms / `md` 300ms / `lg` 500ms），微交互默认档 `--transition-duration-frame` 150ms（`motion-frame` 束即读它）；缓动统一 `ease-frame`。禁止裸时长与裸缓动（`duration-150`、`ease-[ease]` 这类绕档写法不出现——它们同时绕过减动效契约）。
3. 按压唯一入口是 `crush` 工具类（translate 归零 + `brightness(0.95)`，内凹阴影经 `--press-inset-delay` 80ms 延迟跟进——先落回再内凹，释放走基础 `motion-frame` 立即回弹）；禁止手写 `translate-(--translate-crush)` 丢掉压暗。
4. 悬停阴影两车道：按钮类不升档（`shadow-frame-hover` 与静止同档，反馈靠 lift 纵向上移半步 / crush）；容器与交互卡升一档（`shadow-block-hover` 即 elevated）。滑块拇指、对话框关闭钮这类小控件按按钮类处理，禁止 hover 升 elevated。
5. 减动效契约：`prefers-reduced-motion: reduce` 或 `data-motion="reduce"` 时全部时长令牌清零、CSS 动画压到 1ms；JS 侧动效读 `useMotionPreference`。任何绕过令牌的时长都等于绕过契约。
6. 透明度豁免清单（全方案仅此五条，其余弱化态不在其中）：`border` 令牌自身的 50% 洗边、悬停显现过渡的 0↔100（tooltip、toast 关闭钮、字段提示）、遮罩渐隐（scroll-shadow 的画布色渐变）、图表数据编码的透明度（`fill-opacity` 与 donut / radar 的降权 dim——图表以透明度叠色为媒介）、日历外月日期文字的 50% 透明（`text-foreground/50` 文字色 alpha 而非元素 opacity，对画布实测约 3.7:1，用户接受取舍 2026-11-20）。其余弱化态按背景配对选择 `foreground` / `muted-foreground`，或用图形差异（划线、换色）表达，不用 opacity。

## Shapes

1. 圆角四档加胶囊，永远与阴影档一致：`sm` 8px 行内标签 / `md` 12px 输入与字段族触发件 / `lg` 16px 独立区块卡 / `xl` 24px 大卡与浮层外壳 / `full` 装饰圆（时间线节点、徽标圆点）/ `pill` 胶囊（进度条、开关轨道、单选框——形状语义车道；用户定 2026-12-10：按钮族回归圆角阶梯不成圆，紧凑档较宽松同族降一档，形状语义控件跟随方案圆角不解耦，直角方案下圆形车道答 0）。
2. 本方案重映射为柔和阶梯（`xs`/`sm`/`md`/`lg`/`xl` = 4/8/12/16/24px，出厂 base 12px；编辑器四档 0/6/12/18 只写 `--radius-md`，出厂落「中」12px，其余档由派生律得出；单一权威律下 `@theme` 的圆角令牌是唯一权威，编辑器出厂快照经 sync 脚本读它，用户定 2026-12-11；`@theme` 显式声明，不再依赖核心默认刻度）；只用这几档，`2xl` / `3xl` / `4xl` 属别的风格语言，本方案不出现。静态的 `rounded-full` 谁也答不成 0，所以胶囊写 `rounded-pill`，由各方案回答。
3. 连体控制组（拼接输入 + 按钮）内角压平为 0，只保留首尾端帽。
4. 轨道族（滑块 / 进度条 / 开关轨）：半径一律胶囊 `pill`、无额外描边、纯色块，未填充底挂 `bg-border` 对比线（读 `--color-border`，用户定 2026-11-26，见 Elevation 第 8 条）、填充 `primary`；轨道一律连续条，格子形态不进本方案——输入滑块的反馈靠值气泡与按压，不靠格子与速度波。

## Components

1. 组件不拥有颜色与尺寸，只挑档位：颜色取 `colors` 语义名，圆角按 Shapes 四档，间距取五档数字尺度，命中区按 44。数值唯一权威是文件头 YAML；逐属性 API 与变体归组件文档。已迁移组件（Button / Avatar / Banner）的角色与槽位见 `.agents/blueprints/ui/skins/<name>.md`，此处不再重述。
2. Avatar 圆角走主题圆角阶梯（`rounded-md`，本方案答 12px）。SwipeActions 行体为方角轨道面（同 Banner），不用圆角。
3. 未迁移组件档位短条（随各组件重构迁入其皮肤蓝图）：

   1. Input / Select 触发器 / 字段壳：`background` 背景色 + `foreground` 前景色，`md` 圆角 + `base` 阴影，`--height-field` 下限。
   2. Card：`background` 背景色 + `foreground` 前景色，`lg` 圆角，盒内 `p-4`（固定档，体量差异由圆角档承担），流体尺寸。
   3. 浮层（Dialog / Drawer / Menu / Popover / Tooltip / 命令面板）：浮层背景 `popover`（shadcn 别名槽，与画布同值，靠描边与阴影分离）+ `foreground` 文字色，`xl` 圆角 + `border-frame` 描边 + `elevated` 阴影——浮层一律带框，无框派不出现。
   4. bar 形态容器（顶栏 / 侧栏 / 底栏 / hero）：`muted` 背景色 + `muted-foreground` 前景色，靠边界线分区，不叠阴影。
   5. 状态块与状态标签：静态背景取 `<status>` 静置背景色，文字取对应 `<status>-fg`；状态色只用于状态，不作装饰、不当大面积背景色。
   6. Toc：长文栏 80rem 分界线归它自己，不占 Layout 三档断点。
4. 组容器凹陷（recess）：凹陷不设独立色档——井档随两层底色撤销（用户定 2026-11-25）。字段族自 2026-11-28 整面统一：壳整面挂background `bg-background` 配 `text-foreground`，输入元素、值区、多行域透明融入壳面、继承壳的文字档（占位符挂 `placeholder:text-inherit`），不再挂 `bg-background` muted与同心内圆角；`--radius-field-inner` 只留 NumberStepper 步进钮端帽。字段壳不挂框距（旧 `--padding-well` 随井档删除，四案同答 0，删后无位移）。

## Do / Don't（方案语言边界）

1. 品牌色稀缺：一屏一个主操作，`primary` 禁止大面积铺面；状态色只用于状态，不当装饰、不当层级。
2. 阴影档与圆角档成对出现；边框与阴影二选一——「边框 + 大阴影」叠用即 Ghost card，出现即改；静态 Card 加 hover 动效同禁。
3. 焦点环原样保留——它是无障碍的下限。
4. 亮 / 暗两档镜像同一套语义，暗档靠提亮浮层表面与白亮环表达深度；禁止白色模糊外发光。
5. 层级禁止表达成透明度调深浅 / 灰字弱化；非当前态的弱化（图例隐藏、降权图标）按背景配对选择 `foreground` / `muted-foreground`，或用图形差异表达，不用 opacity——透明度只出现在 Motion §6 的豁免清单里（日历外月见其第六条）。
6. 禁止手写焦点 / 禁用 / hover / 按压样式：交互态归方案层。
7. 通用外观禁令见 delivery 技能，无障碍下限见 ui-rules 技能，此处不重述。
8. 交付自检：替换示例内容后页面仍一眼识别为极简——**灰阶 + 一处品牌色 + 发丝边界 + 扩散柔影 + 大圆角**；没有任一元素跳出五档间距或四级阴影；亮 / 暗两档来回切无破相。克制不等于空：密度靠排版与留白建立，不靠把元素调淡——宁可少一种颜色，不可少一个状态。
