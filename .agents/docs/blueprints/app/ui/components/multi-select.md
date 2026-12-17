# MultiSelect 骨架（app/ui/components/multi-select.tsx）

做什么：Popover + listbox 多选控件：触发钮披露候选面板，面板内多选、即时提交；标签唯一形态为 Field 内 absolute 浮层，空态文案只由 `label` 承担（不接受 `placeholder`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [field](./field.md) — 使用其 `Field`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`

## 步骤

### 行为 / 状态

- 导出 `MultiSelect` 与类型 `MultiSelectOption`、`MultiSelectProps`；候选 `options` 项 `{ label, value, group?, disabled? }`；按 `group` 一次遍历分组并建立值到平铺索引的映射（O(n)）；分组头 `li role=presentation`，其后为该组选项；组头缩进语义由皮肤表达。
- 面板：`role=listbox` + `aria-multiselectable` + `aria-label`（取字符串 `label`，无则 undefined）；选项 `li role=option` + 稳定 id + roving tabindex（高亮项 0 其余 -1）+ `aria-selected` / `aria-disabled`；选中项尾部渲染 Check 图标（皮肤槽位）。
- 键盘（面板聚焦）：`↑` / `↓` 移高亮（环绕跳过 `option.disabled`），`Enter` / `Space` 切换高亮项，`Escape` 关闭并归还焦点到触发钮；开启时焦点落初亮选项（已选项，无则首项）；高亮随 `scrollIntoView(nearest)` 滚动。
- 选择即提交（面板不关，继续多选）；`value` 受控 / `defaultValue` 非受控；`onChange(values)` 每次切换全量回调。
- 面板宽度经 `placement.matchWidth` 锁触发器（y 轴锚定同宽车道）。
- 触发钮缺省内容：`trigger` 自定义优先；缺省渲染 `triggerValue`——未选为空串（`data-empty`，空态由沉底标签承担），已选非零为 `${count} selected`；`label` 作为 `Field.label` 浮层（在触发 button 之前），悬浮由 Field `data-float` 判定；触发钮 `aria-controls` 指向面板，`aria-label` 取字符串 `label`，非字符串回退 `props["aria-label"]`。
- 字段 props：`label` / `description` 归控件，`invalid` / `error` 由 `FormField` 经 `{...field}` 注入；`id` 由 `useFieldIds` 算——label `htmlFor`、控件 `id`、`aria-describedby`（error → alertId，description → hintId）同一根；`fieldClassNames` 覆盖壳槽位。
- `classNames.triggerLabel` / `triggerValue` 为 string；`option` / `check` 为 `SlotClassName`，按 `itemDisabled = disabled || option.disabled` 用 `resolveSlotClassName` 解析；`mergeStateSlots` 规则同全库。
- 面板列表下方固定键盘提示 footer（`aria-hidden`）：键帽 `↑` `↓` 配 "Move"、`↵` "Toggle"、`esc` "Close"，键帽节点发 `data-hint-key`；外观归皮肤 `footer` / `hint` / `hintKey` 槽（提示串由皮肤自答）。
- 槽位：`classNames: content / list / group / option / check / triggerLabel / triggerValue / footer / hint / hintKey`；`styles: list / option`。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：整组 disabled 时 input / trigger 禁用，`setOpenState(true)` 被 JS 拒绝，toggle 检查组级与项级 disabled；皮肤完整替换 trigger 与 option 正常类串并移除 hover / active，check 改用禁用文字色，相关状态显式 `cursor-not-allowed`。
- 图标通道：`checkNode` 覆盖选中项尾部 Check（缺省 `Check`，契约见 `ui/components.md`）。