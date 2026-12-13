# Picker 骨架（app/ui/components/picker.tsx）

做什么：输入框 + 浮层的选择器基座：值/开关双模，二者以锚点关联并各自暴露槽位。

## 组合

- [field](./field.md) — 使用其 `Field`
- [floating-position](../utils/floating-position.md) — 使用其 `useFloatingPosition`、`useMergedPanelRef`
- [use-floating-panel](../utils/use-floating-panel.md) — 使用其 `useFloatingPanel`

## 步骤

### 行为 / 状态

- 导出 `PickerRoot`（`div`，写 `data-anchor-name`）、`PickerInput`（`input role="combobox"`，`id` 缺省 `useId`，`aria-expanded` 缺省 `false`，`aria-controls` 可传）、`PickerContent`（`div popover="manual" tabIndex=-1 role="dialog"`，锚定属性 bottom/center/gap 4）
- `Picker` 外壳即 headless `Field`（字段框与浮动标签归 Field 掌握，用户定 2026-12-12）：根 `<div>` 由 Field 渲染并承载 `data-anchor-name`，`label` 走 Field 的 `label`，`filled` 由 `value.length > 0` 派生，`invalid` 由传入的 `aria-invalid`（布尔或 `"true"`）映射，禁用/无效态 `data-disabled` / `data-invalid` 落在根上
- `leading` 前缀槽进 Field `prefix`：有前缀时 Field 的浮动标签恒浮起——**要空态文案靠 label 落值线的场景不得给前缀**；`trailing` 进 Field `suffix`，与标签落位互不干扰
- `label` 为字符串时同步写输入框 `aria-label`；**不透传 placeholder 作为空态**（空态文案归 `label`）
- **浮层宽度契约**：`PickerContent.matchWidth` / `Picker.matchPanelWidth` 默认 `true`，仅此时写 `data-float-match-width="true"`，由 `useFloatingPosition` 把面板宽度锁成锚点宽度（下拉列表需要）。传 `false` 时完全不写该属性，面板由自身 `classNames.popover` 决定宽度——**日历一类自有尺寸的面板必须传 `false`**：top layer 的 popover 不应被字段宽度压缩，窄列表头尤其如此。默认 `true` 保证现有 `Select` / `Combobox` 行为不变
- `Picker` 组合三者：`anchorName` 由 useId 清洗为 `--picker-{uid}`；根节点带 `data-open`；`value`/`defaultValue=""` 与 `open`/`defaultOpen=false` 均双模；`disabled` 组级禁用——输入框原生禁用、根输出 `data-disabled` / `aria-disabled`、open 强制为 `false` 且 `handleOpenChange` 拒绝置真，浮层从源头不可达，不挂 inert
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：皮肤完整替换输入框正常类串，保留字段组结构并显式禁用色与 `cursor-not-allowed`
- 输入框：`aria-expanded={open}` 恒为布尔、`aria-controls` 指向面板 id、有 trailing 时带 `data-trailing`；点击先走外部 `onClick`，未被 `preventDefault` 才切换开关
- 输入框键盘：先走外部 `onKeyDown`，被拦截则返回；Escape 关闭，关闭态 ArrowDown 打开（开启时不处理）
- 输入变更：非受控写内部值，始终 `onValueChange`；值不由组件归一化或回写
- 面板：Escape 拦截默认并关闭；`useFloatingPanel` 以 `restoreFocus` 恢复焦点并处理外部点击，`useFloatingPosition` 随滚动/尺寸重定位；`panelRef` 可外传
- 槽位：`classNames.label/input/leading/trailing/popover`；`styles.input/leading/trailing/popover`（根 `className`/`style` 直通）
