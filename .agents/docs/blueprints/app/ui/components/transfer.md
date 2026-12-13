# Transfer 骨架（app/ui/components/transfer.tsx）

做什么：左右双面板的穿梭选择，带全选、选中计数与批量移动。

## 组合

- [button](./button.md) — 使用其 `Button`
- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`
- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`、`SlotState`

## 步骤

### 行为 / 状态

- `dataSource` 项 `{ label, value, disabled? }`；按 `value` 集合拆成左侧（未选）与右侧（已选），两侧都保持 `dataSource` 原顺序
- 值双模：`value` 受控，或 `defaultValue`（默认 `[]`）非受控；`onChange(next)` 两种模式都回调
- 两侧各自维护勾选集合（内部非受控），移动后清空对应侧勾选
- 右移：原已选 + 左侧勾选项按 `dataSource` 顺序重建；左移：从值中剔除右侧勾选项
- 面板：标题（`titles` 的 ReactNode 直渲，无包装节点；缺省标题由皮肤提供）+ 计数 `勾选数/总数` 紧跟标题之后（同一行、不再两端对齐）+ 列表；列表为空渲染 `p` 文案 "No data"
- 全选：头行首部一个 `Checkbox`（`selectAllLabel` 作可访问名，缺省 "Select all"），三态——该面板全部可选项已勾为选中、部分勾选为半选（`indeterminate`）、全不选为未选；开启时把该面板全部**未禁用**项写入勾选集合、关闭时清空该侧勾选；面板无未禁用项时自身原生禁用。全选不改动 `value`，只改勾选集合
- 移动按钮收进各面板 header 右端：来源面板放右移钮（`moveRightLabel`），目标面板放左移钮（`moveLeftLabel`）；不设独立的中间动作列（用户定 2026-12-05，省横向空间）
- 项为 `Checkbox`：`checked` 取自勾选集合，`disabled` 透传项配置，内容走 `renderItem(item)`，缺省 `label`
- 动作钮复用 headless `Button` 原子骨架（`app/ui/components/button.tsx`，不消费 `data-variant`、不跑 skins 层 `pickVariant`）：`type="button"`、`data-variant="text"`（仅语义标记，样式通道在皮肤 `move` 槽）、`aria-label` 取 `moveRightLabel` / `moveLeftLabel`（缺省 "Move right" / "Move left"），对应侧无勾选时 `disabled`；图标 `ArrowRight` / `ArrowLeft` 走 `icon` 槽并带 `aria-hidden`，纯图标态发 `data-pure-icon`；`showMoveLabels`（默认 `false`）开启时把两个 label 渲为可见 children（图标 + 文字，纯图标态自动退出），关闭时 label 仅作 aria-label
- 槽位：`classNames: panel / header / head / selectAll / count / body / empty / move` 与 `item`（`CheckboxClassNames`）；`head` 是包住全选框、标题与计数的行首容器，`selectAll` 落全选框的 Checkbox 槽（同 `item` 可接受 `(state: SlotState) => CheckboxClassNames`，状态是该面板是否已无可选项）；`styles: panel / header / body`，`item` 落到 Checkbox label；原 `actions` 槽位随中间列移除
- `classNames.item` 另接受 `(state: SlotState) => CheckboxClassNames`，按项 `disabled` 求值；`classNames.move` 为 `SlotClassName`，用 `resolveSlotClassName` 按移动按钮禁用态解析；move 的 `mergeStateSlots` 对 string/string 静态 `cn`，含 function 时按同一状态求值后 `cn`，item 用 `mergeSlots`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：项禁用透传 Checkbox 原生 disabled；右移钮在左侧无勾选时禁用，左移钮在右侧无勾选时禁用。皮肤逐项完整替换 Checkbox 类串，移动钮按禁用态在皮肤 `move` 槽完整替换 text 类串（可用 `buttonVariants.text` → `cursor-pointer`，禁用 `buttonVariants.disabledText` → `text-disabled-foreground` + `cursor-not-allowed`、仅前景变淡），不依赖 headless 层的 variant 通道（用户定 2026-12-05 纠正）
