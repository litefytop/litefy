# PromptBar 皮肤（app/ui/skins/promptbar.tsx）

做什么：PromptBar 皮肤——单一形态，照 ReactBits 桌面排布：根 `flex w-full min-w-0 flex-col` 圆角卡片（`rounded-xl` 走方案半径阶梯、阶梯值随方案重映射，`border-frame` `border-border` `bg-background` `shadow-frame`，内部分文本域 + 工具行两行，`p-3`），宽度走结构车道 `w-full min-w-0`，不设固定上限、不设 variant、不按断点切换。消费者 `className` 与 `classNames.root` 经 `cn` 合并交骨架，其余槽走 `mergeSlots`。

## 组合

- [promptbar](../components/promptbar.md) — 使用其 `PromptBar`、`PromptBarProps`
- [button](./button.md) — 图标钮复用 `buttonInlineClasses`、`buttonLayoutClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 根：基座 `flex w-full min-w-0 flex-col border-frame border-border bg-background text-foreground`，叠 `rounded-xl p-3 shadow-frame gap-y-2`——圆角写阶梯档名 `xl`（大卡片档），具体像素由各方案 `@theme` 重映射作答，骨架与皮肤不写字面值；focus 态由文本域焦点经 `focus-within:focus-ring` 在根出环。`className` / `classNames.root` 合并写进根。
2. 文本域：`w-full min-w-0 flex-1 resize-none border-0 bg-transparent p-0 font-field leading-body text-foreground field-sizing-content outline-hidden placeholder:text-inherit disabled:text-disabled-fg`；`rows` 决定最小高度，`field-sizing-content` 随内容自增高，不写 JS 测量；叠 `max-h-40 overflow-y-auto` 封顶后由内部滚动。
3. 工具行：`flex min-w-0 items-center justify-between gap-x-2`，左槽 `leading` 与右槽 `trailing` 各 `flex min-w-0 items-center gap-x-1`；两侧自定义节点直渲不包壳。左槽照 ReactBits 依序为附件钮、模型触发器（在附件之后），右槽依序为语音钮、发送 / 停止钮（麦克风紧挨发送）。模型触发器给 `model` 槽：骨架组合的是无样式 `DropdownMenu`，皮肤给幽灵钮配方——`buttonInlineClasses` + `h-control shrink-0 px-control-x text-nowrap text-sm text-foreground` + 标准 hover 配对（`enabled:hover:bg-accent enabled:hover:text-accent-fg`）与 `focus-visible:focus-ring`，`inline-flex` 保证模型名与下拉箭头同排一行不折行；模型名文本 `modelText` 槽 `max-w-[10rem] truncate text-foreground`，箭头 `size-4`。
4. 图标动作钮（附件 / 语音）：复用 `buttonInlineClasses` 收为 `size-control rounded-pill cursor-pointer text-foreground hover:bg-accent hover:text-accent-fg focus-visible:focus-ring`；纯图标用 `data-pure-icon` 配 `icon` 槽（`size-4`），无文字内边距；附件触发器走 `DropdownMenu` 时同一 `attach` 槽落到浮层触发钮上，外观不变。工具行四个图标钮（附件 / 语音 / 发送 / 停止）统一 `size-control`，大小一致。语音钮包 `relative inline-flex` 壳承载 `Alt` 键帽提示：`voiceHint` 槽 = `pointer-events-none m-0 border-0 bg-transparent p-0 items-center gap-x-2 text-xs text-foreground hidden pointer-fine:min-sm:[&:popover-open]:flex`（password 提示同配方，仅指针精细设备弹出），`voiceHintKey` 槽 = `kbd bg-muted text-muted-fg`。录音态只换麦克风图标、输入区不动（ReactBits / Codex 同款）：`recordingWave` 槽给骨架缺省 `Waveform` 的根布局与竖条着装——根先给 `inline-flex shrink-0 items-center gap-x-0.5`（裸 `Waveform` 根无布局类，竖条是行内元素，没有 flex 根则 width / height 不生效，flex 子项块状化后才吃尺寸，这是硬前提），再用 `[&_[data-wave-bar]]` 后代变体给竖条套 Waveform 皮肤同款配方（`w-0.5 h-3 rounded-pill` + `bg-current` 随幽灵钮文字色、与麦克风图标同墨）+ `transition-transform duration-sm ease-frame`。
5. 发送 / 停止钮：复用 `buttonLayoutClasses` 组装圆形主色图标钮——`size-control rounded-pill bg-primary text-primary-fg press-frame pure-icon`，`enabled:hover:bg-primary-hover focus-visible:focus-ring`；空内容时骨架置原生 `disabled`，皮肤叠令牌化禁用档 `disabled:bg-disabled disabled:text-disabled-fg disabled:cursor-not-allowed`，不自造透明度、不套矩形 frame 装饰；停止态同尺寸、图标换 `XIcon`。
6. `icon` 槽统一给缺省字形 `size-4`；`*Node` 覆盖通道传入的自定义节点同样受此槽着装；录音态缺省波形外观由 `recordingWave` 槽负责（见第 4 条）。
7. 浮层菜单：附件与模型共用 `menuClassNames`——`menu` 皮肤提供全部槽位，面板 `content` 叠 `w-80 p-[calc(var(--radius-md)/2)]`（宽档保证来源菜单「主标签 + 描述」一行放齐、不出现省略号；二级思考强度菜单含 `sub` / `chevron` 槽）。两菜单 `placement` 均为 `side: "top", align: "start"`（骨架传），面板自输入区上方展开。
8. 无障碍：根 `focus-within` 焦点环、图标钮与模型触发器 `focus-visible:focus-ring`；hover 变体同串写配对前景；静态件不挂 hover。
9. 专属令牌：无。
