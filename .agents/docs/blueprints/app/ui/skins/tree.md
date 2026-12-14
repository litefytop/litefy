# Tree 皮肤（app/ui/skins/tree.tsx）

做什么：Tree 皮肤——骨架把层级深以内联 `--litefy-depth` 发布到行 / 枝 / 标签，缩进在行与标签上合成（`--litefy-indent: calc(spacing × 4 + spacing × 2 × depth)`）——复合值若只声明在根会冻结在 0 层；基数与步长读共享间距梯。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [tree](../components/tree.md) — 使用其 `Tree`、`TreeProps`

## 步骤

1. 缩进机制：骨架把层级深以内联 `--litefy-depth` 发布到行 / 枝 / 标签，缩进在行与标签上合成（`--litefy-indent: calc(spacing × 4 + spacing × 2 × depth)`）——复合值若只声明在根会冻结在 0 层；基数与步长读共享间距梯。算式只在 `depthEval` 定义一次，行与标签共用；乘法之间不留空格，加法两侧留 `_+_` 保 `calc` 合法空白。
2. 行分三段写：`rowBox`（盒模型、字排、焦点环、缩进、`before` marker 几何）、`rowWash`（`after` 洗层几何）、互动段（悬停 / 激活）。三段在模块作用域由 `cn` 拼成常量，运行时不拼串。
   - `rowBox`：`min-h-control` 命中 + 无圆角整行 + `ps-(--litefy-indent)` 起缩进 + `pe-3` 收口，`text-sm` + `font-field`，静置读宿主前景，`focus-visible:focus-ring` 焦点环（触发钮与链接行同享）；节点标签截断；行挂 `isolate`（负层能显示的前提，删掉洗层会落到祖先背景之后）；marker 走 `before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm`，位置 `before:left-[calc(var(--litefy-indent)_-_var(--spacing)*2_+_1px)]`——自身缩进 − 2 步距再右移 1px 的行首 gutter。
   - `rowWash`：`after:absolute after:inset-y-0 after:right-0 after:-z-10`，起点 `after:left-[calc(var(--litefy-indent)_-_var(--spacing)*2_+_2px)]`——激活列右缘，轨道线恒留在洗层左侧的画布色上不被盖，与 TOC「rail 在条目盒外」同构（用户定 2026-12-10）；洗层起点全层深统一，顶层行无轨道但起点同宽对齐；命中区仍是整行，只有涂抹变窄。
   - 两个伪元素都不写 `bg-transparent` 基座：透明是 `background-color` 初始值，写了也只有一个 `background-color:#0000` 输出；伪元素的 `content` 由同组其它 `before:`/`after:` 工具注入，删基座不丢伪元素（用户定 2026-12-12，两处共省 59 字符）。
3. 触发钮与叶子行两套互动段：叶子行带 `data-active`，触发钮按契约不发射该属性，因此激活样式只落叶子行，触发钮不带任何激活选择器——每行少 150 余字符永不命中的选择器，也断掉「将来给分支行补 `data-active` 就整行变品牌色」的误伤面。
   - 悬停单极书写：洗层与配对前景只挂非激活行（`not-data-[active=true]:hover:after:bg-accent`、`not-data-[active=true]:hover:text-accent-foreground`），激活行的悬停安静由「规则不匹配」得到，不靠 `bg-transparent` 先画再擦（状态单极律）。配对前景与洗层同生：换哪档背景就写哪档前景。
   - 激活呈现与 TOC 统一的「marker + 品牌文字」读法（用户定 2026-12-05）：`data-[active=true]:text-primary`、`data-[active=true]:before:bg-column`（用户定 2026-12-12：marker 是竖向 2px 线柱，读 `--fill-column` 与滚动条拇指、TOC 滑标同一枚填充，走 180deg 沿长轴；实色由 `--color-column` 兜底，亮暗档画布可读；marker 2px 骑 1px 轨，与 TOC 滑标骑 rail 线同构，用户定 2026-12-10；顶层行同样有 marker，文字色即品牌色）。
   - 触发钮悬停用无守卫写法（`hover:after:bg-accent`、`hover:text-accent-foreground`）：自身无激活态，守卫是纯冗余。
   - 禁用行单独一串：`rowBox` + `cursor-not-allowed bg-disabled text-disabled-foreground`，不挂洗层几何（洗层在禁用行恒透明，纯占位）、不挂悬停与激活；行内按钮保留原生 disabled，带 href 的禁用节点由 JavaScript 阻止导航。
   - 状态切换走 `rowClassesByState` 与 `SlotState`：禁用 / 常规在渲染期二选一（骨架 `resolveSlotClassName(…, { disabled })` 取三元），两串不共存；激活 / 悬停 / 展开是高频切换，留属性选择器。
4. 分枝：承担展开过渡（`grid-template-rows` 过渡，`duration-md`）、折叠态（`[data-open=false]` 祖先转 `invisible` 保几何）与子树轨道（用户定 2026-12-10）：容器挂 `relative`，`before:` 竖向轨道线 `before:absolute before:inset-y-0 before:w-px before:rounded-sm before:bg-track`——宽 1px 与 TOC rail 左缘线同宽（初版 2px 太粗），位置 `before:left-[calc(var(--spacing)*4_+_var(--spacing)*2*var(--litefy-depth,0)_+_1px)]`——分枝发布的 `--litefy-depth` 是父级层深，该 x 与子行 marker 左缘同位，marker 即骑在轨道上；轨道读线状车道 `--track-line`（日档画布之下的暗线、夜档画布之上的亮线）（`.agents/docs/blueprints/app/ui/schemes/elevation.md` 轨道车道第 2 条：细线不加 border、不叠 inset）；行悬停洗层从轨道右缘起涂、不盖轨道，祖先层轨道在更左的 gutter 同样不被盖；轨道只画在分枝容器上——顶层无枝线，折叠时 section 高度归零、轨道随高度过渡自然收没。
5. 分组标签：小节标题——`text-xs` + `control-label` + `foreground` 文字色，同款缩进。
6. 图标：`size-4` 槽，展开转 90°（`data-[open=true]:rotate-90`）；过渡三件常驻不带 `data-[open]:` 前缀（属性恒在，前缀纯冗余；自定义图标节点无该属性也照样无害）。
7. 变体通道：已移除（用户定 2026-12-05，激活统一为 TOC 同款 marker + 品牌文字读法）；皮肤不再发 `data-variant`、不再有 `variant` prop。
8. 专属令牌：无（轨道色读共享 `--track`）。
9. 键盘提示车道：无（用户定 2026-12-11）——树列表在文档流中不设提示（显形律见 schemes/kbd.md 第 4 条；侧边栏等宿主不受影响）。
