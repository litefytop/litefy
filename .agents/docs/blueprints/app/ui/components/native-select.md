# NativeSelect 骨架（app/ui/components/native-select.tsx）

做什么：原生 select 单值选择器——弹出层交 UA 渲染（不可换肤），触发壳由皮肤着装；与 Select（自绘面板）互补：筛选面板、密集工具栏等工具型场景用本件。

## 组合

- [field](./field.md) — 使用其 `Field`
- [tooltip](./tooltip.md) — 使用其 `TooltipContent`、`useTooltipWiring`
- [select](./select.md) — 使用其 `SelectOption`、`SelectOptionGroup`

## 步骤

### 行为 / 状态

- 导出 `NativeSelect` 与类型 `NativeSelectProps` / `NativeSelectClassNames`；`options` 复用 Select 的 `SelectOption`（label / value / `disabled`）/ `SelectOptionGroup`，分组映射 `<optgroup>`，选项级 `disabled` 原生透传。
- `value` 受控 / `defaultValue=""` 非受控；`onValueChange(value)` 由原生 onChange 映射（不透传事件对象）；非受控内部镜像一份值，仅用于 Field `filled` 判定。
- 值不在 options 中（如缺省 ""）→ `selectedIndex` -1 空白显示，浮层标签落回值线。
- `label` 交 Field 浮层（同 Select）；字符串 `label` 兼作 select 可访问名，否则回退 `aria-label`。
- 不做 `description` / `validate` 的 FormField 组装——原生 select 自带 `name` 参与表单提交，无需隐藏域。
- 结构：headless `Field` 包原生 `<select>`——`Field.suffix` 容器 = chevron（`classNames.suffix` 覆层盒装 `classNames.chevron` 图标，皮肤贴穿透类）；Field `filled`（值有匹配项）驱动 `data-float`；select 后渲染零尺寸 `data-anchor-name` 锚点与 Tooltip 浮泡（同 Password：`useId` 派生 popover id / 锚名，`TooltipContent` 内为 `hint` 槽 span，kbd `↑↓`（`hintKey` 槽）配 "Select"，`aria-hidden`；select `focus` 且 `:focus-visible` 命中才展开、`blur` 收起，提示 id 接进 select 的 `aria-describedby`；浮泡串由皮肤自答）。
- 槽位：`classNames: field / label / suffix / chevron / hint / hintKey`；全为 string；`className` / `style` 落 select 元素。
- 禁用：`disabled` 同时传 Field 与 select（原生禁用）。