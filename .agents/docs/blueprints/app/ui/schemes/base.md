# 共享样式基底（app/ui/schemes/base.css）

做什么：共享样式基底——`base.css` 一份，承载四案同构、只随令牌值变化的部分。

## 步骤

约束正本：`base.css` 与四份 `app/ui/schemes/<slug>/index.css` 的分工；方案令牌数值以各案 design.md YAML 为唯一权威。跨案机制值（`--track` / `--track-inset`）由本文件定义，不进各案 YAML。

1. **`base.css` 职责**：`@custom-variant` 全家、`@theme` 色彩命名空间重置与一一映射（含 `--color-track: var(--track)`）、`@theme inline` 动画档、全部 `@utility` 角色类（含 `shadow-track`）、`@layer base` 通用契约与跨案机制值（`--track` / `--track-inset` 按 `:root` / `.dark` 各答一条）、边框默认色、字体、滚动条骨架、长文作用域、原生密码显隐按钮抑制、共享 `swipe-hint-nudge` keyframes、`@property` 注册与 print 接管。
2. **内部答值槽**：视觉有差异的 utility 不复制本体，在 `base.css` 留槽，四案在 `:root` 答值：`--typo-*` 排版配方、`--translate-lift-x` / `--crush-transition-delay` / `--motion-frame-duration` 动效配方、`--scrollbar-*` 滚动条配方、`--bg-primary-*` 渐变位移配方；选中用 `primary`、悬停才用 `accent`。`--track` 反向：跨案机制值、四案同公式，只在 `base.css` 定义。
3. **utility 不藏配色**：只声明结构、几何、动效与机制值，不写 `background-color` / `color`；配色由组件皮肤 class 串显式给出，读类名即见配对。`kbd` 只留形体，`bg-muted text-muted-fg` 静置单档归各消费槽位（kbd 纯静态禁 hover）；`chip`、`card` 同律（见 `chip.md`、`card.md`）。`bg-*` / `text-*` 家族本身是配色工具类，不禁用。
4. **`bg-*` 家族本体固定两行**：`background-color: var(--color-<角色>)` + `background-image: var(--fill-<角色>, none)`；`bg-disabled` image 固定 `none`；`bg-primary` / `bg-primary-hover` 额外读 `--bg-primary-*` 位移档。`bg-track` 随 `--color-track` 自动生成，两行、`--fill-track` 未定义即 `none`。primary 三令牌分工：`--primary` 强色变体（solid 面 `bg-primary` + `text-primary-fg`：button primary / segment / toggle / tabs primary / chart 按住 / chip primary / badge 计数 / calendar 选中日 / filter 计数 / swipe-actions 主操作 / checkbox / radio / timeline / steps / progress / switch / slider 填充与拇指 / floating-toc 滑标），兼品牌文字（toc / tree / listbox 激活行、tabs line 变体 `text-primary-independent`）、行首 marker 与焦点描边；`--primary-fg` 强色块配对前景。文字级品牌指示（pagination 当前页 / chat 动作激活 / multi-select 勾 / 文档内链）读 `text-primary-independent`；阅读面激活是 marker + `text-primary-independent`、不铺包裹底。四案各答 primary 四件 + `--fill-*`，品牌梯每档答 `--primary` / `--primary-hover`，不重写本体。
5. **各案 `index.css` 只保留**：① `:root` / `.dark` 令牌值、机制值与内部答值槽（含 `--litefy-scheme`）；② 方案专属补丁——`@theme` 个案重答（字号 / 字重 / 圆角 / 阴影 / 动效档）、`::selection`、reduced-motion 零化、各案 `lattice-wave` keyframes。四案不得复制 `base.css` 的 `@custom-variant` / `@utility` / `@theme inline`，不得重答 `--track` / `--track-inset`。
6. **配色门禁** `scripts/check-color-pairing.mjs`（入 `types:check`）核四律：同状态撞色、背景与文字成套、状态背景补齐配对前景、utility 不藏配色。状态补齐律：交互状态（hover / focus / data-* / aria-* / group-*）铺了 `bg-<角色>` 时，该 class 串文字色必须与之一套（状态背景只在状态生效，基态 `text-foreground` 不会跟换）；`-hover` 与本体共用同族 `-fg`，基态同族前景也成套；整串不含文字色的纯填充件（进度条、轨道、栅格块）豁免；`+` 续写按一段核；`text-<status>-independent` 是机制别名，按实际背景映射过 AA。`card` / `popover` 四案都答 `var(--foreground)`。色板成对门禁 `scripts/check-color-pairs.mjs` 同入，核字面性、成套补全与车道可辨；`--track` 是 `color-mix` 派生机制值、`bg-track` 不承载文字，两门禁不纳入 `track`。
7. **utility 去组件化**：判据是「是否跨组件复用」——只服务单一组件的角色回写该组件皮肤 class 串；跨组件复用的语义 / 机制角色才留 utility。归属：`tree-item` → `app/ui/skins/tree.tsx`（`ps-(--litefy-indent)` + `depthEval`、`::before` 色块几何）；`field-label-float` → `app/ui/skins/form.tsx` 的 `fieldFloatingLabelClasses`；`card-plain` → `@utility card-button`（`data-[variant=text]` 退底退边退阴影）；`drawer-static-motion` → `app/ui/skins/drawer.tsx` 的 `wrapper`（`data-[static]` + `group-data-[duration=*]/drawer`）；`group-seam` → `@utility capsules`；`chip` → `@utility chip`。`kbd`、`card`、`card-button`、`capsules`、`chip`、`pure-icon`、`skeleton`、`field-invalid`、`motion-frame`、`shadow-track` 等跨消费点角色保留。
8. **原生密码显隐按钮抑制**：`@layer base` 统一 `input[type="password"]::-ms-reveal { display: none }`——Password 自带眼睛开关、InputOtp `mask` 槽是单字符方盒，浏览器按钮既挤占空间又与自有开关重复；规则只此一份，四案与消费方不复刻。

### 轨道机制值

1. `--track`：跨案共享轨道凹槽底色，`base.css` 的 `@layer base` 定义，`:root` / `.dark` 同答 `oklch(from var(--background) calc(l - 0.09) c h)`，兜底 `color-mix(in oklab, var(--background) 88%, oklch(14.5% 0 none))`；从画布派生，不读 `muted`，随 `--background` / `.dark` 自动跟随。
2. `--track-line`：线状轨道台阶线，日 `calc(l - 0.16)`、夜 `calc(l + 0.18)`，兜底日 `80% + 深墨` / 夜 `76% + 纸白`；`@supports` 块内 `.dark` 排在兜底之后。
3. `--track-inset`：面状轨道上缘内阴影整串 `inset 0 1px 2px 0 color-mix(in oklab, var(--shadow-ink, oklch(14.5% 0 none)) 30%, transparent)`，随阴影色槽走，`base.css` 一处定义。
4. `@utility shadow-track { box-shadow: var(--track-inset); }` 只服务面状轨道凹槽（Progress / Meter / MeterGroup / Slider default 细轨）；`bg-track` / `stroke-track` / `border-track` 由 `@theme --color-track` 自动生成，`bg-track-line` / `stroke-track-line` / `border-track-line` 同理由 `--color-track-line` 生成。
5. 竖向线柱填充槽 `--fill-column` / `--fill-column-hover` 与 `@utility bg-column`（`background-color: var(--color-column)` + `background-image: var(--fill-column, none)`，`--color-column: var(--primary)`）：同时服务滚动条拇指、TOC 滑标、Tree 激活 marker，方向恒 180deg；未答该槽回落实色 primary，滚动条回退链 `--fill-column → --border`（悬停 `--fill-column-hover → --muted-fg`）。
6. 轨道族皮肤落法、线状 / 面状分野与禁用态见 `elevation.md`「轨道车道」。