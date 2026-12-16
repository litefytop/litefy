# Command 骨架（app/ui/components/command.tsx）

做什么：命令面板，关键字过滤的可分组列表并键盘选择；面板高度固定不随内容变化。

## 组合

- [button](./button.md) — 使用其 `Button`
- [cn](../utils/cn.md) — 使用其 `SlotClassName`
- [dialog](./dialog.md) — 使用其 `Dialog`、`DialogProps`
- [input](./input.md) — 使用其 `Input`
- [listbox](./listbox.md) — 使用其 `ListBox`
- [combobox](./combobox.md) — 使用其状态内核 `useCombobox` 与输入法保护 `useCompositionGuard`

## 步骤

### 行为 / 状态

- 导出 `CommandRoot` / `CommandInput` / `CommandList` 与组合 `Command`（Dialog 弹窗版）；Root 经 Context 向下游分发 keyword、rows、inputRef、高亮、键盘处理、`selectRow`，脱离 Root 使用抛错
- 性能约束：Command Context value 经 memo——依赖不变时引用稳定，不得改为每次渲染新建 value（下游行列表全量重渲）
- 配置 `CommandConfig`：单项 `{ label, value?, description?, meta?, icon?, shortcut?, keywords?, disabled? }` 或分组 `{ group, items }`；`flattenItems` 拍平为带 group 归属的行
- 分组是条目级 opt-in（用户定 2026-12-16）：分组与平铺混排合法，不传 `group` 就是纯平铺列表，没有「加了 group 就得全量加」的义务——检索型宿主（docs-search）结果态平铺，初始态（页面树导航）才分组
- 过滤：keyword trim + 小写；匹配文本由 `value + label（仅字符串） + keywords` 拼接，`defaultFilter` 为 `includes`，可传 `filter` 覆盖；过滤排除 `disabled` 项
- 键盘与高亮复用 combobox 模块的状态内核 `useCombobox`（open 恒 true）；rows 变化时高亮重置为首个非 disabled 项（无则 null）
- 输入法保护复用 combobox 模块的 `useCompositionGuard`（用户定 2026-12-16）：组合输入期间 keyword 状态照常更新（本地过滤不受影响），`onKeywordChange` 压制不发——消费方的远程搜索不会在组词中途触发；组合结束以最终文本补偿触发一次；`CommandInput` 给 `Input` 接 `onCompositionStart` / `onCompositionEnd`（经 Context 分发，非消费方 prop）
- Root 在 `open` 为真时清空 keyword（渲染期 open 翻转样板）并聚焦输入框；重置只清骨架内部 state、**不回调 `onKeywordChange`**（用户定 2026-12-16：回调在渲染期发会读 ref 撞 react(refs) 门禁，放 effect 会撞 set-state-in-effect 门禁）——外部持有 keyword 的宿主自己跟着 `open` 翻转重置（同一渲染期样板，docs-search 即此写法）
- `CommandInput`：`Input`，`role="combobox"` + `aria-autocomplete="list"` + `aria-expanded` + `aria-controls` 指向列表 viewport id + `aria-activedescendant` 指向高亮行 id，leading 缺省 `Search` 图标（`aria-hidden`）；`trailing` 透传（组合版经 prop 注入随状态附件，如搜索加载 spinner）
- 导出 `CommandFooter`：`data-command-footer` 脚注行，三组 `data-command-hint`（键帽 `data-command-hint-key` + `aria-hidden`，配 `↑` `↓` / `↵` / `esc` 与说明文字；自有元素槽 `classNames.hint` / `classNames.hintKey`），`navigate` / `open` / `close` 文字缺省 Navigate / Open / Close
- `CommandList`：内部 `ListBox`；**视口恒渲染，面板高度由皮肤视口固定**（用户定 2026-12-16：不随结果数坍塌或长高，主流 shadcn / HeroUI 同款）——移除旧「无行 + empty=null 整个列表不渲染」的紧凑初始态；存在分组项时启用分组头渲染；`getKey` 取 `item.value ?? index`；鼠标移入非 disabled 项更新高亮；`empty` 缺省 "No results"，显式传 `null` 只表示无行时不渲染空态文案（ListBox 收 undefined），不再隐藏视口；空态由 `classNames.empty` 着装
- 行渲染 `renderItem(item, { highlighted, disabled })` 可覆盖；缺省渲染双行结构（HeroUI suggested 同款）：icon（`aria-hidden`）+ 主体列 `itemBody`（label 行 `data-disabled` 标记 + description 行，不传 description 退化为单行）+ 右侧 `meta`（豆包同款次要信息，如时间戳）+ shortcut（`kbd`）
- `selectRow` 对 disabled 项不触发 `onSelect`
- 禁用行整行不可交互：`CommandList` 把 `row.item.disabled` 经 `isItemDisabled` 传 `ListBox`，行容器由 ListBox 落 `data-disabled` / `aria-disabled` 并移除交互，键盘导航与选择的跳过由 `useCombobox` 承担
- `classNames.item` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`）；皮肤先以 `resolveSlotClassName(classNames.item, state)` 求值调用方覆盖，再与默认状态类经 `cn` 合并，不能把函数原样交给 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：禁用行不挂 inert；皮肤按状态完整替换行类串，使用禁用色与 `cursor-not-allowed` 并移除 hover/active 类
- 组合 `Command`：`trigger` 渲染为 Button（`aria-haspopup="dialog"` + `aria-expanded`，点击开面板），原生 `disabled` 透传，仅阻止触发按钮打开面板；`Dialog` 承载 Root/Input/ListBox（不传 `title` 与 `close`，Dialog 不渲染 header 与关闭钮），`aria-label` 取 `placeholder`；选择后自动关闭；`open` / `defaultOpen` / `onOpenChange` 控制开关；输入行 `trailing` 透传（如搜索加载 spinner），列表后渲染 `CommandFooter` 脚注（键盘说明，含 esc 关闭），`hints` 传本地化文字、传 `null` 整体关闭
- `dialogClassNames` / `dialogStyles` 直通 Dialog；`classNames.content` 拼接到 Dialog content；皮肤内容区宽度沿用 Dialog content（max 28rem 与视口宽度减 2rem 的较小值），不再额外收窄
- 槽位：`classNames: trigger / content / input / field / searchIcon / list / root / footer / hint / hintKey / rows / item / label / itemIcon / itemBody / itemLabel / itemDescription / itemMeta / shortcut / empty`；`styles: content / list / item / label`
