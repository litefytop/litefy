# Slider 骨架（app/ui/components/slider.tsx）

做什么：单值滑块，指针拖拽与键盘调节，支持横 / 纵两向；文本仅横向承载——横向 label 可选（`outside` 在轨道侧、`inside` 内嵌），纵向不渲染 label、只显 value（命名走 `aria-label`）；值文本常显、`hideValue` 隐藏。label 体系自带，不进 Field 公式。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 结构 / 槽位

- 导出 `Slider` 与基础件 `SliderRoot`（div）/ `SliderTrack`（div）/ `SliderFill`（div，`aria-hidden`）/ `SliderThumb`（`button[type=button]`，内含增量气泡 span）/ `SliderLabel`（`label`）/ `SliderValue`（`span`）。
- `classNames` / `styles`：`track / fill / thumb / label / value / bubble`。
- `labelPlacement: outside | inside`（默认 `outside`）控制标签与值结构位置（仅横向生效）：`inside` 时两者渲染进 `SliderTrack`，标签 `pointerdown` 阻止冒泡到轨道，点击仍由 `htmlFor` 聚焦 thumb；皮肤对 cell 变体固定传 `inside`。
- 根节点渲染序：横向 `outside` 为 `SliderLabel`（传 `label` 时）、`SliderTrack`（内含 `SliderFill` 与 `SliderThumb`）、`SliderValue`（未 `hideValue`），三者平级；纵向 `outside` 经列序翻转为值上轨下（label 不参与）；`inside` 时轨道内 label → fill → thumb → value；`SliderLabel` `htmlFor` 指向 thumb id；纵向不渲染 `SliderLabel`、不发 `aria-labelledby`。
- `SliderValue` 常显对齐值，`aria-hidden`，语义值由 `aria-valuenow` 承担。
- thumb id 取 `props.id ?? useId()`；横向传 `label` 时发 `aria-labelledby` 指向 label 节点，纵向或未传 `label` 用 `aria-label`（两者互斥）。
- 根透传 `data-variant`（外观钩子，骨架不解读）；方向只由 prop 与 thumb `aria-orientation` 表达，骨架不发方向标记。

### 行为 / 状态

- 默认 `min=0`、`max=100`、`step=1`、`defaultValue=0`、`orientation=horizontal`、`disabled=false`、`hideValue=false`；`value` 受控或内部状态。
- `hideValue` 开启时不渲染 `SliderValue`。
- `alignStep`：`(num - min) / step` 四舍五入乘回加 `min`，clamp 到 min / max，按 `step` 小数位 `toFixed` 消浮点误差。
- 百分比取当前值在 `[min,max]` 占比并 clamp 0–100；fill 与 thumb 位置为内联样式（纵向 fill 自底、thumb 按底部比例），再合并 `styles.fill` / `styles.thumb`。
- 拖拽会话共享机制，thumb 与轨道两条入口：记录起始值，`pointermove` / `pointerup` / `keydown` 挂 document 按 `pointerId` 过滤；拖拽中 Esc 恢复起始值并结束（指针可取消），焦点留 thumb；抬起释放捕获并解绑；`pointercancel` 按 Esc 路径恢复；卸载兜底解绑。
- thumb `pointerdown`：仅主键；`preventDefault` + `stopPropagation` + `setPointerCapture` 挂 thumb，显式聚焦 thumb。
- 轨道 `pointerdown`：非禁用时为会话入口——起始值记在按下跳值之前，`preventDefault` + `setPointerCapture` 挂轨道，按指针位置算值写入并聚焦 thumb；`inside` 时 label 已 `stopPropagation`。
- 增量气泡：thumb 内 `<span aria-hidden data-show>`，仅指针拖拽期间渲染增量文本（`当前值 − 起始值`，正数带 `+`，按步长小数位 `toFixed`；为 0 不渲染内容、不发 `data-show`）；键盘不弹；不在无障碍树。
- 键盘：←/↓ 减 `step`、→/↑ 加 `step`、PageUp / PageDown 加减 `step × max(1, round((max-min)/10/step))`、Home → min、End → max，命中即 `preventDefault`；禁用不响应。
- thumb：`role="slider"`、`aria-valuemin|max|now`、`aria-orientation`、`aria-disabled`，`tabIndex` 非禁用 0 / 禁用 -1 且带 `disabled`。
- 根禁用输出 `data-disabled` / `aria-disabled`，不挂 inert；thumb 原生 disabled、`tabIndex=-1`，值变更、轨道 / thumb pointerdown 与键盘由 JS 阻断；传 `name` 时输出隐藏 input。
- `classNames.track/fill/thumb/label/value` 为 `SlotClassName`，bubble 为 string；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 返回状态函数。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：皮肤完整替换 thumb / label / value 正常类串，track / fill 改用禁用色，保留几何并显式禁用色与 `cursor-not-allowed`。