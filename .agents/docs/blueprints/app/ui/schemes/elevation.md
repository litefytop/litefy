# 两层底色与交互态

约束正本：`app/ui/schemes/*/index.css` 的中性档、`app/ui/skins/*.tsx` 的颜色角色、`.agents/skills/site-shell/references/contrast.md` 的底档分派。词表与运行期换色的正本是 `.agents/docs/schemes.md`「词表」与「运行期换色（快照派生，档位属性停用）」节。

## 方向律

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布。层次由「基底沉、画布浮」表达，不靠第三枚底色。
2. 页面最外层根容器固定 `muted`；`topbar` / `sidebar` / `footer` 不声明背景色，直接继承父容器 `muted`；`main` / `hero` 显式声明 `background`。
3. 局部容器（代码块、demo 预览井等）按需 `muted`；主内容、卡片、控件静置面用 `background`，浮层面板用 `popover`（四案默认与 `background` 同值）。
4. 控件静置面与画布同色时靠 `border` 与 focus ring 分离（各案按自身描边规则），不靠额外底色档。
5. 明度方向：亮 / 暗两档同向，`muted` 比 `background` 沉一阶；夜间不反相，浮层靠遮罩与阴影表达退后，不改底色方向。
6. `muted` 是次要背景色。色梯块为历史兼容保留在各案 CSS（`[data-muted]` 四案全开，同一套配色选项、各案只是默认值不同；同日修订：muted 选项无限制 = 品牌 13 命名档 ∪ 8 近中性族），站点已不写这些根属性、运行期改色改走快照派生（`.agents/docs/schemes.md`「运行期换色」）；各案身份由默认档的画布、品牌色与形态特征承担，命名档只重指向 `muted` / `muted-foreground`——中性族答族 Tailwind 200 档（暗 900 档）+ 族 800 / 200 前景，彩色命名档同构取值，不再带 `background`（背景族由 `data-background` 独立承担）；`card` / `popover` 只随 `data-background` 跟随。`background` 恒为近中性表面族（C ≤0.05），彩色 muted 不带动画布；`brand` 可彩色或近黑白特例。`data-background` 是近中性族梯（8 族 + default，亮族 100 / 暗族 800）四案全开，独立于 muted 梯、块序在后，只覆盖 `background`。`default` 档并入各案 `:root` / `.dark` 基答，不单独出块。

## 两层底色

1. `muted` — 基底：根容器、壳层 bar（顶栏 / 侧栏 / 底栏）、rail、表头、斑马纹行、代码块、demo 预览井、轻量分区带。文字读 `muted-foreground`。
2. `background` — 阅读画布：`main` / `hero`、正文列、控件静置面、字段壳与内层输入 / 值区 / 多行域、Chip。文字读 `foreground`。
3. `card` / `popover` — shadcn 对齐别名槽，四案默认与 `background` / `foreground` 同值：`Card` / List 卡面读 `card`；Dialog / Drawer / Popover / Menu / Tooltip / Toast / 命令面板 / 下拉列表及其内默认组件读 `popover`。文字读 `card-foreground` / `popover-foreground`。
4. 轨道族一律不读 `muted`，改读 `--track`（见「轨道车道」）——轨道是画布被凿开的凹槽，不是基底露出。`muted` 仍管壳层 / 表头 / 斑马纹 / 预览井 / avatar / badge / 键盘帽 / 骨架屏等「次要面」，只是不再承担轨道语义。
5. `disabled` 不入两层，固定中性灰，按各案禁用档取值与 `disabled-foreground` 配对。

## 交互态

1. `accent` / `accent-foreground` 是交互态色，shadcn 双角色（用户定 2026-12-04）：hover 态 + 弱强调面（ghost 按钮、菜单键盘高亮行）；不做大面积常驻区块背景。
2. `primary` / `primary-foreground` / `primary-hover` 是品牌三件（用户定 2026-12-05 三令牌方案）：`primary` 强色变体（solid 方案：控件激活面 `bg-primary` + `text-primary-foreground`；品牌文字 / marker / 描边同读它）、`primary-foreground` 强色块配对前景、`primary-hover` 同源深化档；阅读面激活（toc / tree / listbox）是 marker + `text-primary`、不铺包裹底（`primary-light` 浅色变体与 fill 方案包裹机制已删除，用户定 2026-12-05）；笔画角色（ring / focus outline / shadow-checked）读 `primary` 强色档，亮暗档画布可读；`primary` 稀缺使用，不做大面积常驻区块背景。
3. 语义四族维持静置 / 悬停 / 块上文字三件成套，语义只用于状态。
4. 悬停换底时同步换文字：换哪档背景就写哪档的配对前景（`hover:bg-accent hover:text-accent-foreground`）；`primary` 悬停换 `primary-hover` 而非 `accent`。
5. 交互车道可辨：`accent` 对它可能压上的 `background` / `muted` 满足各案既有可辨判据（中性案 ≥5 个 L 点，用户定 2026-12-05 从 8 下调：5 点肉眼已可分辨；彩色案 OKLab 距离 ≥0.08 且彩度 ≥0.08），由 `check-color-pairs` 门禁核验。WCAG 1.4.11 的 3:1 是禁用豁免的非文本对比判据，本条明度步是项目自定替代判据，两者不同源。
6. `selection` / `focus` 等交互态见 `.agents/docs/blueprints/app/ui/schemes/base.md` 与 `.agents/docs/schemes.md`。

## 选色与配对律

1. 四案各自独立选色，不从一个基色派生其他令牌：签名视觉（neo 酸绿 / 玫红、neon 浅紫、minimal 中性灰）依赖独立取值，派生会抹掉风格差异。用户可覆盖任一令牌，覆盖后仍须满足本节配对律。
2. 背景色与文字色强制成套：每个背景令牌都有唯一配对文字令牌。静置 `background→foreground`、`card→card-foreground`、`popover→popover-foreground`、`muted→muted-foreground`、`accent→accent-foreground`、`primary→primary-foreground`、`disabled→disabled-foreground`；语义四族 `destructive/info/success/warning→对应 -foreground`。`-hover` 背景档共用本族 `-foreground`，不另设前景。
3. 同一状态上背景与文字不得同角色：`bg-primary` 不可配 `text-primary`；换背景档就在同一元素同一状态换上该档配对文字。
4. 选色自由度限于 `primary` / `muted` / `accent` / `background` 四个通用角色（别名槽随宿主令牌）：它们可独立取值，但不能取语义四族（`destructive` / `info` / `success` / `warning`）的值，语义色只用于状态表达。
5. `primary-hover` 是 `primary` 的同源深化档，配 `primary-foreground`，不算「重复选择同一颜色」；语义 `-hover` 同理共用本族 `-foreground`。
6. 状态语义：悬浮用 `accent`，激活与选中用 `primary`，禁用用 `disabled`，状态提示用语义四族。底层画布用 `muted`，其余承载阅读的容器用 `background`，轨道读 `--track`（派生凹槽色，不跟随 `muted`）。导航树与目录（Tree / TOC）与独立列表（ListBox）的激活 / 选中行按本条走品牌字落法：`text-primary`、不铺包裹底，激活指示交给 marker（Tree 的 `::before` 竖条、TOC 左缘滑标骑轨），未加新令牌（用户定 2026-12-05）；Tree 的激活行 marker 点亮品牌竖条，且 marker 骑在分枝容器的子树轨道线上——轨道只画在分枝容器、顶层无枝线（用户定 2026-12-10，子树轨道恢复；2026-12-07 撤的全量枝线针对顶层满高线），轨道色读线状车道 `--track`（见「轨道车道」第 2 条）。
7. 配色写在组件皮肤 class 串与业务层 class 串里，不藏进 `@utility`；utility 只负责结构、几何、动效与机制值。看类名即可读出背景与文字的配对。
8. **配对前景跟随配对背景**（用户定 2026-12-12，2026-12-13 扩到全角色）：`<角色>-foreground` 是「配着那块面的文字色」，只准出现在实际铺了同角色背景（`bg-<角色>`，`-hover` 档共用本族前景）的面上——同串或近处表面容器。没有背景色的地方各走专档：画布文字读 `foreground`，画布上的次要文字读 `typo-secondary`（`.agents/docs/blueprints/app/ui/schemes/typography.md` 第 16 条，随日 / 夜换值），语义状态文字读 `<语义>-independent`，禁用文字色 `disabled-foreground` 是弱化色、可单独压任何面；裸输入占位符走 `placeholder:text-inherit`（`skins/field.md` 惯例）。起因：夜间方案把 `muted-foreground` 答成亮面上的文字色（霓虹亮紫面配深字、新粗野亮柠檬面配黑字），一旦脱离那块面落到深画布上就成黑字或糊字——tabs 未选中与图表读数夜间不可见即此违规；`muted-foreground` 尤其不是通用的「次级灰字」。门禁 `scripts/check-text-background.mjs`：`app/` 内写了 `text-<角色>-foreground`（`primary` / `muted` / `accent` / `card` / `popover` / `destructive` / `info` / `success` / `warning`）而同串与近处表面容器都没有 `bg-<角色>` 直接报错；`fill-` / `stroke-` 属图形填充（图表按色板填色），角色配对不成立，不在本门禁范围。

## 轨道车道

用户定 2026-12-10 方案 B：轨道族不再跟随 `muted`，改读共享派生令牌，并按形态分两路——**面状轨道是凹槽（`--track`，比画布更暗 + inset），线状轨道是台阶线（`--track-line`，日档暗线、夜档亮线）**。起因：`muted` 是用户可选基色，可能与 `background` 选成近似值，此时 Toc rail 线、进度环轨、FloatingToc 横条、Steps 连线（都没有 border，细线加描边语义错）全部隐形；原「凿开露出底层 muted」的心智模型在用户自选 muted 后不再可靠。细线还有第二重限制：没有面积的线在近黑画布上无论多深都读不出来（凹槽往黑里走，两端一起沉），所以线状轨道在夜档反相成画布之上的发丝光带——凹槽语义只留给有面积、吃得住内阴影的面状轨道（用户定 2026-12-12）。

1. **色源两枚，都定义在 `app/ui/schemes/base.css`**：`--track`（面状凹槽）日 / 夜同答 `oklch(from var(--background) calc(l - 0.09) c h)`，兜底 `color-mix(in oklab, var(--background) 88%, oklch(14.5% 0 none))`；`--track-line`（线状台阶线）日 `calc(l - 0.16)`、夜 `calc(l + 0.18)`，兜底日档 `80% + 深墨`、夜档 `76% + 纸白`。两枚都从画布派生、与 `muted` 完全解耦，四案 + 自定义槽共用，随 `--background` 自动跟随、随 `.dark` 切换重算；不进快照、不进引擎、不进 boot 脚本、编辑器不暴露（见 `.agents/docs/blueprints/.agents/docs/blueprints/app/lib/style-derive.md`），四案 `index.css` 不为轨道写单独令牌。**台阶为什么是固定值**：按比混深墨的明度差是 `ΔL = 0.55 × (画布 L − 0.145)`，画布越深越塌——夜间画布原在 L21.5–21.6%（扁平极简 / 新粗野）时只剩 0.04，细线掉进画布同一档；固定台阶后凹槽恒差 0.09、台阶线日 0.16 夜 0.18（夜档实测对比 2.02–2.10，日档 1.65），三条夜间画布也一并抬到近黑带之外（扁平极简 L28%、新粗野 L28%、霓虹 L32%，凹槽对应 L19% / L19% / L23%、台阶线对应 L44% / L44% / L48%），画布明度因此只是方案身份，不再兼任轨道可读性（用户定 2026-12-12：背景不能太暗、不能和轨道同档）。
2. **线状轨道（无面、不叠阴影）读 `--track-line`**：Toc rail 左缘线 `border-l-track-line`、Toc 进度环轨 `stroke-track-line`、FloatingToc 横条 `bg-track-line`、Steps 未走完连线 `bg-track-line`、Tree 枝线 `before:bg-track-line`——只靠台阶线与画布的明度差显影，不加 border、不加 inset（2px 以下细线的描边会读成框、内阴影无面积可落）。日档是画布之下的暗线（凹痕读法），夜档是画布之上的亮线（发丝光带）：细线在深画布上只能往亮里走，这条反相是形态决定的，不是方案身份；进度环的弧与已走连线仍读 `primary`。
3. **面状轨道（有面积、叠 inset）**：Slider default 细轨与 cell 厚轨、Progress / Meter / MeterGroup 未填充底、Switch 轨——底色 `bg-track`。凹槽有面积的 Progress / Meter / MeterGroup / Slider 另叠 `shadow-track` utility（`box-shadow: var(--track-inset)`，色源 `var(--shadow-ink, oklch(14.5% 0 none))` 30% 透明混合），做「槽底暗 + 上缘暗影」双层凹陷。Switch 轨与 Slider cell 轨已有 `shadow-frame` 承载壳层阴影，不另叠 `shadow-track`（避免两套阴影打架）；它们仍读 `bg-track` 与画布分离。填充 / 拇指 / 滑标一律读 `primary`（solid 方案），不随轨道色变。
4. **禁用态**：各轨道禁用类仍整条换 `bg-disabled` + `text-disabled-foreground`（若有文字），不叠 `shadow-track`，与既有禁用观感一致。
5. **LineChart 轨道线**：SVG `stroke`，读 `border` 对比线，不引 `--track`（LineChart 是图形坐标线，不是凹槽，见 `demo/demos.md`）。
6. **配对门禁**：`bg-track` / `bg-track-line` 都不建立文字配对——Slider cell 与其 label / value 在轨道上统一读 `typo-secondary`（凹槽不是次要背景，不铺 `muted-foreground`），`check-color-pairing.mjs` 的 PARTNER 映射不纳入 `track` / `track-line`；两枚都是相对色派生（兜底档为 `color-mix`），不进 `check-color-pairs.mjs` 的字面色板门禁。

## 归属判据

1. 逐处三分：这块是基底（`muted`）、阅读画布（`background`）还是浮层卡面（`popover` / `card`）。页面级 bar 与重复行槽归基底；主内容本体与可点控件的容器归画布；覆盖式面板与卡片归 `popover` / `card`。
2. 文字型控件（text 按钮、segment 条目）自身不铺面，随宿主；强调由选中标记承担。
3. Badge / Avatar 底板按需 `muted`；Table 表头与斑马行 `muted`、容器 `background`；Collapse / Disclosure 根 `background`。
4. 代码 / demo 预览井这类局部展示容器用 `muted`；不与主画布的 `background` 混用。
5. 轨道族按「轨道车道」节分派：线状读 `--track-line`（日暗夜亮）、面状读 `--track` + inset，不归 `muted`。

## 禁用档

1. `disabled` 固定中性灰、不随 `muted` 档走：亮 200 档 `oklch(92.2% 0 none)`、暗 800 档 `oklch(26.9% 0 none)`；neon-gradient 夜档维持既有实验值。
2. `disabled-foreground` 对 `disabled` 逐案过 AA 4.5:1，取值与实测登记在各案 design.md。
3. `bg-disabled` 的 image 通道固定 `none`，禁用件不带渐变。
4. 门禁核字面性、中性律与配对 AA；禁用档对静态底色不设道距要求，边界由文字色、边框、阴影与光标承担。

## 逐案取值

1. 四案全部令牌的具体数值以各案 design.md 的 YAML 为唯一权威；`card` / `popover` / `input` / `ring` 是方案 `:root` 的别名槽，引用宿主令牌，不另设字面值。
2. minimal 亮档 `muted` 200 档 92.2 / `background` 100 档 97.0 / `accent` 300 档 87（用户定 2026-12-05 从 400 档 70.8 提一档；对 muted 明度步 5.2 点，按新门槛 ≥5 过门禁；与 `disabled` 87 同值属预期，二者不同时出现）；暗档 `muted` 900 档 20.5 / `background` 800 档 26.9 / `accent` 700 档 37.1。此段是 default 档的 `:root` / `.dark` 基答，不随运行期梯变。
3. flat-minimal、neo-brutalist、neon-gradient 的 `accent` / `accent-foreground` 取各自交互值，画布与品牌身份保持现案形态；neo-brutalist 的 `primary` 走玫红 / 红强色块身份（日 rose-500 / 夜 red-500，墨字前景），flat 的品牌块另答 `--accent` 随色相派生。
4. 色梯块（历史兼容，站点不写这些属性；运行期换色已改走快照派生）：`[data-muted]` 四案全开，每档只重指向 `muted` / `muted-foreground`——中性族 `muted` 取族 Tailwind 200 档（暗 900 档）、前景取族 800 档（暗 200 档）；彩色命名档（品牌 13 色）同构取值，muted 由此可中性可彩色；不再重指向 `background`（背景族由 `data-background` 独立承担）。minimal 的 muted 块另答该族 `--accent`，其它三案的 `accent` 保持方案身份不动；`card` / `popover` 不随 muted 梯变。default 档并入各案 `:root` / `.dark` 基答，不单独出块。`data-background` 梯四案全开：8 个近中性族 + default，每族块只重指向 `background`——亮档答族 Tailwind 100 档、暗档答族 800 档；块序排在 `data-muted` 之后，`card` / `popover` 自动跟随，`muted` 与 `accent` 不动。neon 的品牌与 muted 档同时重指向对应 `--fill-*`（实心令牌与渐变同步，不另设令牌）。圆角是方案签名、不设运行期梯（`.agents/docs/schemes.md`「圆角」第 3 条），形态签名不随运行期梯变。
5. 文字色与描边禁纯黑纯白（用户定 2026-12-04）：neo 日夜的 `foreground` / `border` / `muted-foreground` 与各配对前景答 `#0a0a0a` / `#fafafa` 近档（neutral-950 / neutral-50），夜画布同答 neutral-950；`--paper-*` 纸白墨黑同答近档。
6. 轨道色 `--track` 四案统一由 base.css 派生、各案 `index.css` 不单独答值（用户定 2026-12-10 方案 B）：日 / 夜同一条定义 `oklch(from var(--background) calc(l - 0.09) c h)`——凹槽恒取画布 L − 0.09，**画布不掉到轨道一档**（用户定 2026-12-12）；相对色不被支持时退回 `日 88% 画布 + 12% 深墨 / 夜 45% + 55%` 的旧按比混色。此公式是跨案机制值，不是方案身份，不进 design.md 的 YAML 逐案表。

## 验收

1. 令牌层：shadcn v4 词表 + 扩展族落位，旧 `hover` / `hover-fg` / `-fg` 后缀 / `danger` / `primary-light` 全库零残留。
2. 对比：四案 × 亮暗两档的 `muted` 对 `background` 可辨；`accent` 交互车道可辨；正文 4.5:1；门禁零警告。轨道可辨：面状轨道（`--track`）与画布恒差 0.09 OKLab L（固定台阶，不随画布变深而塌）；线状轨道（`--track-line`）日档低于画布 0.16、夜档高于画布 0.18（夜档实测 2.02–2.10:1、日档 1.65:1，细线两档都不与画布同档）；自定义槽把 `muted` 选成≈`background` 时两种轨道仍可见（与 `muted` 解耦）；面状轨道 inset 上缘暗影可见。
3. 观感：dev 站四案 × 亮暗 × 首页 / 文档页 / 示例墙逐页核对——两层底色一眼可分、控件靠描边分离、轨道凹槽可辨、浮层与画布同色但能读出浮起。
4. 配对前景：画布级次级文字（图表读数、页签未选中、卡片说明、页脚、空态）四案 × 亮暗均 ≥4.5:1，且明显弱于 `foreground`（`typo-secondary` 实测 5.17–9.86:1）；所有 `*-foreground` 都落在同角色背景色上（`check-text-background.mjs` 零违规）；夜间画布不低于 L28%（近黑带之外），面状轨道恒差 0.09、线状轨道夜档不低于画布 0.18 OKLab L。
