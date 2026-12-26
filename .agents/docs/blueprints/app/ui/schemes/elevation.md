# 两层底色与交互态

约束正本：`app/ui/schemes/*/index.css` 的中性档、`app/ui/skins/*.tsx` 的颜色角色、`write-site-shell/references/contrast.md` 的底档分派；词表与运行期换色正本在 `.agents/docs/schemes.md`「词表」与「运行期换色（快照派生，档位属性停用）」。

## 方向律

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布；层次靠「基底沉、画布浮」，不靠第三枚底色。
2. 页面最外层根容器固定 `muted`；`topbar` / `sidebar` / `footer` 不声明背景色，继承父容器 `muted`；`main` / `hero` 显式 `background`。
3. 局部容器（代码块、demo 预览井）按需 `muted`；主内容、卡片、控件静置面 `background`，浮层面板 `popover`（四案默认与 `background` 同值）。
4. 控件静置面与画布同色时靠 `border` 与 focus ring 分离，不加额外底色档。
5. 明度方向：亮 / 暗两档同向，`muted` 比 `background` 沉一阶；夜间不反相，浮层靠遮罩与阴影退后。
6. `muted` 是次要背景色。运行期色梯已删（无 `data-brand` / `data-muted` / `data-background` 块；改色只走快照派生，见 `.agents/docs/schemes.md`「运行期换色」）；身份由 `:root` / `.dark` 的画布、品牌色与形态承担，`background` 恒为近中性表面族（C ≤ 0.05），`brand` 可彩色或近黑白特例。

## 两层底色

1. `muted` — 基底：根容器、壳层 bar（顶栏 / 侧栏 / 底栏）、rail、表头、斑马纹行、代码块、demo 预览井、轻量分区带；文字 `muted-fg`。
2. `background` — 阅读画布：`main` / `hero`、正文列、控件静置面、字段壳与内层输入 / 值区 / 多行域、Chip；文字 `foreground`。
3. `card` / `popover` — shadcn 别名槽，四案默认与 `background` / `foreground` 同值：`Card` / List 卡面读 `card`；Dialog / Drawer / Popover / Menu / Tooltip / Toast / 命令面板 / 下拉列表及内默认组件读 `popover`；文字 `card-fg` / `popover-fg`。
4. 轨道族不读 `muted`，读 `--track`（见「轨道车道」）——轨道是凿开的凹槽，不是基底露出。骨架屏同读共享派生令牌 `--skeleton`（见「骨架令牌」），不读 `muted`——`muted` 对 `background` 的明度步太浅，撑不起加载占位。`muted` 仍管壳层 / 表头 / 斑马纹 / 预览井 / avatar / badge / 键盘帽等次要面。
5. `disabled` 不入两层，固定中性灰，按各案禁用档取值并配 `disabled-fg`。

## 交互态

1. `accent` / `accent-fg` 是交互态色（shadcn 双角色）：hover 态 + 弱强调面（ghost 按钮、菜单键盘高亮行）；不做大面积常驻区块背景。
2. `primary` / `primary-fg` / `primary-hover` / `primary-independent` 是品牌四件：`primary` 强色变体（solid：控件激活面 `bg-primary` + `text-primary-fg`；品牌 marker / 描边同读）、`primary-fg` 配对前景、`primary-hover` 同源深化档、`primary-independent` 独立文字档（昼夜重取，四案对画布 AA，语义四族之外唯一品牌文字色）。阅读面激活（toc / tree / listbox）用 marker + `text-primary-independent`，不铺包裹底；笔画角色（ring / focus outline / shadow-checked）读 `primary`；`primary` 稀缺使用，不做大面积常驻背景。
3. 语义四族（destructive / info / success / warning）保持静置 / 悬停 / 块上文字 / 边框 / 图形填充五件成套，只用于状态；四案共用同一套软色块色板（日 / 夜分档、色系同值）：日档背景 50、`-fg` 800、`-border` 200、`-fill` 400、`-hover` 100；夜档背景为 600 档 20% alpha 字面、`-fg` 300、`-border` 900、`-fill` 500、`-hover` 为 600 档 30% alpha 字面；`-fg` 在本族 50 浅底（夜 600/20 底）上过 AA。`-fill` 是不透明图形填充档（日 400 / 夜 500，纯色字面），专供计量条 / 进度条填充、涨跌面积与柱、状态圆点等数据图形，禁止再用 50 背景档当填充（太淡）。独立状态文字 `-independent` 与同档 `-fg` 同值，在 `:root` / `.dark` 直接给字面值（四案同值，不再从 `<status>-fg` / `-hover` 派生）。
4. 悬停换底同步换文字：`hover:bg-accent hover:text-accent-fg`；`primary` 悬停换 `primary-hover` 而非 `accent`。
5. 交互车道可辨：`accent` 对 `background` / `muted` 满足各案可辨判据（中性案 ≥ 5 个 L 点；彩色案 OKLab 距离 ≥ 0.08 且彩度 ≥ 0.08），`check-color-pairs` 门禁核验（项目自定替代判据，与 WCAG 1.4.11 的 3:1 不同源）。
6. `selection` / `focus` 见 `base.md` 与 `.agents/docs/schemes.md`。

## 选色与配对律

1. 四案独立选色，不从一个基色派生其他令牌（派生会抹掉签名视觉）；用户可覆盖任一令牌，覆盖后仍须满足本节配对律。
2. 背景与文字强制成套：静置 `background→foreground`、`card→card-fg`、`popover→popover-fg`、`muted→muted-fg`、`accent→accent-fg`、`primary→primary-fg`、`disabled→disabled-fg`；语义四族 → 对应 `-fg`；`-hover` 背景档共用本族 `-fg`。
3. 同一状态上背景与文字不得同角色：`bg-primary` 不可配 `text-primary-independent`。
4. 选色自由限于 `primary` / `muted` / `accent` / `background` 四角色（别名槽随宿主）：可独立取值，但不能取语义四族的值。
5. `primary-hover` 是 `primary` 同源深化档配 `primary-fg`；语义 `-hover` 同理。
6. 状态语义：悬浮 `accent`，激活 / 选中 `primary`，禁用 `disabled`，状态提示语义四族。底层画布 `muted`，承载阅读的容器 `background`，轨道读 `--track`，骨架屏读 `--skeleton`。Tree / TOC / ListBox 激活行用 `text-primary-independent`、不铺包裹底，指示交给 marker（Tree `::before` 竖条、TOC 左缘滑标骑轨）；Tree 激活行 marker 点亮品牌竖条并骑在分枝容器的子树轨道线上——轨道只画在分枝容器、顶层无枝线，色读 `--track-line`。
7. 配色写在组件皮肤与业务层 class 串，不藏进 `@utility`；utility 只负责结构、几何、动效与机制值。
8. **配对前景跟随配对背景，role 色不裸当文字**：每个 role 分三档——`<角色>` 背景档（语义四族为 50 日底 / 600/20 夜底，只作状态块 / 标签面）、`<角色>-fg` 配对前景（只准压在实际铺 `bg-<角色>` 的面上，`-hover` 共用本族 `-fg`）、`<角色>-independent` 独立前景（只有前景用法，无「独立背景」；语义四族的日 / 夜两套字面值与同档 `-fg` 同值，均在 `:root` / `.dark` 直接作答，对画布 AA；危险焦点环同读它）；语义四族另有 `<角色>-border` 边框档（日 200 / 夜 900）专供状态块描边与立条，`<角色>-fill` 图形填充档（日 400 / 夜 500）专供计量条 / 进度条填充、涨跌面积与柱、状态圆点等数据图形（`bg-<角色>-fill` / `fill-<角色>-fill`，实色不走 `--fill-*` 渐变），不得用 `<角色>` 软背景档充当图形填充。无背景处：画布文字 `foreground`；画布次级文字跟随父容器（`typography.md` 第 16 条，容器答 `text-foreground`）；独立文字色 `<role>-independent`（语义四族与 `primary`）；弱化文字 `disabled-fg` 可单独压任何面；裸输入占位符 `placeholder:text-inherit`。`muted-fg` 不是通用次级灰字。门禁 `scripts/check-text-background.mjs`：`app/` 内 `text-<角色>-fg` 同串与近处表面容器无 `bg-<角色>` 即报错；裸 `text-<role>`（不带 `-fg` / `-independent`）同样报错；`fill-` / `stroke-` 属图形填充，不在门禁范围。

## 轨道车道

轨道族不跟随 `muted`，读共享派生令牌，按形态分两路：**面状轨道是凹槽（`--track`，比画布暗 + inset），线状轨道是台阶线（`--track-line`，日档暗线、夜档亮线）**。

1. 色源两枚，定义在 `app/ui/schemes/base.css`：`--track` 日 / 夜同答 `oklch(from var(--background) calc(l - 0.09) c h)`，兜底 `color-mix(in oklab, var(--background) 88%, oklch(14.5% 0 none))`；`--track-line` 日 `calc(l - 0.16)`、夜 `calc(l + 0.18)`，兜底日 `80% + 深墨` / 夜 `76% + 纸白`。两枚从画布派生、与 `muted` 解耦，四案 + 自定义槽共用，随 `--background` / `.dark` 自动跟随；不进快照 / 引擎 / boot / 编辑器，四案 `index.css` 不单独答值。固定台阶保证凹槽恒差 0.09、台阶线日 0.16 夜 0.18（实测对比：夜 2.02–2.10、日 1.65），夜间画布按各案身份定档（见验收第 4 条）。
2. **线状轨道（无面、不叠阴影）** 读 `--track-line`：Toc rail 左缘线 `border-l-track-line`、Toc 进度环轨 `stroke-track-line`、FloatingToc 横条 `bg-track-line`、Steps 未走完连线 `bg-track-line`、Tree 枝线 `before:bg-track-line`。只靠明度差显影，不加 border / inset；日档暗线（凹痕），夜档亮线（发丝光带）；进度环弧与已走连线读 `primary`。
3. **面状轨道（有面积、叠 inset）**：Slider default 细轨与 cell 厚轨、Progress / Meter / MeterGroup 未填充底、Switch 轨——底 `bg-track`；有面积的 Progress / Meter / MeterGroup / Slider 另叠 `shadow-track`（`box-shadow: var(--track-inset)`，色源 `var(--shadow-ink, oklch(14.5% 0 none))` 30% 透明混合）做双层凹陷。Switch 轨与 Slider cell 轨已有 `shadow-frame`，不叠 `shadow-track`。填充 / 拇指 / 滑标一律 `primary`。
4. **禁用态**：整条换 `bg-disabled` + `text-disabled-fg`（若有文字），不叠 `shadow-track`。
5. **LineChart 轨道线**：SVG `stroke` 读 `border` 对比线，不引 `--track`。
6. **配对门禁**：`bg-track` / `bg-track-line` 不建立文字配对——Slider cell 与 label / value 读 `typo-secondary`；`check-color-pairing.mjs` 的 PARTNER 不纳入 `track` / `track-line`；两枚为相对色派生，不进 `check-color-pairs.mjs` 字面色板门禁。

## 骨架令牌

骨架屏不读 `muted`，读共享派生令牌 `--skeleton`（`bg-skeleton`，见 `.agents/docs/blueprints/app/ui/schemes/skeleton.md`）。

1. 定义在 `app/ui/schemes/base.css` 的 `@layer base :root`：`--skeleton: color-mix(in oklab, var(--muted-fg) 10%, var(--muted))`，映射 `@theme --color-skeleton: var(--skeleton)` 生成 `bg-skeleton`。从 `muted` 向其配对墨色走固定 10% 步，与 `muted` 对 `background` 的明度差解耦——日档压暗、夜档提亮，四案 + 自定义槽共用，随 `--muted` / `--muted-fg` 与 `.dark` 自动跟随；不进快照 / 引擎 / boot / 编辑器，四案 `index.css` 不单独答值。
2. 消费方只挂 `bg-skeleton` + `skeleton`（动效）+ 形状类：Avatar 皮肤缺省加载占位、Image 皮肤默认骨架层、站点水合骨架（hydrate-fallback / component-preview / example-wall / templates-detail / templates-gallery）与 skeleton demo。`bg-skeleton` 不建立文字配对，不纳入 `check-color-pairing.mjs` 的 PARTNER，也不进 `check-color-pairs.mjs` 字面色板门禁。

## 归属判据

1. 逐处三分：基底（`muted`）、阅读画布（`background`）、浮层卡面（`popover` / `card`）。页面级 bar 与重复行槽归基底；主内容本体与可点控件容器归画布；覆盖式面板与卡片归 `popover` / `card`。
2. 文字型控件（text 按钮、segment 条目）自身不铺面，随宿主；强调由选中标记承担。
3. Badge / Avatar 底板按需 `muted`；Table 表头与斑马行 `muted`、容器 `background`；Collapse / Disclosure 根 `background`。
4. 代码 / demo 预览井用 `muted`，不与主画布混用。
5. 轨道族按「轨道车道」分派，不归 `muted`；骨架屏按「骨架令牌」读 `--skeleton`，不归 `muted`。

## 禁用档

1. `disabled` 固定中性灰、不随 `muted`：亮 200 档 `oklch(92.2% 0 none)`、暗 800 档 `oklch(26.9% 0 none)`；neon-gradient 夜档维持既有实验值。
2. `disabled-fg` 对 `disabled` 逐案过 AA 4.5:1，登记在各案 design.md。
3. `bg-disabled` 的 image 通道固定 `none`，禁用件不带渐变。
4. 门禁核字面性、中性律与配对 AA；禁用档对静态底色不设道距要求，边界由文字色、边框、阴影与光标承担。

## 逐案取值

1. 四案令牌数值以各案 design.md YAML 为唯一权威；`card` / `popover` / `input` / `ring` 是方案 `:root` 别名槽，引用宿主令牌。
2. minimal 亮档 `muted` 92.2 / `background` 97.0 / `accent` 87；暗档 `muted` 20.5 / `background` 26.9 / `accent` 37.1。
3. flat-minimal / neo-brutalist / neon-gradient 的 `accent` / `accent-fg` 取各自交互值；neo-brutalist `primary` 为玫红强色块（日 / 夜 rose-500，hover rose-400，墨字前景），flat 品牌块另答 `--accent` 随色相派生。
4. 色梯块已删；`card` / `popover` 与 `background` 的跟随关系固定在 `:root` / `.dark` 基答；圆角是方案签名，不设运行期梯。
5. 文字色与描边禁纯黑纯白：neo 日夜的 `foreground` / `border` / `muted-fg` 与配对前景答 `#0a0a0a` / `#fafafa` 近档，夜画布同答 neutral-950；`--paper-*` 同答近档。
6. 轨道色 `--track` 与骨架色 `--skeleton` 四案统一由 base.css 派生，公式是跨案机制值，不进 design.md YAML。

## 验收

1. 令牌层：shadcn v4 词表 + 扩展族落位，旧 `hover` / `hover-fg` / `danger` / `primary-light` 零残留；`-foreground` 后缀全库为 `-fg`，裸 `text-<role>` 零残留。
2. 对比：四案 × 亮暗的 `muted` 对 `background` 可辨；`accent` 交互车道可辨；正文 4.5:1；门禁零警告。轨道可辨：面状轨道与画布恒差 0.09；线状轨道日低 0.16、夜高 0.18（夜 2.02–2.10:1、日 1.65:1）；自定义槽把 `muted` 选成 ≈ `background` 时轨道仍可见；面状轨道 inset 可见。骨架可辨：四案 × 亮暗的 `--skeleton` 对 `background` 与 `muted` 均可辨（固定 10% 向 `muted-fg` 混合，与 `muted` / `background` 道距无关）。
3. 观感：四案 × 亮暗 × 首页 / 文档页 / 示例墙逐页核对——两层底色一眼可分、控件靠描边分离、轨道凹槽可辨、浮层能读浮起。
4. 配对前景：画布级次级文字跟随父容器且弱于 `foreground` 的密度改由字号 / 字重 / 字族承担，颜色不另设（`typo-secondary` 无独立色值）；`*-fg` 都落在同角色背景上、独立文字色走 `*-independent`（`check-text-background.mjs` 零违规）；夜间画布按各案身份定档（minimal L37.2% / flat-minimal L28% / neon-gradient L32% / neo-brutalist stone-900 L21.6%，夜间 `muted` 取 emerald-500 配墨字 `#0a0a0a`，用户定 2026-12-26）。