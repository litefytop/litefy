# 方案令牌（app/ui/schemes/<slug>/index.css）

> 正本即本文件；词表与运行期模型对齐 shadcn v4、唯 `secondary` 退场（用户定 2026-12-04：库内非主按钮一律走 outline 变体、可自行上色，shadcn 迁移消费方需要次按钮面时用 `muted` 或 outline 自答）。交互态与底档分派的判据正本在 `ui/schemes/elevation.md`，排版在 `ui/schemes/typography.md`，键帽在 `ui/schemes/kbd.md`，共享基底职责在 `ui/schemes/base.md`。

## 词表（shadcn v4 对齐 + 兼容扩展）

1. 核心色板（每案 `:root` / `.dark` 各一套，逐枚字面定色，禁衍生——不写 `color-mix()`、不带 alpha 斜杠、不指向另一枚色板令牌）：`background` / `foreground`、`card` / `card-foreground`、`popover` / `popover-foreground`、`primary` / `primary-foreground`、`muted` / `muted-foreground`、`accent` / `accent-foreground`、`destructive` / `destructive-foreground`、`border`、`input`、`ring`、`radius` 族。色板与别名槽之外不设颜色槽位（已删槽 `panel` / `quiet` / `paper` / `primary-light` 等缺省不设，确有必要先修订本节纳回，未恢复前存量消费随重构清除）；字面值禁纯黑纯白（`#000000` / `#ffffff` / `oklch(0% …)` / `oklch(100% …)`，用户定 2026-12-04）——墨色答 neutral-950 `#0a0a0a`、纸白答 `#fafafa` 一类近档，阴影机制值的带 alpha 黑白例外（投影只做透明度层，不作为表面色）。
2. shadcn 对齐别名槽（不受禁衍生约束，答 var() 引用）：`card` / `card-foreground` → `background` / `foreground`；`popover` / `popover-foreground` → `background` / `foreground`；`input` → `border`；`ring` → 各案焦点色（minimal 为 primary 50% 透明混合，neo 为 `foreground`，flat 为 `primary`，neon 随画布分档）。只声明在 `:root`，暗档经宿主令牌自动跟随。
3. 模型外扩展 token（shadcn 兼容扩展，成套律同核）：`disabled` / `disabled-foreground`、语义四族 `destructive` / `info` / `success` / `warning` 各三件（静置背景、`-foreground` 块上文字、`-hover` 悬停背景档）、`primary-hover`（primary 的同源深化档）、独立状态文字机制别名 `--text-<status>-independent`（映射进 `@theme` 为 `--color-<status>-independent`）。
4. 语义四族 `.dark` 不声明、`:root` 单源作答（日夜同值）；`<status>` 300 档做静置、`-hover` 200 档、`-foreground` 900 档深字（neon 为霓虹值）。独立状态文字不落在语义块上时挂 `text-<status>-independent`，由各方案按实际背景映射。
5. 后缀约定：背景色不带后缀，前景 `-foreground`，悬停背景档 `-hover`；不采用 shadcn 的 `/90` 透明度悬停写法（自定义 `bg-*` utility 不支持修饰符）。
6. 语义分派：`muted` 基底 / 局部容器，`background` 阅读画布，`card` 卡面，`popover` 浮层面板，`accent` 交互态（hover + 弱强调面），`primary` 强色变体（选中标记 / 主按钮 / CTA / 品牌文字 / marker，solid 方案背景即它；阅读面激活 toc / tree / listbox 是品牌文字 + marker、不铺包裹底），`border` 边框，`input` 输入描边，`ring` 焦点环。两层底色法则、根容器 / main 分派与轨道镂空见 `ui/schemes/elevation.md`。

## 圆角

1. 圆角族 `--radius-xs` / `sm` / `md` / `lg` / `xl`（flat / neo / neon 另有 `2xl` / `3xl` / `4xl`）逐案字面定值，全部圆角消费读这些令牌，禁止组件写字面量圆角（行内代码 `typo-code` 读 `--radius-xs`，浮层内边距补偿读 `--radius-md`）。四案 `@theme` 皆先 `--radius-*: initial` 再答各自阶梯；minimal 不设 `2xl`–`4xl`，该车道 class 在 minimal 不生成。
2. 形态常量：`--radius-pill` 与 `--radius-disc` 是形状档（minimal / neon 9999px，flat / neo 0），不参与圆角档语义。
3. 圆角是方案签名、运行期不可调（用户定 2026-12-04 回归「签名圆角锁死」）：不设 `data-radius` 切换入口，无对应运行期存储键；圆角只在各案 `@theme` 阶梯里定值。
4. `--radius-field-inner` 各案答 `max(0px, calc(var(--radius-md) - var(--border-width-frame)))`，随方案圆角自动归零。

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
3. 错误面捆绑 `field-invalid`：`[data-invalid="true"]` / `[aria-invalid="true"]` 双 hook 边转 `--color-destructive-foreground`，focus-within 叠危险环——直读 `--focus-outline-destructive` / `--focus-offset` / `--shadow-frame-focus-destructive`，与 `focus-ring-destructive` 同配方；文字转红是单轴差异由各件自挂。危险焦点环的两枚机制别名随语义档冻结，`.dark` 只重映射别名、不重发语义四族。
4. 纯图标方盒 `pure-icon`：`&[data-pure-icon="true"]` 答 `aspect-ratio: 1 / 1` + `padding: 0`，属性由骨架钩子发射、utility 只作答。
5. 焦点环内画档 `focus-ring-inset`：outline 读 `--focus-outline`、offset 取 `--focus-offset` 负值、光晕读 `--focus-glow-inset`；日历零间隙网格等 44 盒内聚焦取用。
6. 接缝捆绑 `group-seam`：相连组子件接缝三律（中间件四角归零、首件 end 侧两角归零、末件 start 侧两角归零），`:not(:first-child)` / `:not(:last-child)` 双守卫独子不削角。
7. 禁用档取值、轨道车道与 Chart 画布正本在 `ui/schemes/elevation.md`；单组件角色（`tree-item` / `field-label-float` / `card-plain` / `drawer-static-motion`）已回写各自皮肤。

## 浮层与面板

1. 浮层面板是小卡片档：圆角取 `rounded-md`，内边距自带圆角补偿 `p-[var(--radius-md)]`（面板圆角档，角弧整体收进内边距内；无圆角方案自然归零、行贴边）。补偿值不设跨文件共享变量，各组件面板串内联自带——每个组件的面板只并一个变量，禁两变量合并；Popover 容器本体维持零内边距契约（外壳不取），command 面板是对话框卡、保留 Dialog 原生 `rounded-xl` 与 `p-4`，日历 `p-3` 自有律不变。
2. 浮层内嵌列表律：圆角只归浮层面板，内嵌列表视口不设自身圆角、不继承面板圆角、不带背景色（透明融进面板），行 hover 由面板内边距兜住不被角部裁剪。
3. 浮层宽度车道（下拉两车道 / Dialog 28rem / Drawer 24rem / 上限 `min(20rem, calc(100vw_-_1rem))`）正本在 delivery `references/skin-rules.md` 第 16 条。

## 内边距补偿

1. 控件横向内边距含圆角补偿（光学修正）：`px = max(基础档, min(本形态圆角令牌, var(--height-control)/2))`。pill 9999px 钳到半高、零圆角方案取回基础档，基础档与角弧清空取 `max()` 保证内容不被角弧裁剪；机制令牌 `--padding-control-x` / `--padding-pill-x` 各案 `@theme` 答式（minimal 算式、其余逐案定值），`rounded-pill` 与 `px-pill-x` 成对取。

## 运行期梯与 RampSync

1. 运行期可切的是方案内令牌档，不是风格包：风格包编译期按路由加载一份入口 CSS，不做运行时切风格（用户定 2026-12-04 维持）。
2. 颜色梯（用户定 2026-12-06 四案统一；选项集划分同日修订）：三梯选项集——品牌 14（13 命名档 + default）、次要背景 23（default + 8 近中性族 + 13 品牌命名档，即品牌 ∪ 背景选项集，muted 无限制）、背景 9（8 近中性族 + default，即原次要背景选项集）；四案全开，只有 default 值按方案身份不同。`[data-brand]` 重指向 `--primary` / `--primary-hover`，`--primary-foreground` 由 `:root` / `.dark` 单源作答（flat 的品牌块另答 `--accent` 同色相派生，保留其悬停签名）。`[data-muted]` 只重指向 `--muted` / `--muted-foreground`，不再带 `--background`（背景族已由 `data-background` 独立承担）：中性族块 `muted` 答族 Tailwind 200 档（暗 900 档）、`muted-foreground` 答族 800 档（暗 200 档）；彩色命名档同构取值（亮 200 / 800、暗 900 / 200），muted 由此可中性可彩色、不受限；minimal 各 muted 块另答该族 `--accent`（其交互签名），neon-gradient 的 muted 块同时重指向 `--fill-muted`（`linear-gradient(135deg, var(--muted), var(--background))`）。`[data-background]` 是近中性族梯（用户定 2026-12-06 从明度档改为色板）：8 族 + default，亮档 `background` 答所选族 Tailwind 100 档、暗档答 800 档，块序排在 `[data-muted]` 之后，`card` / `popover` 别名槽自动跟随，`muted` / `accent` 不动。背景中性律：`background` 选项集只含近中性表面族（OKLCH 彩度 C ≤0.05），不承担身份色；`brand` 可彩色或近黑白特例，纯黑白字面禁令仍生效。default 档并入各案 `:root` / `.dark` 基答、不单独出块：minimal 中性表面、neo 白画布 + 酸绿 muted、flat 冷白 + 天蓝 muted、neon 淡紫 / 深蓝画布 + 紫粉渐变。neon-gradient 的品牌与 muted 梯除实心令牌外同时重指向对应 `--fill-*`：品牌 `linear-gradient(30deg, var(--primary-hover), var(--primary), var(--primary-hover))`，muted `linear-gradient(135deg, var(--muted), var(--background))`；默认档保留青→粉撞色签名与紫粉 muted 渐变，语义四族与 `accent` 渐变不随梯变，不新增令牌通道。
3. `RampSync`（`app/root.tsx`）：导航时先写当前车道全部颜色梯，清空只针对其它车道独占的 attr；四案共用全部三梯（`data-brand` / `data-muted` / `data-background`）时不清——否则循环内后到的车道会抹掉先写入的档位（历史事故：任何导航后主题色丢失）。
4. 外观面板（`app/components/appearance-panel.tsx`）只留主题（跟随系统 / 浅色模式 / 深色模式）与动效（跟随系统 / 开启 / 关闭）两组分段控件、不承载色板不滚动，底部一行「主题编辑器」文字链是唯一配色入口；颜色梯只在主题编辑器页（`app/routes/appearance-view.tsx`）经 `PaletteSection` 呈现；写入 localStorage（`brand-storage` / `muted-storage` / `background-storage`）并即时 `applyAttr`；编辑器另产出 `litefy-preset:v1` 预设码。
5. 开发者自定义：CSS 变量可在任意作用域覆盖任一令牌；覆盖后仍须满足成对律。

## 风格包形态

1. 共享样式基底 `app/ui/schemes/base.css` 一份：`@custom-variant` 全家、`@theme` 色彩映射骨架（`--color-*: initial` 后一一映射核心色板 + 别名槽 + 扩展族）、`@theme inline` 动画档、`@utility` 角色类全家、`@layer base` 通用契约、共享 keyframes 与 `@property`。
2. 每案 `app/ui/schemes/<slug>/index.css` 只保留：① `:root` / `.dark` 令牌值、机制值与别名槽（含 `--litefy-scheme`）；② `[data-brand]` / `[data-muted]` / `[data-background]` 三梯运行期块（四案全开，选项集合同套、取值按方案身份）；③ 方案专属补丁——`@theme` 个案重答（排版 / 字重 / 圆角 / 阴影 / 动效档）、`::selection`、reduced-motion 零化、个案 keyframes。四案不得复制基底的 `@custom-variant`、`@utility` 或 `@theme inline`。
3. 入口接线：7 条样式入口（`app/global.css` 与 6 个 route CSS）先 `@import` 基底，再 `@import` 对应方案 `index.css`。分发（registry / CLI）里方案项含共享基底文件。
4. `bg-*` 家族本体固定两行：`background-color: var(--color-<角色>)` + `background-image: var(--fill-<角色>, none)`；`bg-disabled` 的 image 通道固定 `none`；`bg-primary` / `bg-primary-hover` 额外读 `--bg-primary-*` 位移档。primary 三令牌的方案分工（用户定 2026-12-05）：`--primary` 强色变体走 solid 方案（控件激活面 + 品牌文字 / marker / 描边；阅读面激活 toc / tree / listbox 是品牌文字 + marker、不铺包裹底），`--primary-foreground` 为强色块配对前景；分工细则见 `ui/schemes/base.md` 职责 4。四案各答 primary 三件 + `--fill-*`，不重写本体。
5. `@utility` 只声明结构、几何、动效与机制值，不写 `background-color` / `color` 配色；配色一律由皮肤 class 串显式给出。单组件角色不占全局 utility（`tree-item` / `field-label-float` / `card-plain` / `drawer-static-motion` / `group-seam` 已回写各自皮肤）；跨组件角色（`kbd` / `pure-icon` / `field-invalid` / `focus-ring` / `motion-frame` / `typo-*` / `bg-*` / `shadow-*` 系 / `control-label` / `control-text` / `case-label` / `font-label` / `lift` / `crush` / `press-frame` / `thumb-hit` / `line-cap` / `line-join`）保留。
6. `index.css` 六块定序：① `:root` / `.dark` 令牌与机制值；② 运行期 ramp；③ `@custom-variant`（各案随基底共享，仅补丁差异时重答）；④ `@theme` 个案重答；⑤ 方案专属 `@utility` 覆盖（neo 硬阴影、neon 滚动条渐变等）；⑥ `@layer base` 补丁。几何令牌全端恒定，无媒体 ramp，`--height-control` / `--height-field` 2.75rem（44×44，AAA）；间距走 `--spacing` 数字乘道，不自造命名刻度。每案 `:root` 必须在令牌末尾闭合，`.dark` 与运行期梯均为顶层选择器——否则浏览器把它们当根块后代，`<html class="dark">` / `<html data-brand>` 匹配不到（2026-12-06 修复 neon 的此结构缺陷）。

## 逐案签名

1. neo-brutalist：硬偏移纯色阴影（静置 4px / hover 6px 档）、2px 实线边框、零圆角签名、yellow-300 交互档（日夜同值）、夜间画布反转（画布近黑 neutral-950、描边随反转；`primary` 粉 / `muted` 酸橙绿身份维持，不夜间对调）。`--stroke` 2px 恒定、`--shadow-brutal-*` 不设翻倍档。
2. minimal：大圆角阶梯（sm 8 / md 12 / lg 16 / xl 24）、按钮族默认 pill、四级扩散柔影 + 品牌染色层（足迹 ≤24px）、暗档投影同形加倍律；`lift` 半步纵向位移、`crush` 先落回再内凹（`--press-inset-delay` 80ms）。
3. flat-minimal：发丝边 + 零阴影 + 全直角签名，静态三档必须两两可辨（sky 家族同名阶）；品牌块自答 `--accent` 随色相派生，该签名不随 muted / background 梯变。
4. neon-gradient：背景三档随站内日 / 夜分档（浅紫 ↔ 深蓝），品牌 / 语义 / 交互色单档霓虹值；渐变只走 `--fill-*` 填充车道（`--fill-primary` 循环流动、`--fill-accent`、语义族、`--fill-muted` 随画布分档），文字 / 边框 / 焦点环 / 阴影一律实心；日柔影、夜光晕，足迹 ≤24px；对比 border 日 amber-700、夜 yellow-400。品牌与 muted 梯切换时实心令牌与对应 `--fill-*` 同步重指向，默认档保留青→粉撞色签名；语义四族与 `accent` 渐变不随梯变（用户定 2026-12-06：只换纯色部分对应的渐变，避免另设令牌通道）。
5. 所有方案：滚动条由方案全局层统一定义、组件层禁止设置 scrollbar 样式（Chromium / Safari 走 webkit 定档、Firefox 车道内才允许标准属性）；焦点环机制值 `--focus-*` 全局唯一；print 车道恒白底黑字；阴影可见足迹上限 24px；`--paper-surface` / `--paper-ink` 纸白墨黑恒亮机制值。

## 门禁与验收

1. `scripts/check-color-pairs.mjs`（入 `types:check`）：核四案 `:root` / `.dark` 色板字面性（别名槽豁免）与纯黑白字面禁令、配对完整性（每枚背景档必须有 `-foreground`）、成套 AA 4.5:1、交互车道可辨（`accent` 对 `background` / `muted`）、同族深化 ≥0.06、彩色案彩度 / 中性案明度步、禁用档中性；未过项登记 EXEMPT 带原因。
2. `scripts/check-color-pairing.mjs`：核皮肤 class 串同状态无撞色、背景与文字成套（PARTNER 映射与本文件同源）、`@utility` 不藏配色。
3. 验收路径：`tsc --noEmit` + 8 项门禁 + oxlint 全绿；dev 冒烟四车道主题编辑器 200；CDP 实测四案三梯（含 neon 的 fill 同步与根块顶层选择器）导航后保持、别名槽取值正确。
4. 施工完成后按源码现状整文件重写本蓝图与 `ui/schemes/elevation.md`、`site/shell/contrast.md`，只写当前态不写历史；删除机制时全局搜索旧名确认蓝图与文档无残留。
