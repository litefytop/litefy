# Collapse Group 骨架（app/ui/components/collapse-group.tsx）

做什么：折叠面板组派生组件，数据驱动多开 / 手风琴互斥；复用 `./collapse` 的 `CollapseRoot` 与 `Collapse`。（原 Accordion 改名，用户定 2026-12-04：`CollapseGroup` 为组的本名，手风琴是行为模式——`accordion` 属性开启，默认多开。）

## 组合

- [collapse](./collapse.md) — 使用其 `Collapse`、`CollapseRoot`、`CollapseProps`、`CollapseRootProps`

## 步骤

### 行为 / 状态

- 导出 `CollapseGroup`；`items` 配置（`CollapseItemConfig`：`itemKey` + `panel`，继承除 `children / open / onOpenChange / itemKey` 外的 `Collapse` 属性），内部以 `string[]` 维护激活键
- 默认多开：各项独立展开；`accordion=true` 手风琴互斥，点击已开项收起、允许全部关闭
- 多开 `onKeyChange(values: string[])`；手风琴 `onKeyChange(key: string | undefined)`，全部收起传 `undefined`（不发空串）
- 受控 `activeKeys`（多开 `string[]`，手风琴 `string | undefined`）；非受控 `defaultActiveKeys`（类型随模式）
- `common` 提供缺省 `className / classNames / styles / icon`，item 级配置优先；`direction` 提供组级展开方向，item 级 `direction` 覆盖
- 容器为 `CollapseRoot`，每项渲染 `Collapse`，激活键经 `open` 注入
- `disabled` 禁用整组，item 级 `disabled` 禁用单项；任一禁用均保持当前展开状态、禁止切换且不触发 `onKeyChange`
- 整组禁用时根节点输出 `aria-disabled="true"` 与 `data-disabled`；单项禁用只落在对应 `Collapse`，整组根不标记禁用
