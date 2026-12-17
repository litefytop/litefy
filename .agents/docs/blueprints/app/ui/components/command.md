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

- 导出 `CommandRoot` / `CommandInput` / `CommandList` 与组合 `Command`（Dialog 弹窗版）；Root 经 Context 分发 keyword、rows、inputRef、高亮、键盘处理、`selectRow`，脱离 Root 抛错。
- Context value 经 memo——依赖不变引用稳定，不得每次渲染新建 value（下游全量重渲）。
- 配置 `CommandConfig`：单项 `{ label, value?, description?, meta?, icon?, shortcut?, keywords?, disabled? }` 或分组 `{ group, items }`；`flattenItems` 拍平为带 group 归属的行。
- 分组是条目级 opt-in：分组与平铺混排合法，不传 `group` 即纯平铺（检索型宿主结果态平铺，初始态分组）。
- 过滤：keyword trim + 小写；匹配文本 = `value + label（仅字符串） + keywords` 拼接，`defaultFilter` 为 `includes`，可传 `filter` 覆盖；排除 `disabled` 项。
- 键盘与高亮复用 `useCombobox`（open 恒 true）；rows 变化时高亮重置为首个非 disabled 项（无则 null）。
- 输入法保护复用 `useCompositionGuard`：组合输入期间 keyword 照常更新（本地过滤不受影响），`onKeywordChange` 压制不发；组合结束以最终文本补偿触发一次；`CommandInput` 给 `Input` 接 `onCompositionStart` / `onCompositionEnd`（经 Context 分发）。
- Root 在 `open` 为真时渲染期清空 keyword 并聚焦输入框；重置只清内部 state、不回调 `onKeywordChange`——外部持有 keyword 的宿主自行随 `open` 翻转重置。
- `CommandInput`：`Input`，`role="combobox"` + `aria-autocomplete="list"` + `aria-expanded` + `aria-controls`（列表 viewport id）+ `aria-activedescendant`（高亮行 id），leading 缺省 `Search` 图标（`aria-hidden`）；`trailing` 透传。
- 导出 `CommandFooter`：`data-command-footer` 脚注行，三组 `data-command-hint`（键帽 `data-command-hint-key` + `aria-hidden`，配 `↑` `↓` / `↵` / `esc` 与说明文字；槽 `classNames.hint` / `classNames.hintKey`），`navigate` / `open` / `close` 缺省 Navigate / Open / Close。
- `CommandList`：内部 `ListBox`；视口恒渲染，面板高度由皮肤视口固定（不随结果数坍塌或长高）；有分组项时启用分组头；`getKey` 取 `item.value ?? index`；鼠标移入非 disabled 项更新高亮；`empty` 缺省 "No results"，显式 `null` 只表示无行时不渲染空态文案（ListBox 收 undefined），不隐藏视口；空态着 `classNames.empty`。
- 行渲染 `renderItem(item, { highlighted, disabled })` 可覆盖；缺省双行：icon（`aria-hidden`）+ `itemBody`（label 行 `data-disabled` + description 行，无 description 退化单行）+ 右侧 `meta` + shortcut（`kbd`）。
- `selectRow` 对 disabled 项不触发 `onSelect`。
- 禁用行整行不可交互：`CommandList` 把 `row.item.disabled` 经 `isItemDisabled` 传 `ListBox`，行容器落 `data-disabled` / `aria-disabled` 并移除交互，键盘跳过由 `useCombobox` 承担。
- `classNames.item` 为 `SlotClassName`；皮肤先 `resolveSlotClassName(classNames.item, state)` 求值，再与默认状态类 `cn`，不能把函数原样交给 `cn`。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：禁用行不挂 inert；皮肤按状态完整替换行类串，用禁用色与 `cursor-not-allowed` 并移除 hover / active。
- 组合 `Command`：`trigger` 为 Button（`aria-haspopup="dialog"` + `aria-expanded`），原生 `disabled` 透传，仅阻止打开；`Dialog` 承载 Root / Input / ListBox（不传 `title` 与 `close`），`aria-label` 取 `placeholder`；选择后自动关闭；`open` / `defaultOpen` / `onOpenChange`；`trailing` 透传；列表后渲染 `CommandFooter`（`hints` 本地化，`null` 整体关闭）。
- `dialogClassNames` / `dialogStyles` 直通 Dialog；`classNames.content` 拼到 Dialog content；内容区宽度沿用 Dialog content（max 28rem 与视口宽减 2rem 较小值）。
- 槽位：`classNames: trigger / content / input / field / searchIcon / list / root / footer / hint / hintKey / rows / item / label / itemIcon / itemBody / itemLabel / itemDescription / itemMeta / shortcut / empty`；`styles: content / list / item / label`。