# ConversationItem 骨架（app/ui/components/conversation-item.tsx）

做什么：会话历史 / 可选中列表的单条目骨架——标题 + 可选时间 + 可选单行摘要 + 尾部操作槽，整条主区为原生按钮、`current` 标当前项，根为 `<li>` 供消费方放进 `<ul>`。边界：不做列表容器、不做选中状态管理、不做路由跳转、不自带操作图标。

## 步骤

### 行为 / 状态

1. 导出 `ConversationItem`、`ConversationItemProps`、`ConversationItemClassNames`、`ConversationItemStyles`。
2. 根为 `<li>`，透传 `React.ComponentProps<"li">`（`className` / `title` / `onSelect` 除外）；`className` 与 `classNames.root` 合并排在根槽末尾；`style` 与 `styles.root` 合并（`{ ...styles?.root, ...style }`）。
3. 主区为单个原生 `<button type="button">`（Enter / Space 原生激活），`onSelect` 挂在其 `onClick`；`disabled` 传原生 `disabled` 并由骨架写根 `data-disabled="true"`。
4. 当前项：根与主按钮都发 `data-current={current}`（`true` / `false`）；主按钮在 `current` 为真时发 `aria-current="true"`，为假时缺省。
5. 内容：`title` 必填，走 `title` 槽；`header` 槽同一行包住 `title` 与可选的 `time`；`description` 走摘要槽；`time` / `description` 为 `null` / `undefined` 时不渲染对应节点。
6. 尾部操作：`action` 非空时渲染为主按钮之后的兄弟 `<span>`（`action` 槽），与主按钮同处根网格一格内；主按钮与 `action` 是兄弟关系，禁止嵌套交互件。`disabled` 只阻断主按钮与 `onSelect`，`action` 内的控件由消费方自行同步禁用。
7. 槽位：`classNames.root / trigger / header / title / time / description / action`；`styles.root / trigger / header / title / time / description / action`。
8. data 属性：根 `data-current` / `data-disabled`；主按钮 `data-current`。

### 不做

- 列表容器与当前项状态管理（选中哪条归消费方）
- 链接模式（`href` / `<a>` 渲染）
- 头像 / 媒体列、徽标、未读计数、分组
- 操作按钮的图标与文案（由消费方经 `action` 传入）