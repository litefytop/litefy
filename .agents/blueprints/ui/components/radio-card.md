# RadioCardGroup 骨架（app/ui/components/radio-card.tsx）

- 职责：卡片形态单选组。单选只有组、无单独使用形态，公开 API 仅 RadioCardGroup；选项以 label + description 结构呈现，选中语义与 Radio 同源。
- RadioCard（内部件，不导出）：组合骨架，组装 headless Radio（./radio）——label 包 indicator（input 与皮肤圆环，骨架不内置图形）再包内容列（div：label 文本 span + 可选 description span，槽位 content/title/description）；`label` prop 不占原生 title 属性位（原生 title 照常落在 input）；不透传 children；classNames/styles 槽位 label/input/indicator + content/title/description；受控/非受控、onCheckedChange（仅选中回调）、indicator 插槽、disabled、name 语义随 Radio。
- RadioCardGroup：复用 useRadioGroupSelection（./radio 的组值 hook：受控 value / 非受控 defaultValue、handleSelect、FormContext 注册与外部值解析）；options 平铺为 { label, description?, value, disabled?, id?, classNames?, styles?, indicator? }，逐项渲染内部 RadioCard，checked 由 value === option.value 推出；容器 `role="radiogroup"`，方向键移动依赖同名原生 radio 分组；组标签 label（ReactNode）与 aria-label 约定同 RadioGroup；common 组级兜底、项级优先；disabled 组级与项级取或；name 透传各项 input。
