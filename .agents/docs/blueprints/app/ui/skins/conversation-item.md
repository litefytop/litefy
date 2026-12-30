# ConversationItem 皮肤（app/ui/skins/conversation-item.tsx）

做什么：ConversationItem 皮肤——根单格 grid 叠放主按钮与尾部操作槽；主按钮按状态选串：常态悬停 accent 成对、当前项 `text-primary-independent` + 起始侧 `bg-column` 竖条（阅读面激活，不铺背景）、禁用整串替换为 `bg-disabled text-disabled-fg cursor-not-allowed`；焦点 `focus-visible:focus-ring`。

## 组合

- [conversation-item](../components/conversation-item.md) — 使用其 `ConversationItem`、`ConversationItemProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 根 `root` 槽：`grid min-w-0`；`className` 经 `cn(rootClasses, rootOverride, className)` 并入根槽（`classNames.root` 覆盖排在 `className` 之前）。
2. 主按钮共用底座 `col-start-1 row-start-1 relative flex min-w-0 flex-col gap-y-0.5 rounded-md py-snug ps-3 pe-10 text-left text-foreground before:absolute before:inset-y-1 before:start-1 before:w-0.5 before:rounded-sm`：与 `action` 同占根网格一格、`py-snug` 撑到控件高、`pe-10` 为尾部操作槽预留 40px 道，`before:` 伪元素画起始侧竖条（长度取 inset-y-1 内缩，四角随方案圆角阶梯）。竖条内收在 `start-1` 而非贴死条目边（用户定 2026-12-30，原 `left-0`）：会话列表贴边进侧栏（条目顶到屏幕边）时竖条与边缘之间保留底色间隙，不与窗框/滚动边缘融为一体；竖条落在 `ps-3` 内距道内不压文字；用逻辑 `start` 不用物理 `left`，RTL 不贴错边。
3. 三态类串由皮肤按 `disabled` / `current` 选一（每条独立成串，不写排除式门控）：
   - 常态：底座 + `cursor-pointer motion-frame focus-visible:focus-ring` + `hover:bg-accent hover:text-accent-fg`（成对书写）。
   - 当前项：底座 + `cursor-pointer motion-frame focus-visible:focus-ring` + `text-primary-independent before:bg-column`（品牌文字 + 竖条，不铺包裹底，不吃悬停底色）。
   - 禁用：底座 + `cursor-not-allowed bg-disabled text-disabled-fg`（无悬停 / 焦点 / 当前态）。
4. `header` 槽：`flex min-w-0 items-baseline justify-between gap-x-2`；`title` 槽：`min-w-0 truncate text-sm leading-5 font-field`；`time` 槽：`shrink-0 whitespace-nowrap text-xs leading-4 typo-secondary tabular-nums`；`description` 槽：`min-w-0 truncate text-xs leading-4 typo-secondary`（单行省略；全文在打开的会话内容里可见）。
5. `action` 槽：`col-start-1 row-start-1 inline-flex shrink-0 items-center justify-self-end self-center me-1`（与主按钮同格，靠右居中叠放；主按钮 `pe-10` 留位不压字）。
6. 专属令牌：无。