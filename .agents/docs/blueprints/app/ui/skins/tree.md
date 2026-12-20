# Tree 皮肤（app/ui/skins/tree.tsx）

做什么：Tree 皮肤——骨架把层级深以内联 `--litefy-depth` 发布到行 / 枝 / 标签；`depthEval` 一次写成 `--litefy-mark: calc(spacing × 2 × (1 + depth))` 作为 marker 锚点，缩进与 wash / 轨道位置都从它推出；基数与步长读共享间距梯。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [tree](../components/tree.md) — 使用其 `Tree`、`TreeProps`

## 步骤

1. 缩进机制：算式只在 `depthEval`（`--litefy-mark`）定义一次，行与标签共用；缩进类 `indentClasses` 取 `ps-[calc(var(--litefy-mark)_+_var(--spacing)*2)]`；乘法之间不留空格，加法两侧留 `_+_` 保 `calc` 合法空白。
2. 行分三段写，模块作用域由 `cn` 拼成常量：
   - `rowBox`：`min-h-control` + 无圆角整行 + `indentClasses` + `pe-3`，`text-sm` + `font-field`，静置读宿主前景，`focus-visible:focus-ring`；节点标签截断；行挂 `isolate`；marker 走 `before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm`，位置 `before:left-(--litefy-mark)` 再 `before:ml-px` 偏 1px。
   - `rowWash`：`after:absolute after:inset-y-0 after:right-0 after:-z-10`，起点 `after:left-(--litefy-mark)` 再 `after:ml-0.5` 偏 2px——轨道线恒留在洗层左侧画布色上；洗层起点全层深统一。
   - 两个伪元素都不写 `bg-transparent` 基座（透明即初始值，删基座不丢伪元素）。
3. 触发钮与叶子行两套互动段：叶子行带 `data-active`，触发钮不发射该属性——激活样式只落叶子行。
   - 悬停单极书写：洗层与配对前景只挂非激活行（`not-data-[active=true]:hover:after:bg-accent`、`not-data-[active=true]:hover:text-accent-fg`）。
   - 激活：`data-[active=true]:text-primary-independent`、`data-[active=true]:before:bg-column`（marker 读 `--fill-column`，走 180deg 沿长轴；2px 骑 1px 轨；顶层行同样有 marker）。
   - 触发钮悬停无守卫：`hover:after:bg-accent`、`hover:text-accent-fg`。
   - 禁用行单独一串：`rowBox` + `cursor-not-allowed bg-disabled text-disabled-fg`，不挂洗层几何、悬停与激活；行内按钮保留原生 disabled，带 href 的禁用节点由 JS 阻止导航。
   - 状态切换走 `rowClassesByState` 与 `SlotState`：禁用 / 常规渲染期二选一（`resolveSlotClassName(…, { disabled })`）；激活 / 悬停 / 展开留属性选择器。
4. 分枝：承担展开过渡（`grid-template-rows` 过渡，`duration-md`）、折叠态（`[data-open=false]` 祖先转 `invisible`）与子树轨道：容器挂 `relative`，`before:absolute before:inset-y-0 before:w-px before:rounded-sm before:bg-track`，位置 `before:left-[calc(var(--spacing)*2*(2_+_var(--litefy-depth,0))_+_1px)]`；轨道读线状车道 `--track-line`（见 `schemes/elevation.md` 轨道车道第 2 条）；轨道只画在分枝容器上，折叠时随高度过渡收没。
5. 分组标签：`text-xs` + `font-label tracking-label case-label` + `foreground`，同款 `indentClasses` + `depthEval`。
6. 图标：底座常量 `treeIconBaseClasses`（`size-4` 槽 + `[&_svg]:size-full`），Tree 在其上叠 `data-[open=true]:rotate-90` 与过渡三件常驻不带 `data-[open]:` 前缀；`tree-list` 皮肤只复用底座不带旋转。
7. 可复用导出：`treeListBaseClasses`、`treeRowBoxClasses`、`treeItemRowClasses`、`treeDisabledRowClasses`、`treeRowClassesByState`、`treeLabelRowClasses`、`treeIconBaseClasses`、`treeLabelTextClasses` 由本皮肤导出供 `tree-list` 皮肤复用；行与分组槽的类串都从这些常量拼出。
8. 无变体通道（无 `data-variant` / `variant` prop）。
9. 专属令牌：无（轨道色读共享 `--track`）。
10. 键盘提示车道：无（树列表在文档流中不设提示，见 `schemes/kbd.md` 第 4 条）。