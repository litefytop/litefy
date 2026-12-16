# demo 格式（app/demos/<name>/）

1. 文件名即 `<ComponentPreview name>` 的取值：`basic.tsx` 主示例；变体与二元结构属性按尺度分档（第 3 条）；禁用态固定使用 `disabled.tsx`，其他开关属性拆出的 demo 以属性命名
2. demo 组件一律默认导出，组件名统一叫 `Demo`（`export default function Demo()`），靠文件名区分

## 容器

1. 内容居中；舞台全断点统一 `aspect-[4/3]` 定窗（与源码页 / 安装卡同尺寸，机制见 `.agents/docs/blueprints/app/components/component-preview.md` 蓝图），demo 以普通组件直接渲染在文档流里，不做档位预览——响应式验证由开发者缩放浏览器窗口完成
2. `overflow: auto` + `min-width/min-height: 0`，避免布局抖动
3. demo 内部无需 div 包裹，直接展示组件

## 内容

1. **一组件一 basic（默认）**：AI 默认只写一个 `basic.tsx`；实现了禁用态的交互组件按内容规则第 3 条配 `disabled.tsx`。其他确需多个 demo（不同形态、不同输入面分开演示等）必须由开发者显式说明后才加，避免规则被滥用；未经开发者说明不得自行拆出第二个 demo 文件。
2. 变体按组件尺度分档（用户定 2026-12-04，详见 `.agents/skills/docs-writing/references/doc-format.md` 第 1 条）：控件档组件所有外观共用一个 `variants.tsx` 枚举；容器组件每个变体单独 demo、单实例（如 `collapse/borderless.tsx`），默认形态归 basic；二元结构属性（direction、orientation、indicator 一类同一实例拨一个开关的）与变体同律——单实例只演示目标值，缺省形态归 basic，不在 demo 里重复出现（用户定 2026-12-10，一页 2 格左右对照取消）；派生组不重复配变体 demo。
3. 禁用态只渲染一个禁用实例，不与可用态对比，也不堆叠多个实例对比展开与收起状态；条目级禁用组件整组禁用，有组级 `disabled` 时传组级 prop，细则见 `.agents/skills/ui-docs/references/demo-conventions.md` 第 2 条
4. 受控演示不配文字说明——「Selected: …」/「Hidden: none」/「Container width: …px」这类回显段落一律不写，控件自身的状态呈现即反馈；回显不再需要驱动状态时，连 state 一起省掉
5. 容器结构收敛：一层能解决的不套两层；组件直挂 `className` / `style` 能表达的不再包 wrapper div；demo 根容器 `flex flex-col` 组织，内容居中用 `items-center` / `mx-auto`，不靠默认拉伸
6. demo 文案一律英文，以组件默认值为准，不写中文——文档站界面是中文，但 demo 展示组件正本形态
7. demo 尺寸收敛：内容不滚动就能表达的，不放大容器、不堆叠列表凑体量；容器大小与功能无关时取小尺寸——示例墙按原尺寸渲染预览，demo 越小预览越清晰
