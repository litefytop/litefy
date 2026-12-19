# Collapse 骨架（app/ui/components/collapse.tsx）

做什么：单体折叠面板展开 / 收起骨架。

## 步骤

### 行为 / 状态

- 导出四个部分：`CollapseRoot`（纯容器 div）、`CollapseTrigger`（`type="button"`，输出 `aria-expanded`）、`CollapsePanel`（`section`，输出 `data-open`）、组合 `Collapse`。
- `CollapsePanel` 以 `grid-template-rows: 1fr / 0fr` 切换展开收起；裁剪内衬（`overflow: hidden; minHeight: 0`）是骨架自有元素且不挂槽位——padding / 边框必须挂 `body` 槽的内层内容 div（挂裁剪层会顶住 0fr，收起残留 padding 高度）；槽位 `panel / body`。
- `Collapse`：`open` 受控或 `defaultOpen`（默认 false）非受控，回调 `onOpenChange(next)`；`label` / `icon` 可传函数按 `open` 渲染；icon 缺省 `ChevronDown`（`data-open` + `aria-hidden`）。
- 自动生成 `collapse-trigger-` / `collapse-panel-` 前缀 id（`itemKey` 可覆盖），trigger `aria-controls` 与 panel `aria-labelledby` 关联。
- `direction`（默认 `"down"`）面板在触发器下方展开；`"up"` 时面板在 `<summary>` 之前渲染（向上展开），分隔边方向由皮肤随方向切换；根输出 `data-direction`。
- `reverse`（默认 `false`）：为真时面板先于触发器渲染，收起时面板高度为零、触发器紧接前序内容，展开时面板在原位撑开并把触发器推到下方，保持表单 / 内容区连续；根输出 `data-reverse`。触发器内部始终按 label、icon 顺序渲染。
- `disabled` 保持当前展开状态，原生禁用 trigger 并阻止切换与 `onOpenChange`；根输出 `aria-disabled="true"` 与 `data-disabled`，面板内容仍可交互。

### 关联

- 面板组派生（多开 / 手风琴互斥）见 `components/collapse-group.md`；原生 details 平行件见 `components/disclosure.md`。