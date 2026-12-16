# Ellipsis 皮肤（app/ui/skins/ellipsis.tsx）

做什么：Ellipsis 皮肤——单行省略的文字放不下时让位给「查看全文/展开全文」文字钮；popover 模式浮层正文保留换行、可断长词、超出滚动、可选中复制，inline 模式收起态单行省略、展开态保留换行可断长词。

## 组合

- [button](./button.md) — 使用其 `buttonTextFaceClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [ellipsis](../components/ellipsis.md) — 使用其 `Ellipsis`、`EllipsisClassNames`、`EllipsisProps`

## 步骤

1. 导出 `ellipsisPartClasses`（`EllipsisClassNames`，供 Table / DataTable 皮肤经嵌套槽整包注入）与 `Ellipsis` 成品（合并 `ellipsisPartClasses` 与消费方 `classNames`）。
2. 根：`group/ellipsis max-w-full min-w-0`；展开态保持 `span` 默认 inline 流式排版，收起态 `data-[collapsed]:inline-flex data-[collapsed]:items-baseline data-[collapsed]:gap-x-1`；不写文字色与字号，继承宿主（表格行 hover 的 `accent-fg` 能透进来）。
3. 内容：`whitespace-pre-wrap break-words`，收起态 `group-data-[collapsed]/ellipsis:min-w-0` + `overflow-hidden` + `text-ellipsis` + `whitespace-nowrap`——收起态单行省略，展开态保留换行可断长词；文字色与字号同样继承宿主。
4. 触发钮：复用 `buttonTextFaceClasses`，覆写 `relative shrink-0 px-0 text-inherit` + `text-sm leading-5` + `thumb-hit`（伪元素上下外扩到 44px 命中区，不撑高行盒）；展开态 `group-data-[expanded]/ellipsis:ml-1` 与正文留 4px 间距、跟在正文末尾同一行流内；常显下划线（`underline underline-offset-4`）与正文区分，悬停主色与 `focus-visible:focus-ring` 由 `buttonTextFaceClasses` 同源提供。
5. 浮层：沿用 Popover 两层滚动结构——`panel` 外壳 `w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-72 overflow-hidden rounded-md border-frame border-border bg-popover text-popover-fg text-sm leading-body shadow-elevated`；`body` 滚动层 `max-h-[inherit] overflow-y-auto overscroll-contain p-4 whitespace-pre-wrap break-words`（保留换行、长词可断、超出滚动，圆角归外壳）。
6. 专属令牌：无。