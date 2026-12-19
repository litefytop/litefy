# PromptBar 骨架（app/ui/components/promptbar.tsx）

做什么：AI 对话输入栏——自增高文本域 + 工具行（附件 / 当前模型选择 / 语音 / 自定义工具槽）+ 发送 / 停止按钮；单一形态（ReactBits 桌面排布的圆角卡片），无 variant、不按断点切换形态。边界：不管消息列表（那是 `Chat`）、不做语音识别本身（只发回调）、不做文件上传 UI（只发回调）、不做真实音频采集（`recording` 只吃布尔，采集与识别归业务）。

## 组合

- [button](./button.md) — 图标动作钮复用其 `Button`
- [dropdown-menu](./dropdown-menu.md) — 模型选择器与附件菜单复用其 `DropdownMenu`，模型项的 `children` 承载思考强度二级菜单
- [tooltip](./tooltip.md) — 麦克风的 `Alt` 键帽提示复用其 `useTooltipWiring` + `TooltipContent`
- [waveform](./waveform.md) — 录音态缺省装饰经 `waveformNode` 通道挂入

## 步骤

1. Props：`value?` / `defaultValue?: string`（受控 / 非受控）、`onValueChange?: (value: string) => void`、`onSubmit?: (value: string) => void`、`attachItems?: MenuConfig[]`（传入即把加号换成菜单触发器，优先于 `onAttach` 按钮通道）、`onAttachSelect?: (item: MenuItemConfig) => void`（来源菜单选中回调）、`onAttach?` / `onVoice?` / `onStop?: () => void`（传入才渲染对应按钮）、`onVoiceEnd?: () => void`（录音中再点麦克风或松开 Alt 时回调，录音态归业务）、`loading?` / `disabled?: boolean`、`rows?: number`（默认 2）、`placeholder?`、`attachLabel?` / `voiceLabel?` / `sendLabel?` / `stopLabel?` / `inputLabel?: string`（可访问名，各有英文缺省）、`leading?` / `trailing?: React.ReactNode`（工具行两侧自定义槽，直渲）、`attachNode?` / `voiceNode?` / `sendNode?` / `stopNode?: React.ReactNode`（图标覆盖通道，与同名槽配对）、`className`（根槽别名）、`classNames`（`root` / `input` / `toolbar` / `leading` / `trailing` / `model` / `modelText` / `recordingWave` / `attach` / `voice` / `voiceHint` / `voiceHintKey` / `send` / `stop` / `icon`）、`styles`（`root` / `input` / `toolbar` / `leading` / `trailing`），其余 `div` 属性透传（`onChange` / `onKeyDown` / `onKeyUp` / 组合事件落到文本域）。
2. 模型区 Props（一等结构，常驻显示当前模型）：`modelLabel?: string`（当前模型名，有值才渲染触发器，缺省即整块不渲染）、`modelItems?: MenuConfig[]`（传给 `DropdownMenu` 的菜单项，模型项的 `children` 即该模型的思考强度二级菜单）、`onModelSelect?: (item: MenuItemConfig) => void`（选中回调，透传 `DropdownMenu.onSelect`）、`modelLabelAria?: string`（触发器可访问名，缺省 "Select model"）、`modelNode?: React.ReactNode`（自定义触发器整位覆盖，替代缺省的"模型名 + 下拉箭头"）。模型数据是消费者的，骨架不写死任何模型名或思考强度档位。
3. 录音态 Props：`recording?: boolean`（默认 false，录音中）。录音照 ReactBits / Codex——**只换麦克风图标**：`recording` 为真时语音钮图标渲染缺省 `Waveform`（active、5 根、`aria-hidden`，外观走 `recordingWave` 槽），文本域与工具行完全不动、输入区不被遮挡、文本域保持可输入；`voiceNode` 传入时录音态同样显示 `voiceNode`（整位覆盖优先于缺省波形）。麦克风点击是开关：未录音点击触发 `onVoice`、录音中点击触发 `onVoiceEnd`；Alt 按住 / 松开走第 4 条。转写文本落进草稿（textarea）与真实音频采集都归业务——业务自己填 `value`，组件不做听写。
4. 语音键盘孪生：文本域内按住 `Alt`（keydown 非 repeat，且未在录音中）触发 `onVoice`，松开（keyup `Alt`）触发 `onVoiceEnd`——组件只出回调，录音态与真实采集归业务；`onKeyUp` 透传业务。麦克风的 `Alt` 键帽提示复用 password 配方：`useTooltipWiring` + 零尺寸锚点 span（麦克风钮上方居中）+ `TooltipContent` 内 `kbd`，键盘聚焦（`:focus-visible`）弹出、失焦收起，槽位 `voiceHint` / `voiceHintKey`。
5. 结构：根 `div[role="group"][data-loading][data-disabled][data-empty][data-recording]` → 文本域 `textarea[rows][aria-label][data-empty]` → 工具行 `div[data-slot="toolbar"]` → 左槽 `div[data-slot="leading"]`（依序：附件（菜单触发器或按钮）、模型触发器（有 `modelLabel` 时）、`leading` 节点——照 ReactBits 排布，附件在最左）与右槽 `div[data-slot="trailing"]`（`trailing` 节点、语音钮（含 `Alt` 提示）、发送 / 停止钮——麦克风紧挨发送）。根 `className` 为根槽，`classNames.root` 经 `filter(Boolean).join(" ")` 排在 `className` 之前，不二次 `cn`。
6. 附件：有 `attachItems` 时渲染 `DropdownMenu`（`trigger` 为 `attachNode ?? PlusIcon`，外观由皮肤经 `classNames.attach` 着装，`alignX="start"`，`placement={{ side: "top", align: "start" }}`——面板自触发器上方展开、盖在输入区上（照 ReactBits，浮层基于输入区定位而非向下弹出），`onSelect` 透传 `onAttachSelect`，菜单面板样式复用 `menuClassNames`）；无 `attachItems` 且有 `onAttach` 时渲染普通附件钮（`onClick={onAttach}`）；两者都不传则整块不渲染。
7. 模型触发器：有 `modelLabel` 时渲染 `DropdownMenu`，`trigger` 为 `modelNode ?? （<span>模型名</span> + ChevronDownIcon）`，模型名文本节点走 `classNames.modelText`、箭头走 `classNames.icon`，触发器按钮由皮肤经 `classNames.model` 着装（骨架组合的是无样式 `DropdownMenu`，无任何基线外观）；`items` 取 `modelItems ?? []`，`onSelect` 透传 `onModelSelect`，`alignX="start"`，`placement={{ side: "top", align: "start" }}`（与附件菜单同向，面板自输入区上方展开）；无 `modelLabel` 时不渲染，保持既有调用零影响。
8. 受控值：`isControlled = value !== undefined`；当前值取受控值或内部 state（`defaultValue ?? ""`）；`onChange` 更新非受控 state 并回调 `onValueChange`；`data-empty` 与文本域同源，取 `value.trim().length === 0`。
9. 提交：`onKeyDown` 捕获 `Enter` 且非 `Shift`、非 `isComposing`、`compositionstart` / `compositionend` 维持的组合标记均不成立时阻止默认并提交；提交内容取当前值，空值、`disabled`、`loading` 均不提交；提交后非受控清空、受控不清（交消费方）；发送钮 `onClick` 走同一提交入口。
10. 状态：`loading` 时右槽渲染停止钮（`onStop` 回调，缺省仍渲染）、否则发送钮；发送钮空内容时置原生 `disabled`，`aria-disabled` 同步；语音钮仅在 `onVoice` 存在时渲染，附件见第 6 条；各钮 `type="button"` + `aria-label` + `onClick` 回调。
11. 图标：附件 / 发送 / 停止缺省字形分别为 `PlusIcon` / `ArrowUpIcon` / `XIcon`，经同名 `*Node` 通道整位覆盖；语音钮缺省字形 `MicIcon`（`voiceNode` 整位覆盖，录音态也显示 `voiceNode`），录音中缺省图标换成 `Waveform`（见第 3 条）；其余图标经 `classNames.icon` 着装，皮肤定档；模型触发器箭头用 `ChevronDownIcon`，经 `classNames.icon` 着装。
12. 外观交给皮肤：自增高、圆角、间距、配色全由皮肤按 `data-*` 表达；骨架零样式 class；自增高靠 CSS `field-sizing`，骨架不写高度、不测量写回。
13. 无障碍：文本域可访问名取 `inputLabel ?? placeholder ?? "Message"`；录音态文本域保持可交互、输入区不被遮挡，缺省波形 `aria-hidden`，读屏用户经根 `data-recording` 获知录音中（提示归业务的转写文案）；所有图标钮带 `aria-label` 且为原生 `button`（Enter / Space 自带），语音钮经 `aria-describedby` 关联 `Alt` 提示浮层；模型 / 附件触发器走 `DropdownMenu` 的键盘模式（Enter / Space 展开、方向键移动、Esc 关闭，文档「键盘交互」登记）；文本域提交键与 `Alt` 语音键写在文档「键盘交互」；组合输入期间不提交。
