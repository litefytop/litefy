# MultiSelect 骨架（app/ui/components/multi-select.tsx）

- 职责：Popover + listbox 的多选控件：触发钮披露候选面板，面板内多选、即时提交；标签唯一形态为触发钮内浮动标签。

## 行为 / 状态

- 导出 `MultiSelect` 与类型 `MultiSelectOption`、`MultiSelectProps`；候选 `options` 项 `{ label, value, group?, disabled? }`；按 `group` 一次遍历分组并建立值到平铺索引的映射，分组、选中判断与选项索引保持 O(n)；分组头 `li role=presentation`，其后为该组选项；组头缩进语义由皮肤表达
- 面板：`role=listbox` + `aria-multiselectable` + `aria-label`；选项 `li role=option` + 稳定 id + roving tabindex（高亮项 0 其余 -1）+ `aria-selected` / `aria-disabled`；选中项尾部渲染 Check 图标（皮肤槽位）
- 键盘（面板聚焦）：`↑` / `↓` 移动高亮（环绕并跳过 `option.disabled`），`Enter` / `Space` 切换高亮项，`Escape` 关闭并归还焦点到触发钮；开启时焦点落到初亮选项（已选项，无则首项）；高亮随 `scrollIntoView(nearest)` 滚动
- 选择即提交（面板不关，继续多选）；`value` 受控 / `defaultValue` 非受控；`onChange(values)` 每次切换全量回调
- 面板宽度经 `placement.matchWidth` 锁触发器（y 轴锚定同宽车道）
- 触发钮缺省内容：`trigger` 自定义渲染优先；缺省渲染值文案 `valueText`（placeholder，已选非零时追加计数后缀 `(${count})`）；`label` 传入时缺省触发内容改为浮动标签对——`<span className={classNames.triggerLabel} data-float>`（展开或已选非零时 `data-float="up"` 上浮缩小，未选中时沉底当占位）+ `<span className={classNames.triggerValue} data-empty>`（空档时 `data-empty` 隐藏值文案让位）；自定义 `trigger` 时标签不进触发钮，行首整形由皮肤 `triggerLabel` / `triggerValue` 槽承担；触发钮输出 `aria-controls` 指向面板
- 字段 props：`description` / `validate` / `validateTrigger` / `fieldClassNames` / `name`，组装条件为 `description`、`validate` 任一传入（render-prop，触发钮经 Popover 接线 `id` / `aria-describedby` / `aria-invalid`；组装 Field 时 `label` 不传给 Field——标签已在触发钮内）；`name` 存在时渲染同名 hidden input（值为选中值逗号连接），值变化时于隐藏域派发 `change`（供 Field 重验），FormData 提交值为逗号连接字符串
- `classNames.triggerLabel` / `triggerValue` 为 string，其余 `content/list/option/check` 中 `option` / `check` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`）；option 与 check 均按 `itemDisabled = disabled || option.disabled` 用 `resolveSlotClassName` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 槽位：`classNames: content / list / group / option / check / triggerLabel / triggerValue`；`styles: list / option`
- 禁用遵循 `ui/schemes.md`「皮肤行为契约」第 1 条：整组 disabled 时 input / trigger 禁用，`setOpenState(true)` 被 JS 拒绝，toggle 同时检查组级与项级 disabled；皮肤完整替换 trigger 与 option 正常类串并移除 hover/active，check 改用禁用文字色，所有相关状态显式 `cursor-not-allowed`
- 图标通道：`checkNode` 覆盖选中项尾部 Check（缺省 `Check`，契约见 ui/components.md）
