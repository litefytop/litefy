# Button 皮肤（app/ui/skins/button.tsx）

做什么：Button 皮肤——导出封装组件 `Button` 与 `buttonVariants`：复用骨架成品 `Button`，只供外观——变体串按 `data-variant` / `data-destructive` 经 `buttonVariants` 选取（primary 默认 / outline / text / destructive）；不自行组合零件。

## 组合

- [button](../components/button.md) — 使用其 `Button`、`ButtonProps`
- [cn](../utils/cn.md) — 使用其 `cn`

## 步骤

1. 导出封装组件 `Button` 与 `buttonVariants`；另导出 `buttonTextFieldClasses`、`buttonTextFaceClasses`、`buttonDisabledTextFaceClasses`、`buttonTextIconFaceClasses`、`buttonSquareFieldClasses`、`buttonInlineClasses` 供字段触发件与骨架渲染的 text 图标钮复用；纯图标 text 钮复用 `buttonTextIconFaceClasses`，不挂下划线。全库单一 44px 档，无 `size` prop。
2. 帧类基础流 `inline-flex items-center justify-center gap-x-2`：`buttonVariants` 须被裸 `<a>` 整串穿戴；status 网格切换归骨架 `data-[status]:inline-grid`，帧类不双写。高度恒 `h-control`；帧圆角 `rounded-md`；px 读 `px-control-x`；纯图标形态样式作答归四案同构 utility `pure-icon`（`&[data-pure-icon=true]` 答方型 + 两轴内距清零），不进帧基类；骨架只发射 `data-pure-icon`，皮肤 `Button` 与 `FormSubmit` 在无 children 时补挂 `pure-icon` 类，图标形态皮肤串模块层直写该类，链接型穿戴处挂类并直挂属性；命中即盒，不设外扩；裸 `<button>` 零件（DialogClose / BannerClose / date-picker trailingClose）无钩子不导入，内距自答。图标尺寸 `[&_svg]:size-4`；帧不声明 text-decoration（链接去线由消费方自挂 `no-underline`）；帧文字档 `text-label leading-label font-label tracking-label case-label`；链接型图标钮（裸 `a` / `Link` 整串穿戴）直挂 `data-pure-icon="true"` 并挂 `pure-icon` 类，禁手写 `px-0` / `aspect-square` 与 after 外扩命中。帧类含 `data-[icon-reserve]:[padding-inline:calc(var(--padding-control-x)+0.75rem)]`：骨架在「有 children、当前无图标」时发射 `data-icon-reserve`，状态图标出现后属性移除、宽度不跳动。帧基串带字段车道同值上限 `max-w-[20rem]`；自动宽度不受影响，上限随基底一处声明。`buttonInlineClasses` 为行内小图标钮串。
3. primary（默认）：`primary` 实底 + `primary-fg` 前景 + `shadow-frame`，hover `primary-hover`；块状变体的抬升、悬停阴影、压平与按压阴影统一挂四案同构 utility `press-frame`。
4. destructive（`data-destructive`）：`destructive` 背景 + `destructive-fg` 前景 + 发丝描边 + `shadow-frame`，hover `destructive-hover`、文字色保持 `destructive-fg`，描边不随悬停换档，焦点环转 destructive。
5. outline（`data-variant="outline"`）：`accent` 背景 + `accent-fg` 前景 + 发丝描边，hover 换 `accent`；`buttonSquareFieldClasses`——与 outline 同外观，圆角 `rounded-md` 且省 `px-pill-x`，供 command 触发件改挂 `px-control-x`。
6. text（`data-variant="text"`）：无背景无框，有可见文字时文字色恒 `foreground`，hover 加下划线（`underline-offset-4`）；纯图标 text 钮复用 `buttonTextIconFaceClasses`，不挂下划线；不挂抬升 / 压平动效，不声明按压。文本类型按钮一律不挂悬停背景色，悬停只允许改文字色或加下划线；只有带边框或自带背景的变体（primary / outline / destructive）才允许悬停背景色。只有两种合法形态：①纯 text 文本——`data-destructive` 与 text 组合经 `pickVariant` 选 `destructiveText` 帧（`text-destructive` 前景 + destructive 焦点环 + hover 下划线，无背景无阴影）；②text 按钮内套 chip 组成 chip 按钮（chip 正本见 `schemes/chip.md`）。禁给 text 按钮上背景色、阴影或边框。示范：

   ```tsx
   <Button data-variant="text" onClick={onEdit}>编辑</Button>
   <Button data-variant="text" data-destructive onClick={onDelete}>删除</Button>
   <Button data-variant="text" onClick={onOpen}>
     <span className="chip bg-success text-success-fg">已启用</span>
   </Button>
   ```

7. 禁用：`buttonVariants` 独立 `disabled` 与 `disabledText` 变体，`pickVariant` 在 `disabled` / `aria-disabled` 为真时直接选禁用变体，text 选 `disabledText`。块状禁用：`bg-disabled`、`text-disabled-fg`、`cursor-not-allowed` 与禁用阴影；文字禁用：透明背景、透明边框、无阴影，只换文字与光标。两者不挂 hover / active / crush，不用 `pointer-events: none`，保留圆角、高度与字号结构；链接式按钮经 `aria-disabled` 与点击守卫阻断。
8. 专属令牌：无。