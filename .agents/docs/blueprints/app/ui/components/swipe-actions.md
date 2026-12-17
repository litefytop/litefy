# SwipeActions 骨架（app/ui/components/swipe-actions.tsx）

做什么：行内操作滑动件——所有指针（触屏与鼠标）统一物理滑动：拖动行露出动作抽屉，快滑按速度定向，拖越提交点全滑提交——destructive 主动作块跃迁铺满整行后行体折叠收起。动作轨收起时 `inert` + `aria-hidden`，键盘与读屏走切换钮开合；内容层动作侧端点渲染滑动提示箭头（`ArrowLeft`，`direction=right` 镜像 `ArrowRight`，`aria-hidden`），开态与拖拽中隐藏。

## 组合

- [use-motion-preference](../utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

### 行为 / 状态

- 结构：根 `div[role="group"][data-direction][data-open][data-phase][data-disabled]`（`data-phase`: `"idle"` / `"entering"` / `"committing"` / `"collapsing"`）> 行体（方角轨道面，无圆角）> 动作轨（absolute 铺满行体；收起 `inert` + `aria-hidden`）内含次级语义钮（按浅深序绝对定位，`data-tone` 标语义）与 destructive 提交块（内含提交钮）> 内容层（children，承接拖拽，尾端含提示箭头）+ 键盘切换钮（视觉隐藏、聚焦显形胶囊）+ `sr-only` live region。
- Props：`primary?/info?/success?/warning?/destructive?: SwipeActionConfig`、`direction?: "left" | "right"`（默认 `"left"`，动作落行尾，箭头与偏移随 `data-direction` 镜像）、`height?`（默认 64）、`actionWidth?`（默认 80）、`snapBounce?`（默认 0.2）、`resistance?`（默认 0.55）、`collapseMs?`（默认 200）、`commitAt?`（默认 0.6）、`fullSwipe?`（默认 true；仅 destructive 存在时生效）、`disabled?`、`enter?`（默认 false；true 首帧停 `entering` 再长出）、`open?`、`onOpenChange?`、`onAction?`（任意动作按下回调）、`onCommit?`（destructive 折叠动作在行关合后回调）、`closeOnAction?`（默认 true）、`haptic?`（默认 true，仅 `pointerType === "touch"` 时 `navigator.vibrate(8)`）、`label?`（根 `aria-label`，默认 `"List item"`）、`toggleLabel?`、`className` / `style` 透传根；行体不用圆角，无圆角 prop。
- 拖拽全链（指针无关）：10px 迟滞确认横向拖（纵向让位滚动）、`setPointerCapture` 跟手、越界橡皮筋（`resistance`）、速度末四次采样 ≥ 110px/s 判 flick 定向、惯性投影过半定向、就绪态 `data-dragging`；松手越过提交点 → destructive 块跃迁 + 行面滑到全宽 → `data-phase="collapsing"` 折叠，计时到点回调 `onCommit` 与 `onSelect`。
- 键盘通路：切换钮——Enter / Space 开合、方向键开 / 关（随 `direction` 镜像）、Escape 关、开态 Delete / Backspace 提交 destructive；`aria-expanded` + `aria-controls` + `aria-keyshortcuts`；开合与就绪文案进 `aria-live="polite"`。
- 提示箭头：内容层动作侧端点渲染库自有箭头（`ArrowLeft` / `ArrowRight`），`aria-hidden`，随 `data-open` / `data-dragging` 隐藏；缓移动画走皮肤，减动效档静止。
- 减动效：`useMotionPreference().reduced` 时吸附 0.2s 缓动直达、跃迁与铺满直接置位。
- 位移动画为骨架自有 rAF 弹簧积分器（零依赖，x 通道独立），每帧经 ref 直写 transform，不进 React state；`height` / `actionWidth` / `collapseMs` 为内联几何变量；圆角走方案令牌。
- 外观交皮肤：语义配色、折叠过渡、胶囊、箭头样式全走 class，按 `data-tone` / `data-open` / `data-dragging` / `data-direction` 键控；骨架零样式 class。
- 槽位 API：导出 `SwipeActionTone = "primary" | "info" | "success" | "warning"`（destructive 是独立提交块）；`classNames.action` 为 string 或 `(tone: SwipeActionTone) => string | undefined`，皮肤先选 tone / disabled 默认类，再 resolve 并 `cn`；`actionContent` 为 string，同时用于次级动作与 destructive 提交钮。
- 根在 `entering` / `collapsing` 输出 `data-collapsed`；提示箭头在开态或禁用时输出 `data-hidden`，拖拽中由 `data-dragging` 隐藏。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：根输出 `data-disabled` / `aria-disabled`，受控 open 强制假；动作钮与切换钮原生 disabled，切换钮 `tabIndex=-1`，拖拽、提交、开合与键盘由 JS 阻断。
- 皮肤按 disabled 完整替换 row / action / block / commit / surface / toggle 类串，用禁用色与 `cursor-not-allowed`，移除正常色及 hover / active；不禁用指针事件，不用 `pointer-events-none`。