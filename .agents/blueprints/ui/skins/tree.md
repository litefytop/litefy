# Tree 皮肤（app/ui/skins/tree.tsx）

1. 缩进机制：骨架把层级深以内联 `--litefy-depth` 发布到行 / 枝 / 标签，缩进在该载体上合成（`--litefy-indent: calc(lg + sm × depth)`）——复合值若只声明在根会冻结在 0 层；基数与步长读共享间距梯（运行期值、类表达不了——机制属性已注明）。
2. 行：`min-h-control` 命中 + 无圆角整行 + `ps-(--litefy-indent)` 起缩进 + `pe-3` 收口，`text-sm` + `font-field`，静置读宿主前景，hover 吃 `accent` 背景档并写其配对前景 `accent-foreground`，`focus-visible:focus-ring` 焦点环（触发钮与链接行同享）；节点标签截断。激活行（`data-[active=true]`）背景走 `accent`、文字走配对前景 `accent-foreground`（用户定 2026-12-04：选中行同样吃悬停档底，只保留一个选中信号——行首色块），色块走 `primary` 不随激活换色。全部结构与配色都写在皮肤 class 串里：缩进机制 `depthEval`（`--litefy-indent`）与 `ps-(--litefy-indent)` 直接落行，`::before` 色块几何用 `before:absolute before:inset-y-2 before:w-1 before:rounded-pill` + `before:start-(--litefy-indent) before:-ms-2` 原子类表达，激活色 `data-[active=true]:before:bg-primary` 同串；不再有 `tree-item` utility（用户定 2026-12-03，单组件角色回组件）。
3. 分枝：`grid-template-rows` 过渡展开（`duration-md`）；折叠态（`[data-open=false]_&`）转 `invisible` 保几何；枝线 `before:` 1px 竖线、颜色走 `border` 令牌，挂在缩进位；激活行在行首 `::before`（挂在 `indent - sm×2`）显示 `primary` 色块——宽 `spacing`、上下各留 `sm×2`、圆角走 `pill`，非激活态该色块背景透明；分枝引导线（branch `before:bg-border`）挂 `z-10`，从激活行上方穿过不被告遮挡；禁用行按 `aria-[disabled=true]` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active；行内按钮保留原生 disabled，带 href 的禁用节点必须由 JavaScript 阻止导航。
4. 分组标签：小节标题——`text-xs` + `control-label` + `foreground` 文字色，同款缩进。
5. 图标：`size-4` 槽，展开转 90°（`data-[open=true]`，`duration-md`）。
6. 专属令牌：无。
