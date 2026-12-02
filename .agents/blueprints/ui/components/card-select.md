# CardSelect 骨架（app/ui/components/card-select.tsx）

- 职责：卡片形态选择件。单卡 CardSelect（checkbox 语义）与卡片组 CardSelectGroup（`mode?: "single" | "multiple"`，默认 single）；选项以 label + description 结构呈现，选中语义与 Radio / Checkbox 同源，Segment / Toggle 不承接卡片形态。
- 卡片体（内部件，不导出）：内容列 div——label 文本 span + 可选 description span，槽位 content/title/description；`label` prop 不占原生 title 属性位（原生 title 照常落在 input）。
- CardSelect（单卡）：组装 headless Checkbox（./checkbox）——label 包 indicator（input 与内置 Check/Minus 图标）再包卡片体；不透传 children 与 lineThrough 与 indicator 插槽；classNames/styles 槽位 label/input/indicator/icon + content/title/description；受控/非受控、onChange/onCheckedChange、disabled、name 语义随 Checkbox。
- CardSelectGroup：受控/非受控值按 mode 二型——single 用 useRadioGroupSelection（./radio：受控 value / 非受控 defaultValue、handleSelect、FormContext 注册与外部值解析），容器 `role="radiogroup"`，方向键导航依赖同名原生 radio 分组；multiple 用 useCheckboxGroupSelection（./checkbox：selectedSet、toggle、FormContext）与 checkboxGroupArrowNav 方向键循环移焦，容器 `role="group"`。props 为判别联合：`mode?: "single"`（value: string、onValueChange）｜`mode: "multiple"`（value: string[]、onChange）。
- options 平铺为 CardSelectOptionConfig { label, description?, value, disabled?, id?, classNames?, styles? }，逐项渲染单卡，checked 由组值推出；组标签 label（ReactNode）与 aria-label 约同 RadioGroup / CheckboxGroup；common 组级兜底（classNames/styles）、项级优先；disabled 组级与项级取或；name 透传各项 input，缺省时以 useId 生成组内唯一 name——原生 radio 分组按「同 form owner + 同 name」划分，无 form 时为文档级，多组同名会导致组间受控回写与原生互斥互相覆盖（change 事件在派发中被反选吞掉、点击失效、defaultValue 丢失），因此除非需要表单提交字段名，demo 与常规用法不显式传 name；方向键导航只要求组内共享 name，不依赖具体取值。
- 状态交接：single 选中态沿 Radio 的 indicator `has-[:checked]`；multiple 沿 Checkbox 的 indicator `data-selected`；卡片根（label）级状态由皮肤以 `has-[:checked]` 从 input 取态，骨架不发卡片级标记。
- 指示器显隐是外观职责：骨架恒渲染 indicator 节点（input 的定位容器），显隐由皮肤经 indicator prop 换类串实现。
