# 可理解（WCAG 3.1 / 3.2 / 3.3）

1. 页面语言由 `<html lang>` 给出（`app/root.tsx:24`）；行内异语言片段（术语、代码、拼音）标 `lang`。
2. 阅读顺序由 DOM 顺序决定：禁用 `order`、绝对定位或浮动调换朗读顺序。
3. 标题不越级、不空标题：`h1 → h2 → h3` 依层级下探；装饰大字号用 `typography` 类，不用假标题。
4. 地标要有名：同页多个同类地标（侧栏 `nav`、顶栏 `nav`）各写 `aria-label`（`docs-shell.tsx` 已做）；`main` / `header` / `aside` 各司其职，不混用 `div` 冒充。
5. 列表与表格用结构标签：多项内容用 `<ul>` / `<ol>`；数据表用 `<th scope>`，可排序列补 `aria-sort`（`table.tsx` 已接），说明走 `<caption>`（`table.tsx` 的 `caption` prop 与槽位）。
6. 控件必有标签：`<label for>` 关联（`field.tsx` 的 label 节点）；纯图标件写 `aria-label`；`title` 与 `placeholder` 不算标签。
7. 说明与错误挂控件上：`aria-describedby` 指向提示节点（`field.tsx` 的 `hintId` / `alertId`），不靠相邻摆放；提示要说明格式与必填，不能只有星号。
8. 可见文字要进名字：`aria-label` 必须包含按钮可见文字；语音用户念出的名字与屏幕显示不一致即失败。
9. 分组语义：选项组用 `role="radiogroup"` / `role="group"` + `aria-label`（`radio.tsx`、`checkbox.tsx`、`segment.tsx`）。
10. 输入目的要标注：登录、邮箱、电话、验证码字段写 `autocomplete`（`input-otp.tsx` 给 `one-time-code`；`Input` 按 `type` 缺省 email / tel / url / search，`Password` 缺省 `current-password`，外部值优先）；类型用 `type` 与 `inputMode`，不靠占位符暗示。
11. 错误三件套：识别（`aria-invalid` + `role="alert"`，`field.tsx`）、定位（说清哪个字段）、建议（怎么改，如「需 8 位以上」）；只把边框标红不算报错。
12. 高风险动作要可撤销或先确认（删除、放弃修改、清空）：`data-destructive` 按钮 + 确认或撤销路径；表单超时不静默丢数据。
13. 一致命名与呈现：同一动作全站同一叫法，同一角色组件的属性名一致；文档站「复制代码」「查看源码」等按钮词不一处一套。
14. 帮助与状态入口位置一致：同类控件的帮助链接、错误位置、加载提示放同一处。
15. 重复输入要省掉：多步流程把已填内容带下去（`wizard` 状态是车道），搜索与筛选条件返回时保留。
16. 同屏竞争性选项要收敛（希克定律，不写死项数）：渐进披露（常用项直出、其余进二级）、给推荐项或默认值、语义分组与组眉（`menu` / `command` 分组车道）；默认值必须安全，破坏性动作不作默认。
17. 记忆负担靠识别不靠回忆（米勒定律，不写死项数）：已选值、当前筛选、上一步结果留在屏上；分步流程给进度与回退入口。
18. 状态矩阵三态必答：完成态、错误恢复、加载完成——有异步或提交的件都要答出可见反馈与朗读出口。完成态给明确结果不静默关闭；错误恢复保留已填数据并说清下一步（第 11 条）；加载完成撤 `aria-busy` 并播报（`robust.md` 7、9）。