# Select 皮肤（app/ui/skins/select.tsx）

1. 触发件（用户定 2026-12-09 字段框 Field）：触发 button 包在 headless `Field` 内——Field 根类 `fieldClasses`（relative flex、`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-base`，无浅灰填充块 + 阴影错误观感）+ `cursor-pointer`；`h-control` 命中、`w-full min-w-0` 缺省宽度、`px-3 text-sm leading-5 font-field`、`focus-within:focus-ring` 焦点环（`focus-visible:focus-ring` 由 button 自持）。空态文字由沉底标签承担（触发钮不接受 `placeholder`），值区无文字时与正常态同档前景。禁用走 `fieldDisabledClasses`（透明面 + 禁用文字色 + `cursor-not-allowed`）。
2. 值与箭头：值截断（ellipsis + nowrap），值区 padding 恒定（浮起零位移，用户定 2026-12-09 聚焦不抖），值区左右各 12px 呼吸（`px-3`，用户定 2026-12-09 补齐边距），空档 `data-empty:opacity-0` 让位；chevron 作 `Field.suffix`，方块盒经 `classNames.suffix = fieldTrailingClasses` 落到 Field 后缀容器（`skins/field.md` 第 2 条：右侧字段高度正方体命中盒——44 档 44×44、33 档 33×33，箭头居中留 14px 呼吸），箭头自身 `size-4` + `foreground`（`classNames.chevron`），展开转 180°（`duration-sm`）。
3. 浮动标签形态（判据 `label` 非空）：`Field.label` 叠 `fieldFloatingLabelClasses`（skins/field.md 共享串——MUI outlined notch 浮层，纯浮层由 `bg-background` 遮出豁口），禁用叠 `text-disabled-foreground`；悬浮由 Field `data-float` 统一判定——有选中值 / 面板展开即悬挂，否则落回值线当空态文案。旧的 `floatTriggerClasses` / `floatTriggerLabelClasses` / `floatValueClasses` 三套整组替换删除。
4. 面板：宽度锁触发器（`data-float-match-width`）+ `max-h-64` 滚动浮层——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距自带圆角补偿 `p-[var(--radius-md)]`（律见 `ui/schemes.md`「浮层与面板」第 1 条）。
5. 组标签：`h-control` 固定 44px（与选项行等高，flex 居中）+ `control-text` 整档捆绑 + `foreground`，`px-3`。
6. 选项行：`h-control` 固定 44px（flex 居中）+ `px-3` + `text-sm`；hover 与 `data-[highlighted=true]` 共用 `listBoxOptionHoverClasses` 同吃 `accent` 背景档（并写配对前景 `accent-foreground`）；选中（`data-[selected=true]`）只加最重字重不加色；禁用（`data-[disabled=true]`）选择独立禁用类串，禁用色与 `cursor-not-allowed`，不挂 hover 类；动作由骨架 JS 守卫阻断。
7. 空态：`foreground` 小字。
8. 组合导出：`selectClasses`（全槽 + `triggerLabel` 兼容别名指向浮层标签串）供需要同观感触发件 / 面板 / 选项的宿主直递复用。
9. 专属令牌：无。
