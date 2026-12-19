# Chat 骨架（app/ui/components/chat.tsx）

做什么：AI 会话消息流——角色头像与名字、消息时间、消息内容块、状态（六态映射：queued / in_progress / incomplete 为等待，completed 为常态，failed / cancelled 为失败）、消息操作栏与提示词区；会话输入条属业务件，不在本库。

## 组合

- [button](./button.md) — 使用其 `Button`

## 步骤

1. Props：`chats: ChatMessage[]`（受控）、`roleConfig?: ChatRoleConfig`（角色名 → `{ name?, avatar? }`，键即消息 `role`）、`align?: "leftRight" | "leftAlign"`（默认 `"leftRight"`）、`mode?: "bubble" | "noBubble" | "userBubble"`（默认 `"bubble"`）、`hints?: string[]`、`onHintClick?: (hint: string) => void`、`onMessageCopy?` / `onMessageGoodFeedback?` / `onMessageBadFeedback?` / `onMessageReset?: (message: ChatMessage) => void`、`renderMessageContent?: (message: ChatMessage) => React.ReactNode`、`className` / `classNames`（`root` / `list` / `message` / `main` / `avatar` / `header` / `name` / `time` / `content` / `contentBubbleUser` / `contentBubbleAssistant` / `contentPlain` / `contentError` / `contentItem` / `actions` / `action` / `hints` / `hint` / `typing` / `typingDot` 槽）/ `style`，其余 `div` 属性透传。`ChatMessage`：`{ id, role, content?: string | ChatContentItem[], status?, time?: React.ReactNode }`。
2. 结构：根 `div[data-align][data-mode]` → `ul[role="log"][aria-live="polite"]` → 每条 `li[data-role][data-user][data-status]`（`data-user` 为用户判定出口）→ 头像槽（`roleConfig.avatar` 有则 `img`，无则角色名首字 `span`）→ 主列（头行槽 `header` 内依序名字槽 `name` + 时间槽 `time`，其后内容槽 + 操作栏槽）；尾部提示词区 `ul` + `hint` 槽按钮。内容默认渲染器按块迭代：`text` / `input_text` / `output_text` 文本段、`input_image` 图片、`input_file` 文件名块、`reasoning` 思考摘要块、`function_call` 调用名 + 参数块。
3. 时间：`message.time` 非空（非 `undefined` / `null` / 空串）时在名字行次位渲染 `time` 槽 `span`，空值不渲染该槽；`header` 行恒渲染包住名字。
4. 行为：等待态（`queued` / `in_progress` / `incomplete`）且无内容时渲染打字点（三枚 `span[data-typing]`，相位内联错开，容器与圆点走 `typing` / `typingDot` 槽）；内容块按 (mode, user) 选变体槽（`bubble+user` / `userBubble+user` → `contentBubbleUser`，`bubble+assistant` → `contentBubbleAssistant`，其余 → `contentPlain`），`failed` / `cancelled` 叠 `contentError`，经 `join` 并入 `content` 槽（骨架只 join 不 cn，皮肤供素串常量）；操作钮（复制 / 赞 / 踩 / 重置）复用 `Button`（内置图标走 `icon` 槽发射 `data-pure-icon`）；复制写剪贴板（`content` 拼接文本）后回调 `onMessageCopy`；赞 / 踩本地切换（`data-active`）并回调；重置仅回调；操作栏只在 `role !== "user"` 且 `status === "completed"` 时渲染；提示词点击回调 `onHintClick`。
5. 外观交给皮肤：气泡形态、布局镜像、打字点动画、失败染色全由皮肤按 `data-*` 表达；骨架零样式 class；图标用库内置。
6. 渲染隔离：消息行按消息对象引用 memo，流式更新只重渲变化的行，其余行与提示词区引用稳定。
7. 待定项：消息选区、消息编辑、Adapter 转换函数、`references` 引用块、滚动管理。