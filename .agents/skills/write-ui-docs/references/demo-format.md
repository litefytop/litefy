# demo 格式（app/demos/<name>/）

1. 文件名即 `<ComponentPreview name>` 取值：`basic.tsx` 主示例；变体与二元结构属性按尺度分档（第 3 条）；禁用态固定 `disabled.tsx`，其他开关属性拆出的 demo 以属性命名。
2. demo 组件一律默认导出，组件名统一 `Demo`（`export default function Demo()`），靠文件名区分。

## 容器

1. 默认 `inline` 舞台：内容居中、全断点统一 `aspect-[4/3]` 定窗（与源码页 / 安装卡同尺寸，见 `blueprints/app/components/component-preview.md`），demo 作为普通组件直接渲染在文档流里，不做档位预览——响应式验证由开发者缩放浏览器窗口完成。
2. 整页级组合（查询工具栏 + 表格 + 分页、设置页这类多分区成品）挂 `stage="page"`：舞台占满正文栏、高度随内容；demo 根 `mx-auto flex w-full max-w-4xl flex-col gap-4`，自带头行（标题 + 一行说明）与完整页内分区，不套卡片边框。单件与控件 demo 不选 page 档。
3. `overflow: auto` + `min-width/min-height: 0`，避免布局抖动。
4. demo 内部无需 div 包裹，直接展示组件。单件 demo 不为了凑密度加标题说明——页头只属于 page 档整页组合。

## 内容

1. **一组件一 basic（默认）**：AI 默认只写一个 `basic.tsx`；实现禁用态的交互组件按第 3 条配 `disabled.tsx`。其他多 demo 需开发者显式说明后才加；未经说明不得自行拆第二个 demo 文件。
2. 变体按组件尺度分档（详见 `write-docs/references/doc-format.md` 第 1 条）：控件档所有外观共用一个 `variants.tsx`；容器组件每个变体单独 demo、单实例（如 `collapse/borderless.tsx`），默认形态归 basic；二元结构属性（direction、orientation、indicator 等同一实例一个开关）同律——单实例只演示目标值，缺省归 basic，不做 2 格左右对照；派生组不重复配变体 demo。
3. 禁用态只渲染一个禁用实例，不与可用态对比，不堆叠多个实例对比展开 / 收起；条目级禁用组件整组禁用，有组级 `disabled` 传组级 prop（细则见 `demo-conventions.md` 第 2 条）。
4. 受控演示不配文字说明——「Selected: …」/「Hidden: none」/「Container width: …px」回显段一律不写，控件状态呈现即反馈；回显不再需要驱动状态时，连 state 一起省。
5. 容器结构收敛：一层能解决的不套两层；组件直挂 `className` / `style` 能表达的不再包 wrapper div；demo 根容器 `flex flex-col`，内容居中用 `items-center` / `mx-auto`，不靠默认拉伸。
6. demo 文案一律英文，以组件默认值为准，不写中文。
7. demo 尺寸收敛：内容不滚动就能表达的不放大容器、不堆叠列表凑体量；容器大小与功能无关时取小尺寸——示例墙按原尺寸渲染预览，demo 越小预览越清晰。