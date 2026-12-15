# Segment 骨架（app/ui/components/segment.tsx）

做什么：分段选择的原子件，`role="radio"` 的按钮部件，供 `SegmentGroup` 组装；组本体 `SegmentGroup` 也住在本文件（用户定 2026-12-15：一个文件一个文档）。

## 步骤

### 行为 / 状态

- 导出 `Segment`：`button` + `role="radio"`，输出 `aria-checked`；`checked` 必须由外部提供，自身零状态
- `style` 与 `attrs` 透传是运行期逐项值的通道（内联自定义属性 / data-* 锚定），骨架零外观不改
- 槽位：无

### SegmentGroup（同文件）

- 导出 `SegmentGroup` 与 `SegmentOptionConfig`；`SegmentOptionConfig` 为 `{ label, value, disabled?, className?, style?, attrs? }`——`style` 与 `attrs` 是运行期逐项值的通道（内联自定义属性 / data-* 锚定），逐项渲染 `Segment`
- 容器 `role="radiogroup"`，剩余 props 透传（含 `aria-label`）；组值 `value` 受控 / `defaultValue` 非受控；点选同值直接返回（不回调），否则非受控落状态并 `onValueChange`
- roving tabindex：选中且未禁用项为 0；无有效选中时首个未禁用项为 0；其余 -1
- 键盘在容器 `onKeyDown` 统一处理：在未禁用项间循环，`ArrowRight|ArrowDown` 前进、`ArrowLeft|ArrowUp` 后退、`Home|End` 跳首尾；`preventDefault` 后聚焦并立即选中
- `disabled` 组级与项级取或并透传按钮原生 disabled；单项 className 取 `option.className ?? itemClassName`
