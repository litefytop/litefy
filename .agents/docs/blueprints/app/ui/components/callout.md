# Callout 骨架（app/ui/components/callout.tsx）

做什么：Callout 骨架——类型字形、类型标题、正文；零外观（类串全经槽位注入），无交互态。

## 步骤

1. 定位：块级语义提示的三段容器——类型字形、类型标题、正文；零外观（类串全经槽位注入），无交互态。
2. 组合：根 `div`（`role` 缺省 `note`，可改 `alert` / `status`；其余原生属性透传）→ 图标盒 `span`（`aria-hidden`；缺省字形随变体取 `CircleInfo` / `CircleCheck` / `TriangleAlert` / `CircleAlert`，`iconNode` 整位替换）→ 文本列 `div`（`content` 槽）→ 类型标题 `p`（`label` 槽；缺省英文类型词 Info / Success / Warning / Destructive，`label={null}` 时整行不渲染）→ 正文 `div`（`body` 槽，渲染 `children`）。
3. 变体：`data-variant` 收 `info` / `success` / `warning` / `destructive`，缺省 `info`；越界值先归一到 `info` 再输出，字形与标题随归一结果。
4. 槽位：`classNames` / `styles` 四槽 `{ icon; content; label; body }`（图标盒 / 文本列 / 标题 / 正文）；`className` / `style` 落根。
5. 字形来源：直引 `icon-circle-info` / `icon-circle-check` / `icon-triangle-alert` / `icon-circle-alert` 四个逐字形文件，不经 `icons` 映射（见 `.agents/skills/ui-source/references/icon-contract.md` 第 2 条）。
6. 无障碍：根持角色（缺省 `note`），字形 `aria-hidden`，标题是普通段落文字、不占标题层级。
