# CheckboxCard 骨架（app/ui/components/checkbox-card.tsx）

- 职责：卡片形态复选件 CheckboxCard 与卡片多选组 CheckboxCardGroup；选项以 label + description 结构呈现，选中语义与 Checkbox 同源。
- CheckboxCard：组合骨架，组装 headless Checkbox（./checkbox）——label 包 indicator（input 与内置 Check/Minus 图标）再包内容列（div：label 文本 span + 可选 description span，槽位 content/title/description）；`label` prop 不占原生 title 属性位（原生 title 照常落在 input）；不透传 children 与 lineThrough；classNames/styles 槽位 label/input/indicator/icon + content/title/description；受控/非受控、onChange/onCheckedChange、indicator 插槽、disabled、name 语义随 Checkbox。
- CheckboxCardGroup：复用 useCheckboxGroupSelection（./checkbox 的组值 hook：受控 value / 非受控 defaultValue、selectedSet、toggle、FormContext 注册与外部值解析）与 checkboxGroupArrowNav 方向键导航（未禁用 checkbox 间循环移焦）；options 平铺为 { label, description?, value, disabled?, id?, classNames?, styles?, indicator? }，逐项渲染 CheckboxCard，checked 由 selectedSet 推出；组标签 label（ReactNode）与 aria-label 约定同 CheckboxGroup；common 组级兜底、项级优先；disabled 组级与项级取或；name 透传各项 input。
- 状态交接：选中态沿用 Checkbox 的 indicator `data-selected`；卡片根（label）级状态由皮肤以 `has-[:checked]` 从 label 取态，骨架不发卡片级标记。
