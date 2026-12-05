# Tree 皮肤（app/ui/skins/tree.tsx）

1. 缩进机制：骨架把层级深以内联 `--litefy-depth` 发布到行 / 枝 / 标签，缩进在该载体上合成（`--litefy-indent: calc(lg + sm × depth)`）——复合值若只声明在根会冻结在 0 层；基数与步长读共享间距梯（运行期值、类表达不了——机制属性已注明）。
2. 行：`min-h-control` 命中 + 无圆角整行 + `ps-(--litefy-indent)` 起缩进 + `pe-3` 收口，`text-sm` + `font-field`，静置读宿主前景，hover 吃 `accent` 背景档并写其配对前景 `accent-foreground`，`focus-visible:focus-ring` 焦点环（触发钮与链接行同享）；节点标签截断。激活呈现与 TOC 统一的「marker + 品牌文字」读法（用户定 2026-12-05）：激活行（`data-[active=true]`）不铺包裹底，文字转 `data-[active=true]:text-primary`（primary 深色档，亮暗档画布可读）；激活行不挂 hover 底（`data-[active=true]:hover:bg-transparent`）且文字钉在品牌色（`data-[active=true]:hover:text-primary`，属性选择器特异度高于通用 `hover:`，accent 洗底与前景漂移都不发生）。行首 marker 走 `before:` 几何（`before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm before:bg-transparent`），位置 `before:left-[calc(var(--litefy-indent)_-_var(--spacing)_*_2_-_1px)]` 贴在父分枝引导线上（父枝线位于 `indent(深度−1)`，即自身缩进 − 2 步距，−1px 盖住 1px 线宽），激活行点亮 `data-[active=true]:before:bg-primary`（primary 深色档，不再限定 `[role=group]` 内层——顶层行同样有 marker，文字色即品牌色，与 TOC 条首竖条同律）。触发钮（折叠行）不带 `data-active`，不参与激活。全部结构与配色都写在皮肤 class 串里：缩进机制 `depthEval`（`--litefy-indent`）与 `ps-(--litefy-indent)` 直接落行；不再有 `tree-item` utility（用户定 2026-12-03，单组件角色回组件）。
3. 分枝：`grid-template-rows` 过渡展开（`duration-md`）；折叠态（`[data-open=false]_&`）转 `invisible` 保几何；枝线 `before:` 1px 竖线、颜色走 `muted`（用户定 2026-12-05 晚：轨道族一律 `muted`，枝线并入轨道族）；不挂 `z-10`——线沉到行底，hover 洗底把穿越段盖住，静置行透明、线连续可辨；挂在缩进位；禁用行按 `aria-[disabled=true]` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active；行内按钮保留原生 disabled，带 href 的禁用节点必须由 JavaScript 阻止导航。
4. 分组标签：小节标题——`text-xs` + `control-label` + `foreground` 文字色，同款缩进。
5. 图标：`size-4` 槽，展开转 90°（`data-[open=true]`，`duration-md`）。
6. 变体通道：已移除（用户定 2026-12-05，激活统一为 TOC 同款 marker + 品牌文字读法）；皮肤不再发 `data-variant`、不再有 `variant` prop。
7. 专属令牌：无。
