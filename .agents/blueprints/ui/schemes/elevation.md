# 两层底色与交互态

约束正本：`app/ui/schemes/*/index.css` 的中性档、`app/ui/skins/*.tsx` 的颜色角色、`site/shell/contrast.md` 的底档分派。词表与运行期换色的正本是 `ui/schemes.md`「词表」与「运行期换色（快照派生，档位属性停用）」节。

## 方向律

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布。层次由「基底沉、画布浮」表达，不靠第三枚底色。
2. 页面最外层根容器固定 `muted`；`topbar` / `sidebar` / `footer` 不声明背景色，直接继承父容器 `muted`；`main` / `hero` 显式声明 `background`。
3. 局部容器（代码块、demo 预览井等）按需 `muted`；主内容、卡片、控件静置面用 `background`，浮层面板用 `popover`（四案默认与 `background` 同值）。
4. 控件静置面与画布同色时靠 `border` 与 focus ring 分离（各案按自身描边规则），不靠额外底色档。
5. 明度方向：亮 / 暗两档同向，`muted` 比 `background` 沉一阶；夜间不反相，浮层靠遮罩与阴影表达退后，不改底色方向。
6. `muted` 是次要背景色。色梯块为历史兼容保留在各案 CSS（`[data-muted]` 四案全开，同一套配色选项、各案只是默认值不同；同日修订：muted 选项无限制 = 品牌 13 命名档 ∪ 8 近中性族），站点已不写这些根属性、运行期改色改走快照派生（`ui/schemes.md`「运行期换色」）；各案身份由默认档的画布、品牌色与形态特征承担，命名档只重指向 `muted` / `muted-foreground`——中性族答族 Tailwind 200 档（暗 900 档）+ 族 800 / 200 前景，彩色命名档同构取值，不再带 `background`（背景族由 `data-background` 独立承担）；`card` / `popover` 只随 `data-background` 跟随。`background` 恒为近中性表面族（C ≤0.05），彩色 muted 不带动画布；`brand` 可彩色或近黑白特例。`data-background` 是近中性族梯（8 族 + default，亮族 100 / 暗族 800）四案全开，独立于 muted 梯、块序在后，只覆盖 `background`。`default` 档并入各案 `:root` / `.dark` 基答，不单独出块。

## 两层底色

1. `muted` — 基底：根容器、壳层 bar（顶栏 / 侧栏 / 底栏）、rail、表头、斑马纹行、代码块、demo 预览井、轻量分区带。文字读 `muted-foreground`。
2. `background` — 阅读画布：`main` / `hero`、正文列、控件静置面、字段壳与内层输入 / 值区 / 多行域、Chip。文字读 `foreground`。
3. `card` / `popover` — shadcn 对齐别名槽，四案默认与 `background` / `foreground` 同值：`Card` / List 卡面读 `card`；Dialog / Drawer / Popover / Menu / Tooltip / Toast / 命令面板 / 下拉列表及其内默认组件读 `popover`。文字读 `card-foreground` / `popover-foreground`。
4. 轨道族一律 `muted` 底色（用户定 2026-12-04，取代 2026-11-26 的 `border` 镂空规则），不设 `background` 与 `muted` 的 3:1 对比约束。
5. `disabled` 不入两层，固定中性灰，按各案禁用档取值与 `disabled-foreground` 配对。

## 交互态

1. `accent` / `accent-foreground` 是交互态色，shadcn 双角色（用户定 2026-12-04）：hover 态 + 弱强调面（ghost 按钮、菜单键盘高亮行）；不做大面积常驻区块背景。
2. `primary` / `primary-foreground` / `primary-hover` 是品牌三件（用户定 2026-12-05 三令牌方案）：`primary` 强色变体（solid 方案：控件激活面 `bg-primary` + `text-primary-foreground`；品牌文字 / marker / 描边同读它）、`primary-foreground` 强色块配对前景、`primary-hover` 同源深化档；阅读面激活（toc / tree / listbox）是 marker + `text-primary`、不铺包裹底（`primary-light` 浅色变体与 fill 方案包裹机制已删除，用户定 2026-12-05）；笔画角色（ring / focus outline / shadow-checked / 品牌染色柔光）读 `primary` 强色档，亮暗档画布可读；`primary` 稀缺使用，不做大面积常驻区块背景。
3. 语义四族维持静置 / 悬停 / 块上文字三件成套，语义只用于状态。
4. 悬停换底时同步换文字：换哪档背景就写哪档的配对前景（`hover:bg-accent hover:text-accent-foreground`）；`primary` 悬停换 `primary-hover` 而非 `accent`。
5. 交互车道可辨：`accent` 对它可能压上的 `background` / `muted` 满足各案既有可辨判据（中性案 ≥5 个 L 点，用户定 2026-12-05 从 8 下调：5 点肉眼已可分辨；彩色案 OKLab 距离 ≥0.08 且彩度 ≥0.08），由 `check-color-pairs` 门禁核验。WCAG 1.4.11 的 3:1 是禁用豁免的非文本对比判据，本条明度步是项目自定替代判据，两者不同源。

## 选色与配对律

1. 四案各自独立选色，不从一个基色派生其他令牌：签名视觉（neo 酸绿 / 玫红、neon 浅紫、minimal 中性灰）依赖独立取值，派生会抹掉风格差异。用户可覆盖任一令牌，覆盖后仍须满足本节配对律。
2. 背景色与文字色强制成套：每个背景令牌都有唯一配对文字令牌。静置 `background→foreground`、`card→card-foreground`、`popover→popover-foreground`、`muted→muted-foreground`、`accent→accent-foreground`、`primary→primary-foreground`、`disabled→disabled-foreground`；语义四族 `destructive/info/success/warning→对应 -foreground`。`-hover` 背景档共用本族 `-foreground`，不另设前景。
3. 同一状态上背景与文字不得同角色：`bg-primary` 不可配 `text-primary`；换背景档就在同一元素同一状态换上该档配对文字。
4. 选色自由度限于 `primary` / `muted` / `accent` / `background` 四个通用角色（别名槽随宿主令牌）：它们可独立取值，但不能取语义四族（`destructive` / `info` / `success` / `warning`）的值，语义色只用于状态表达。
5. `primary-hover` 是 `primary` 的同源深化档，配 `primary-foreground`，不算「重复选择同一颜色」；语义 `-hover` 同理共用本族 `-foreground`。
6. 状态语义：悬浮用 `accent`，激活与选中用 `primary`，禁用用 `disabled`，状态提示用语义四族。底层画布用 `muted`，其余承载阅读的容器用 `background`，轨道读 `muted`。导航树与目录（Tree / TOC）与独立列表（ListBox）的激活 / 选中行按本条走品牌字落法：`text-primary`、不铺包裹底，激活指示交给 marker（Tree 的 `::before` 竖条、TOC 左缘滑标骑轨），未加新令牌（用户定 2026-12-05）；Tree 的激活行 marker 点亮品牌竖条，树无竖向枝线（用户定 2026-12-07 撤销，顶层与子菜单同为 marker 无包裹）。
7. 配色写在组件皮肤 class 串与业务层 class 串里，不藏进 `@utility`；utility 只负责结构、几何、动效与机制值。看类名即可读出背景与文字的配对。

## 轨道车道

1. 轨道族（Slider 槽、Progress / Meter / MeterGroup 未填充底、Toc 进度环轨、Steps 未走完连线、FloatingToc 游标底、Switch 轨、Tree 分支引导线）的底色按宿主面分派（用户定 2026-12-07）：宿主面非 `muted` 答 `muted`；宿主面为 `muted`（bar 面铺 muted）答 `muted-foreground`——muted 轨在 muted 面上不可辨，改读配对前景保对比；Tree 分支线宿主为 bar 面，故答 `muted-foreground`（同日用户定）。
2. 轨道禁用态整条换 `disabled`。
3. SwipeActions 内容层表面读 `background` 配 `foreground`；行体与动作轨读 `muted` 配 `muted-foreground`。
4. Chart 轨道线是 SVG `stroke`，读 `border` 对比线，不引底色令牌。

## 禁用档

1. `disabled` 固定中性灰、不随 `muted` 档走：亮 200 档 `oklch(92.2% 0 none)`、暗 800 档 `oklch(26.9% 0 none)`；neon-gradient 夜档维持既有实验值。
2. `disabled-foreground` 对 `disabled` 逐案过 AA 4.5:1，取值与实测登记在各案 design.md。
3. `bg-disabled` 的 image 通道固定 `none`，禁用件不带渐变。
4. 门禁核字面性、中性律与配对 AA；禁用档对静态底色不设道距要求，边界由文字色、边框、阴影与光标承担。

## 归属判据

1. 逐处三分：这块是基底（`muted`）、阅读画布（`background`）还是浮层卡面（`popover` / `card`）。页面级 bar 与重复行槽归基底；主内容本体与可点控件的容器归画布；覆盖式面板与卡片归 `popover` / `card`。
2. 文字型控件（text 按钮、segment 条目）自身不铺面，随宿主；强调由选中标记承担。
3. Badge / Avatar 底板按需 `muted`；Table 表头与斑马行 `muted`、容器 `background`；Collapse / Disclosure 根 `background`。
4. 代码 / demo 预览井这类局部展示容器用 `muted`；不与主画布的 `background` 混用。

## 逐案取值

1. 四案全部令牌的具体数值以各案 design.md 的 YAML 为唯一权威；`card` / `popover` / `input` / `ring` 是方案 `:root` 的别名槽，引用宿主令牌，不另设字面值。
2. minimal 亮档 `muted` 200 档 92.2 / `background` 100 档 97.0 / `accent` 300 档 87（用户定 2026-12-05 从 400 档 70.8 提一档；对 muted 明度步 5.2 点，按新门槛 ≥5 过门禁；与 `disabled` 87 同值属预期，二者不同时出现）；暗档 `muted` 900 档 20.5 / `background` 800 档 26.9 / `accent` 700 档 37.1。此段是 default 档的 `:root` / `.dark` 基答，不随运行期梯变。
3. flat-minimal、neo-brutalist、neon-gradient 的 `accent` / `accent-foreground` 取各自交互值，画布与品牌身份保持现案形态；neo-brutalist 的 `primary` 走玫红 / 红强色块身份（日 rose-500 / 夜 red-500，墨字前景），flat 的品牌块另答 `--accent` 随色相派生。
4. 色梯块（历史兼容，站点不写这些属性；运行期换色已改走快照派生）：`[data-muted]` 四案全开，每档只重指向 `muted` / `muted-foreground`——中性族 `muted` 取族 Tailwind 200 档（暗 900 档）、前景取族 800 档（暗 200 档）；彩色命名档（品牌 13 色）同构取值，muted 由此可中性可彩色；不再重指向 `background`（背景族由 `data-background` 独立承担）。minimal 的 muted 块另答该族 `--accent`，其它三案的 `accent` 保持方案身份不动；`card` / `popover` 不随 muted 梯变。default 档并入各案 `:root` / `.dark` 基答，不单独出块。`data-background` 梯四案全开：8 个近中性族 + default，每族块只重指向 `background`——亮档答族 Tailwind 100 档、暗档答族 800 档；块序排在 `data-muted` 之后，`card` / `popover` 自动跟随，`muted` 与 `accent` 不动。neon 的品牌与 muted 档同时重指向对应 `--fill-*`（实心令牌与渐变同步，不另设令牌）。圆角是方案签名、不设运行期梯（`ui/schemes.md`「圆角」第 3 条），形态签名不随运行期梯变。
5. 墨色与描边禁纯黑纯白（用户定 2026-12-04）：neo 日夜的 `foreground` / `border` / `muted-foreground` 与各配对前景答 `#0a0a0a` / `#fafafa` 近档（neutral-950 / neutral-50），夜画布同答 neutral-950；`--paper-*` 纸白墨黑同答近档。

## 验收

1. 令牌层：shadcn v4 词表 + 扩展族落位，旧 `hover` / `hover-fg` / `-fg` 后缀 / `danger` / `primary-light` 全库零残留。
2. 对比：四案 × 亮暗两档的 `muted` 对 `background` 可辨；`accent` 交互车道可辨；正文 4.5:1；门禁零警告。
3. 观感：dev 站四案 × 亮暗 × 首页 / 文档页 / 示例墙逐页核对——两层底色一眼可分、控件靠描边分离、轨道 muted 可辨、浮层与画布同色但能读出浮起。
