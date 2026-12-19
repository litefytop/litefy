# 方案令牌（app/ui/schemes/<slug>/index.css）

> 正本即本文件；词表与运行期模型对齐 shadcn v4、唯 `secondary` 退场（用户定 2026-12-04：库内非主按钮一律走 outline 变体、可自行上色，shadcn 迁移消费方需要次按钮面时用 `muted` 或 outline 自答）。交互态与底档分派的判据正本在 `.agents/docs/blueprints/app/ui/schemes/elevation.md`，排版在 `.agents/docs/blueprints/app/ui/schemes/typography.md`，键帽在 `.agents/docs/blueprints/app/ui/schemes/kbd.md`，标签在 `.agents/docs/blueprints/app/ui/schemes/chip.md`，卡面在 `.agents/docs/blueprints/app/ui/schemes/card.md`，纸张在 `ui/schemes/paper.md`，胶囊在 `.agents/docs/blueprints/app/ui/schemes/capsules.md`，纹理在 `ui/schemes/texture.md`，共享基底职责在 `.agents/docs/blueprints/app/ui/schemes/base.md`。

## 词表（shadcn v4 对齐 + 兼容扩展）

1. 核心色板（每案 `:root` / `.dark` 各一套，逐枚字面定色，禁衍生——不写 `color-mix()`、不带 alpha 斜杠、不指向另一枚色板令牌；语义四族 `.dark` 的背景与 `-hover` 档例外，见第 4 条）：`background` / `foreground`、`card` / `card-fg`、`popover` / `popover-fg`、`primary` / `primary-fg`、`muted` / `muted-fg`、`accent` / `accent-fg`、`destructive` / `destructive-fg`、`border`、`input`、`ring`、`radius` 族。色板与别名槽之外不设颜色槽位（已删槽 `panel` / `quiet` / `paper` / `primary-light` 等缺省不设，确有必要先修订本节纳回，未恢复前存量消费随重构清除）；字面值禁纯黑纯白（`#000000` / `#ffffff` / `oklch(0% …)` / `oklch(100% …)`，用户定 2026-12-04）——墨色答 neutral-950 `#0a0a0a`、纸白答 `#fafafa` 一类近档，阴影机制值的带 alpha 黑白例外（投影只做透明度层，不作为表面色）。
2. shadcn 对齐别名槽（不受禁衍生约束，答 var() 引用）：`card` / `card-fg` → `background` / `foreground`；`popover` / `popover-fg` → `background` / `foreground`；`input` → `border`；`ring` → 各案焦点色（minimal 为 primary 50% 透明混合，neo 为 `foreground`，flat 为 `primary`，neon 随画布分档）。只声明在 `:root`，暗档经宿主令牌自动跟随。
3. 模型外扩展 token（shadcn 兼容扩展，成套律同核）：`disabled` / `disabled-fg`、语义四族 `destructive` / `info` / `success` / `warning` 各五件（静置背景、`-foreground` 块上文字、`-hover` 悬停背景档、`-border` 边框档、`-fill` 图形填充档）、`primary-hover`（primary 的同源深化档）、独立状态文字机制别名 `--text-<status>-independent`（映射进 `@theme` 为 `--color-<status>-independent`）。轨道色是跨案共享机制值（用户定 2026-12-10 方案 B），按形态双生：面状凹槽 `--track`、线状台阶线 `--track-line`（2026-12-12 增，日暗夜亮），外加轨道内阴影 `--track-inset`；三枚都定义在 `base.css` 一处、映射进 `@theme` 为 `--color-track` / `--color-track-line` 使 `bg-track` / `stroke-track` / `border-track` 与 `bg-track-line` / `stroke-track-line` / `border-track-line` 可用；由相对色或 `color-mix` 从 `--background` 派生，不逐案字面定色、不进 design.md 的 YAML 逐案表、不进快照与编辑器，随画布与日/夜档自动跟随（见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」与 `.agents/docs/blueprints/app/ui/schemes/base.md`）。骨架色 `--skeleton` 同属跨案共享机制值（2026-12-19 增）：定义在 `base.css` 一处，`color-mix(in oklab, var(--muted-fg) 10%, var(--muted))`，映射进 `@theme` 为 `--color-skeleton` 使 `bg-skeleton` 可用；从 `muted` 向其配对墨色走固定 10% 步，不逐案字面定色、不进 design.md 的 YAML 逐案表、不进快照与编辑器，随 `--muted` / `--muted-fg` 与日 / 夜档自动跟随（见 `elevation.md`「骨架令牌」与 `skeleton.md`）。
4. 语义四族在四案共用同一套软色块色板（用户定 2026-12-19，参考 Tailwind callout 口径；色系 destructive 红 / info 蓝 / success 绿 / warning 琥珀，四案同值）：日档 `:root` 背景 50、`-fg` 800、`-border` 200、`-fill` 400、`-hover` 100；夜档 `.dark` 背景 600 档 20% alpha 字面（`oklch(… / 20%)`，宿主画布自动透出）、`-fg` 300、`-border` 900、`-fill` 500、`-hover` 600 档 30% alpha 字面。`-fg` 只压在本族 `bg-<status>` / `bg-<status>-hover` 上且日夜均过 AA；`-border` 走 `border-<status>-border`，供状态块描边与立条使用；`-fill` 为不透明图形填充档（用户定 2026-12-19，日 400 / 夜 500），供计量器 / 进度条填充、涨跌面积与柱、状态圆点等数据图形使用（`bg-<status>-fill` / `fill-<status>-fill`），不走软背景 50 档。独立状态文字 `--text-<status>-independent` 与同档 `-fg` 同值（日 800 / 夜 300），由各案在 `:root` / `.dark` 直接给字面值，对各自画布 AA。
5. 后缀约定：背景色不带后缀，前景 `-foreground`，悬停背景档 `-hover`，边框档 `-border`；不采用 shadcn 的 `/90` 透明度悬停写法（自定义 `bg-*` utility 不支持修饰符，仅语义族 `.dark` 字面值带 alpha）。
6. 语义分派：`muted` 基底 / 局部容器，`background` 阅读画布，`card` 卡面，`popover` 浮层面板，`accent` 交互态（hover + 弱强调面），`primary` 强色变体（选中标记 / 主按钮 / CTA / 品牌文字 / marker，solid 方案背景即它；阅读面激活 toc / tree / listbox 是品牌文字 + marker、不铺包裹底），`border` 边框，`input` 输入描边，`ring` 焦点环，`track` 轨道凹槽（从画布派生的暗端，不跟随 `muted`），`skeleton` 骨架屏底色（从 `muted` 向其配对墨色派生的固定步，不跟随 `muted` 对画布的明度差）。两层底色法则、根容器 / main 分派与轨道分派见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`。
7. 图表锚定色 `--chart`（用户定 2026-12-12）：每案 `:root` 一枚、**必须彩色**（chroma ≥ 0.02，品牌可以无彩、图表系列不能落成灰），只服务图表系列（`.agents/docs/blueprints/app/ui/utils/use-chart-palette.md` 的 `anchored` 首档），不随品牌换色、不进色梯块（运行期梯已删，见「运行期换色」第 2 条）；自定义车道可经编辑器「图表色」槽按档覆盖（快照 `chart` 槽，色墙只给彩色家族）；不设 `-foreground`、不当文字底，故不入成对 / AA 核。取值（一律落在 Tailwind 固定色码上，见 `.agents/docs/blueprints/app/ui/utils/use-chart-palette.md`）：新粗野答酸性绿 lime-500 `oklch(76.8% 0.233 130.85)`（用户定 2026-12-12：图表色与品牌玫瑰解耦）；霓虹答青蓝 400 `#22d3ee`（品牌渐变自带的青）；扁平极简日 `oklch(39.1% 0.09 240.876)` / 夜重述 `oklch(68.5% 0.169 237.323)`（sky-900 / sky-700）；minimal 品牌本身无彩，故答蓝 600 `oklch(54.6% 0.245 262.881)`（用户定 2026-12-12：默认风格的图表锚固定蓝 600，日夜同值）。`scripts/check-color-pairs.mjs` 规则 5 核每档彩度与 `:root` 存在性——无彩或缺失直接红。

## 圆角

1. 圆角族 `--radius-xs` / `sm` / `md` / `lg` / `xl`（flat / neo / neon 另有 `2xl` / `3xl` / `4xl`）逐案字面定值，全部圆角消费读这些令牌，禁止组件写字面量圆角（行内代码 `typo-code` 读 `--radius-xs`，浮层内边距补偿读 `--radius-md` 取半）。四案 `@theme` 皆先 `--radius-*: initial` 再答各自阶梯；minimal 不设 `2xl`–`4xl`，该车道 class 在 minimal 不生成。
2. 形态常量：`--radius-pill` 是形状档（minimal / neon 9999px，flat / neo 0），不参与圆角档语义。
3. 圆角是方案签名、运行期不可调（用户定 2026-12-04 回归「签名圆角锁死」）：不设 `data-radius` 切换入口，无对应运行期存储键；圆角只在各案 `@theme` 阶梯里定值。
4. `--radius-field-inner` 各案答 `max(0px, calc(var(--radius-md) - var(--border-width-frame)))`，随方案圆角自动归零。
5. `--radius-check` 各案答 `min(var(--radius-xs), var(--spacing))`（上限 4px）：16px 方框类小控件（Checkbox 指示器）读它——运行期放大圆角时 `--radius-xs` 会顶到半高，方框被画成圆形、与 Radio 混读（用户定 2026-12-10）；圆形车道只归 `--radius-pill`。
6. 控件族禁胶囊（用户定 2026-12-10；默认档桌面 36px、触控 44px，紧凑走 `.density-compact` 容器作用域 32px、标准档复位走 `.density-regular` 容器作用域 36px，无逐组件档位）：控件族（按钮、分页、分段簇、chips）圆角读圆角阶梯、不固定胶囊——胶囊答满 9999px 时 sm / md / lg 各档控件全成胶囊、阶梯失去区分度。按钮 `rounded-md`，文字钮族（Toggle 按下钮、pagination 页码钮）`rounded-sm`，容器壳随成员档（ToggleGroup capsule 条、capsules 胶囊簇壳 `rounded-md`），小尺寸 chips `rounded-sm`。`rounded-pill` 只归形状语义车道（radio、switch 轨道与拇指、进度 / 滑块轨道、装饰圆点）；形状语义控件跟随方案圆角、不参考 shadcn 的字面量解耦——radio / checkbox 在直角方案下直角，辨识靠选中态与形态语义（用户定 2026-12-10）。

## 皮肤行为契约

1. 禁用观感（全部皮肤遵循）：皮肤为正常态与禁用态分别定义类串，已知禁用状态时以禁用类串替换正常颜色、状态与 hover / active 类，保留原有圆角、边框、阴影与布局结构，并显式挂 `cursor-not-allowed`；逐选项组件按每一项的禁用状态分别选类。单容器禁用不使用 `pointer-events: none`；双容器禁用在外层挂禁用背景色、文字色与 `cursor-not-allowed`，内层原生交互件保留原生 `disabled` 并挂 `pointer-events-none`。两类禁用都不额外渲染包裹层或副本，不用 `inert` / `dim` 代替禁用样式，也不使用 `hover:not-disabled:` 等排除式门控。原生控件使用原生 `disabled`；自定义交互控件的 `aria-disabled` / `data-disabled` 必须配合 JavaScript 阻断点击、键盘和导航动作。两类示范：

   ```tsx
   {/* 单容器：整串替换 + 原生 disabled */}
   <button disabled={disabled} className={disabled ? disabledClasses : normalClasses}>{children}</button>

   {/* 双容器：外层壳换禁用串，内层原生件保 disabled + pointer-events-none */}
   <div className={disabled ? shellDisabledClasses : shellClasses}>
     <input disabled={disabled} className="pointer-events-none" />
   </div>
   ```
2. 态色（`aria-selected` / `aria-[checked=true]` / `data-[range=…]` 等）与单纯 hover 同特异性 (0,1,0)，靠源序（态选择器居后）压过 hover，无需反制门控；需压过态色的复合 hover（如 checked-hover）挂 `hover:aria-[checked=true]:` 这类 (0,2,0) 复合变体。
3. 按压反馈不设全局 `button:active`：按压由各皮肤显式挂 `active:` utilities（`crush` / `shadow-frame-active` / `press-frame`），未挂即无按压。

## 共享角色类

1. 共享皮肤点名的角色每套方案都必须有值，禁止 `@utility` 读未声明变量：`--shadow-hint`（Tooltip / Toast 轻提示层）minimal 答 `--elevation-elevated` 同值、neo 答 `none`、flat 与 neon 逐案答值见 design.md；`--shadow-checked`（选中双层环：画布色间隙 + 环色外环；运行期换环色经元素级内联覆盖该令牌注入，如 ColorSwatch 的同色环）四案同答；`--stroke-cap` / `--stroke-join` minimal 答 `round`、neo 与 flat 答 `butt` / `miter`（neon 随案答值见 design.md）；`--shadow-faint` / `--shadow-subtle` / `--shadow-elevated` 逐案答值见 design.md。
2. 标签声与控件文字档四案同构零新令牌：`control-label`（字族 + 字重 + 字距 + 大小写四轴捆绑）承全量标签声；`control-text`（字号 + 行高 + `control-label` 整档）承整档三件套；字号自答或单轴组合（`font-label` / `tracking-label`）保留单轴自答。
3. 错误面捆绑 `field-invalid`：`[data-invalid="true"]` / `[aria-invalid="true"]` 双 hook 边转 `--color-destructive-independent`，focus-within 叠危险环——直读 `--focus-outline-destructive` / `--focus-offset` / `--shadow-frame-focus-destructive`，与 `focus-ring-destructive` 同配方；文字转红是单轴差异由各件自挂。危险焦点环的两枚机制别名在 `:root` / `.dark` 各答一次（minimal / flat-minimal / neon-gradient 读 `--text-destructive-independent`，neo-brutalist 保留 `foreground` 描边签名），`.dark` 不重发语义四族。
4. 纯图标方盒 `pure-icon`：`&[data-pure-icon="true"]` 答 `aspect-ratio: 1 / 1` + `padding: 0`，属性由骨架钩子发射、utility 只作答。
5. 焦点环内画档 `focus-ring-inset`：outline 读 `--focus-outline`、offset 取 `--focus-offset` 负值、光晕读 `--focus-glow-inset`；日历零间隙网格等控件盒内聚焦取用。
6. 状态环让位档 `focus-ring-halo`：给常态或选中已外挂双环的控件（`shadow-unchecked` / `shadow-checked` 占 0–4px 足迹：2px 画布间隙 + 2px 外环，几何四案同构）——outline 读 `--focus-outline`、offset 取 `calc(var(--focus-offset) + 4px)`（让开状态环足迹，再留 2px 空隙），**不写 box-shadow**。两层因此共存：状态环留在原位、焦点环落在 6px 起的带。反例是常态档 `focus-ring`——它的 `box-shadow` 与 `shadow-unchecked` / `shadow-checked` 同属性，`has:` 变体 (0,3,0) 恒压过 `shadow-*` (0,1,0) 与 `data-selected:shadow-checked` (0,2,0)，聚焦时深环被换成更细更浅的 outline 加光晕，聚焦反比静置弱（用户定 2026-12-11）。代价：这几件聚焦时不抬升 `--shadow-frame-focus`，焦点只读 outline 单层；六档几何（`--focus-offset` 2px + 状态环 4px）四案同构，故不新增令牌、不进 design.md 的 YAML 逐案表与快照。Checkbox / Radio / ColorSwatch / CardSelect 四件取此档，其余可聚焦件仍挂 `focus-ring`。
7. 胶囊壳 `capsules`：相连子件接缝三律（中间件四角归零、首件 end 侧两角归零、末件 start 侧两角归零），`:not(:first-child)` / `:not(:last-child)` 双守卫独子不削角；正本 `.agents/docs/blueprints/app/ui/schemes/capsules.md`（用户定 2026-12-11：Group 皮肤组件去组件化，接缝三律并入簇壳共享类）。
8. 禁用档取值、轨道车道与 LineChart 画布正本在 `.agents/docs/blueprints/app/ui/schemes/elevation.md`；单组件角色（`tree-item` / `field-label-float` / `drawer-static-motion`）已回写各自皮肤，`card-plain` 的退底机制现居 `card-button`（见 `.agents/docs/blueprints/app/ui/schemes/card.md`）。

## 浮层与面板

1. 浮层面板是小卡片档：圆角取 `rounded-md`，内边距自带圆角补偿 `p-[calc(var(--radius-md)/2)]`（补偿取圆角档一半，角弧整体收进内边距内；无圆角方案自然归零、行贴边）。补偿值不设跨文件共享变量，各组件面板串内联自带——每个组件的面板只并一个变量，禁两变量合并；Popover 容器本体维持零内边距契约（外壳不取），command 面板是对话框卡、保留 Dialog 原生 `rounded-lg` 与 `p-4`，日历 `p-3` 自有律不变。
2. 浮层内嵌列表律：圆角只归浮层面板，内嵌列表视口不设自身圆角、不继承面板圆角、不带背景色（透明融进面板），行 hover 由面板内边距兜住不被角部裁剪。
3. 浮层宽度车道（下拉两车道 / Dialog 28rem / Drawer 24rem / 上限 `min(20rem, calc(100vw_-_1rem))`）正本在 deliver `references/skin-rules.md` 第 16 条。

## 内边距补偿

1. 控件横向内边距含圆角补偿（光学修正）：`px = max(基础档, min(本形态圆角令牌, var(--height-control)/2))`。零圆角方案取回基础档，基础档与角弧清空取 `max()` 保证内容不被角弧裁剪；机制令牌 `--padding-control-x` 各案 `@theme` 答式（minimal 算式、其余逐案定值），`rounded-md` 控件族（字段触发件、按钮）与 `px-control-x` 成对取；segment 条目圆角是 `rounded-sm` 但同挂 `px-control-x`（补偿档取半径更大的令牌只会更保守，`max()` 兜底不裁角，用户定 2026-12-10：segment 保持一定的 px，不另设 rounded-sm 档令牌）。胶囊内距补偿已随按钮族回归阶梯退役（`--padding-pill-x` 删除，用户定 2026-12-10）——形状语义车道（radio / 开关轨 / 轨道族）无内容盒，不需横向补偿。

## 运行期换色（快照派生，档位属性停用）

1. 风格包编译期按路由加载一份入口 CSS，不做运行时切风格（用户定 2026-12-04 维持）。
2. 站点不再按档切色板：运行期色梯已全部删除——`data-brand`（2026-12-14 删）、`data-muted` / `data-background`（同日删，四案共约 1300 行），品牌与背景一律由 `:root` / `.dark` 作答；要别的色板就整包换风格或用快照派生，不再保留运行期档位通道。
3. 运行期换色的全部能力 = 自定义槽的快照派生：编辑器改基色四组（品牌 / 次要背景 / 强调 / 画布）、图表锚（`chart` 槽，按档）、基准圆角（整数档预设）、阴影系列（柔和 / 光晕 / 辉光 / 内阴影 / 分层 / 层级）、字体两栈；`layerCss(snapshot)` 产出 `:root` + `.dark` 两段，由 `apply(snapshot)` 挂成 `<head>` 里唯一一枚 `<style id="custom-style-layer">`，进入预设车道时移除整枚元素。派生律、快照形状与首屏防闪见 `.agents/docs/blueprints/.agents/docs/blueprints/app/lib/style-derive.md`；面板与编辑器分工见 `.agents/docs/blueprints/app/components/appearance-panel.md` 与 `.agents/docs/blueprints/app/routes/appearance-view.md`。
4. 预设不可运行时改色：要别的面孔就整包换风格。预设这一组会随版本继续增加与升级（当前 neo / neon / flat 三案），新预设按同一 `StyleTemplate` 接入即可，不加运行期口子。两组色梯块只为兼容既有消费方而保留，新方案不再新增梯队；品牌档不设运行期梯。
5. 开发者自定义：CSS 变量可在任意作用域覆盖任一令牌；覆盖后仍须满足成对律。

## 风格包形态

1. 共享样式基底 `app/ui/schemes/base.css` 一份：`@custom-variant` 全家、`@theme` 色彩映射骨架（`--color-*: initial` 后一一映射核心色板 + 别名槽 + 扩展族）、`@theme inline` 动画档、`@utility` 角色类全家、`@layer base` 通用契约、共享 keyframes 与 `@property`。
2. 每案 `app/ui/schemes/<slug>/index.css` 只保留：① `:root` / `.dark` 令牌值、机制值与别名槽（含 `--litefy-scheme`）；② 方案专属补丁——`@theme` 个案重答（排版 / 字重 / 圆角 / 阴影 / 动效档）、`::selection`、reduced-motion 零化、个案 keyframes。四案不得复制基底的 `@custom-variant`、`@utility` 或 `@theme inline`。
3. 入口接线：7 条样式入口（`app/global.css` 与 6 个 route CSS）先 `@import` 基底，再 `@import` 对应方案 `index.css`。分发（registry / CLI）里方案项含共享基底文件。
4. `bg-*` 家族本体固定两行：`background-color: var(--color-<角色>)` + `background-image: var(--fill-<角色>, none)`；`bg-disabled` 的 image 通道固定 `none`；`bg-primary` / `bg-primary-hover` 额外读 `--bg-primary-*` 位移档。primary 三令牌的方案分工（用户定 2026-12-05）：`--primary` 强色变体走 solid 方案（控件激活面 + 品牌文字 / marker / 描边；阅读面激活 toc / tree / listbox 是品牌文字 + marker、不铺包裹底），`--primary-fg` 为强色块配对前景；分工细则见 `.agents/docs/blueprints/app/ui/schemes/base.md` 职责 4。四案各答 primary 三件 + `--fill-*`，不重写本体。渐变方向随形态定、不随方案定（用户定 2026-12-12）：落在面积上的填充走对角——`--fill-primary` 30deg 三段对称（青→粉→青，循环不跳档），其余族 135deg 向右下；落在细长条上的填充走长轴，并收敛成一枚专属槽 `--fill-column` / `--fill-column-hover`（竖向 180deg，滚动条拇指、TOC 当前节 thumb、Tree 激活 marker 三处共读，停靠点与品牌渐变同源、三点对称使 16px 短件与整条长件读出同一条流动）。`bg-column` 本体两行同族：`background-color: var(--color-column)`（= `--primary`）+ `background-image: var(--fill-column, none)`；未答该槽的方案自动退回实色 primary，滚动条回退链 `--fill-column → --border`。横向件留在 `--fill-primary`（30deg 沿横轴，FloatingToc 激活条即此）。方向是值里的一个角度、不占令牌槽，因此「统一成一个角度」既省不下令牌，也会破坏上述两处几何；要统一的是这条规则，不是那个数字。
5. `@utility` 只声明结构、几何、动效与机制值，不写 `background-color` / `color` 配色；配色一律由皮肤 class 串显式给出（机制值例外：`--paper-surface` / `--paper-ink` 属物理常量非色板槽，随 `paper` 系入本类，见 `ui/schemes/paper.md`）。单组件角色不占全局 utility（`tree-item` / `field-label-float` / `drawer-static-motion` 已回写各自皮肤）；跨组件角色（`kbd` / `chip` / `card` / `card-button` / `capsules` / `texture-dots` / `texture-grid` / `paper-*` / `pure-icon` / `field-invalid` / `focus-ring` / `focus-ring-halo` / `motion-frame` / `typo-*` / `bg-*` / `shadow-*` 系 / `control-label` / `control-text` / `case-label` / `font-label` / `lift` / `crush` / `press-frame` / `thumb-hit` / `line-cap` / `line-join`）保留，`chip` 正本见 `.agents/docs/blueprints/app/ui/schemes/chip.md`、`card` / `card-button` 正本见 `.agents/docs/blueprints/app/ui/schemes/card.md`、`texture-*` 正本见 `ui/schemes/texture.md`、`paper` 系正本见 `ui/schemes/paper.md`、`capsules` 正本见 `.agents/docs/blueprints/app/ui/schemes/capsules.md`（用户定 2026-12-11：card、Group 皮肤组件与 Paper 三件去组件化，卡框 / 可点态 / 胶囊壳 / 纸型档位升为共享类，配色仍由消费方组合；用户定 2026-12-12：chip 随 chip-group 皮肤去常量导出，升为共享类）。
6. `index.css` 六块定序：① `:root` / `.dark` 令牌与机制值；② 色梯块（历史兼容）；③ `@custom-variant`（各案随基底共享，仅补丁差异时重答）；④ `@theme` 个案重答；⑤ 方案专属 `@utility` 覆盖（neo 硬阴影、neon 滚动条渐变等）；⑥ `@layer base` 补丁。几何令牌只有一档触控 ramp：`--height-control` / `--height-field` 桌面 2.25rem（36px），`@media (pointer: coarse)` 升 2.75rem（44px，AAA），无 `--height-compact` 令牌、无逐组件档位（面板内组件读同一令牌，不写死像素）；局部更紧走 `.density-compact` / `[data-density="compact"]` 作用域——`@media (pointer: fine)` 下把控件与派生内距压到 2rem（32px），触控下自动失效仍 44px，分页条、浮层面板、表格工具区已自带，需要时挂在容器上；紧凑容器内要嵌一块标准控件时用 `.density-regular` / `[data-density="regular"]` 复位回 2.25rem（36px），同样只在 `pointer: fine` 下生效；作用域靠 CSS 变量继承、最近祖先生效，不穿 portal。间距走 `--spacing` 数字乘道，不自造命名刻度。每案 `:root` 必须在令牌末尾闭合，`.dark` 与色梯块均为顶层选择器——否则浏览器把它们当根块后代，`<html class="dark">` 匹配不到（2026-12-06 修复 neon 的此结构缺陷）。

## 逐案签名

1. neo-brutalist：硬偏移纯色阴影（静置 4px / hover 6px 档）、2px 实线边框、零圆角签名、双色 hover 车道（日亮黄 yellow-300 / 夜酸绿 lime-400）、夜间画布反转（画布 stone-900 暖近黑 ≈ `#1a1815`、描边随反转）；身份色逐档字面、不做夜间对调，且**大面积面夜间保持深色**（用户定 2026-12-07，夜间参考 neobrutalism.com 主题 rCmm：日 muted lime-300 ≈ `#ccff00`、primary rose-500 ≈ `#ff006e`；夜 muted stone-800 深暖面配纸白字、primary red-500 ≈ `#ff4c34`；强色块前景一律墨字，`primary-hover` 同族亮一档保墨字过 AA）。`--stroke` 2px 恒定、`--shadow-brutal-*` 不设翻倍档；夜档硬阴影墨色钉死 `#0a0a0a`（`--shadow-color` 夜档不再随 foreground 翻白，用户定 2026-12-10 方案 2：影子恒墨色靠明度差显影，分界由翻白的纸白 border 承担）。方格底纹机制已整体撤销（同日用户定：纹理与承重面交叠观感碎），见 neo design.md 第 6 条。
2. minimal：圆角阶梯（xs/sm/md/lg/xl = 4/8/12/16/24，出厂 base 12px 与编辑器出厂快照同源同值，用户定 2026-12-11；编辑器四档 0/6/12/18 写 `--radius-md`，出厂落「中」，用户定 2026-12-13）、按钮族默认 pill、四级扩散柔影（soft 纯墨，色源 --shadow-ink 日/夜同墨 slate-900，夜档浓度 ×5 钳 ≤75% 加深，用户定 2026-12-11，染色柔光与暗档内高光签名已随出厂脸对齐快照派生而退场）；四槽日/夜同族 slate（日档画布 50 / 次要背景 100 / 强调 300 / 品牌 900，夜档画布 700 / 次要背景 600 / 强调 200 / 品牌 200，用户定 2026-12-12：日档随夜档换族，冷调承担侧栏与画布的族差，明度步不另加深）；`lift` 半步纵向位移、`crush` 先落回再内凹（`--press-inset-delay` 80ms）。
3. flat-minimal：发丝边 + 零阴影 + 全直角签名，静态三档必须两两可辨（sky 家族同名阶）；品牌块自答 `--accent` 随色相派生，该签名不随 muted / background 梯变。日档 `muted` 提亮到 sky-50 `oklch(97.7% 0.013 236.62)`、`accent` 收敛为低彩度深一档 `oklch(89% 0.035 236)`（用户定 2026-12-17：医院场景保留蓝色，次要背景提亮到近白、悬停降亮不刺眼）。
4. neon-gradient：背景三档随站内日 / 夜分档（浅紫 ↔ 深蓝），品牌 / 交互色单档霓虹值，语义四族取四案共享的软色块色板（日 50/800/200、夜 600/20 · 300 · 900，不启用语义族渐变）；**夜间画布抬到 L32%（`oklch(32% 0.06 262)`）**——夜间整体偏黑、浮层与画布分不开（用户定 2026-12-12）；轨道可读性改由 base 契约的固定台阶保证（见 `.agents/docs/blueprints/app/ui/schemes/elevation.md` 轨道车道），不再靠抬画布兜底。**品牌取品牌渐变自带的青蓝、与次要背景的紫不同色系**（同一裁定）——`--primary` 青蓝 400 `#22d3ee`、`--primary-hover` 粉 500 `#ec4899`（渐变另一停），`muted` **保持原答紫（日 200 / 夜 500 + 深墨 `#0f0a1e`）不动**：紫品牌在日 muted 只 1.94:1、在亮紫 500 夜间面上只 1.50:1，本就要靠 `primary` 换青蓝绕开，不是改 muted 的理由。夜间读不清的真因在用法不在色板——`muted-fg` 答的是「亮紫面上的深墨」，被拿去当画布上的次级灰字落到深蓝画布上，自然看不见；整改是把这些违规用法改回 `foreground`（见 `.agents/docs/blueprints/app/ui/schemes/elevation.md` 选色与配对律第 8 条），色板与 `--fill-muted`（日浅紫 → 粉 200 → 玫 200、夜紫 500 → 粉 500 → 玫 500）全部保持原配方。（2026-12-12 一度把夜间 muted 改紫 950 + 紫 200 前景，被用户裁定撤回。）渐变只走 `--fill-*` 填充车道（`--fill-primary` 青→粉→青循环流动、`--fill-accent`、`--fill-muted` 随画布分档；语义族 `--fill-destructive/-success/-warning/-info` 及其 `-hover` 全部答 `none`，状态块只铺共享实色），文字 / 边框 / 焦点环 / 阴影一律实心；日柔影、夜光晕，足迹 ≤24px；对比 border 日 amber-700、夜 yellow-400。品牌与 muted 梯切换时实心令牌与对应 `--fill-*` 同步重指向，默认档保留青→粉撞色签名；`accent` 渐变不随梯变（用户定 2026-12-06：只换纯色部分对应的渐变，避免另设令牌通道）。
5. 所有方案：滚动条由方案全局层统一定义、组件层禁止设置 scrollbar 样式（Chromium / Safari 走 webkit 定档、Firefox 车道内才允许标准属性）；拇指填充单一来源 `--fill-column`（见第 4 条），未答该槽的方案回退 `--border`（悬停回退 `--muted-fg`）；拇指描边环只在日档承担对比线（浅画布上 `--border` 很文静），夜档环改随画布——深底上对比线色的 1px 环会盖过画布派生的轨道线、让滚动条读成第二套体系（neon 已按此改，用户定 2026-12-12）；焦点环机制值 `--focus-*` 全局唯一；print 车道恒白底黑字；阴影可见足迹上限 24px；`--paper-surface` / `--paper-ink` 纸白墨黑恒亮机制值。

## 门禁与验收

1. `scripts/check-color-pairs.mjs`（入 `types:check`）：核四案 `:root` / `.dark` 色板字面性（别名槽豁免，暗档语义族背景 / 悬停档允许 alpha 字面）与纯黑白字面禁令、配对完整性（每枚背景档必须有 `-foreground`）、成套 AA 4.5:1（暗档 alpha 先对画布合成再测）、交互车道可辨（`accent` 对 `background` / `muted`）、同族深化 ≥0.06（语义四族浅底 50→100 软悬停按 EXEMPT 登记）、彩色案彩度 / 中性案明度步、禁用档中性、图表锚定色彩色（规则 5：每档 `--chart` 彩度 ≥0.02，`:root` 缺令牌即报错）；未过项登记 EXEMPT 带原因。
2. `scripts/check-color-pairing.mjs`：核皮肤 class 串同状态无撞色、背景与文字成套（PARTNER 映射与本文件同源）、`@utility` 不藏配色。
3. `scripts/check-muted-ink.mjs`：核 `app/` 内 `text-` / `fill-` / `stroke-muted-fg` 只出现在 `bg-muted` 面上（同串或近处表面容器），画布次级文字必须走 `typo-secondary`（`.agents/docs/blueprints/app/ui/schemes/elevation.md` 选色与配对律第 8 条、`.agents/docs/blueprints/app/ui/schemes/typography.md` 第 16 条）。
4. 验收路径：`tsc --noEmit` + 门禁全绿；dev 冒烟四车道主题编辑器 200；外观面板四套风格切换后令牌保持、进出预设车道时覆盖层正确加减；自定义快照首屏不闪。
5. 施工完成后按源码现状整文件重写本蓝图与 `.agents/docs/blueprints/app/ui/schemes/elevation.md`、`.agents/skills/write-site-shell/references/contrast.md`，只写当前态不写历史；删除机制时全局搜索旧名确认蓝图与文档无残留。
