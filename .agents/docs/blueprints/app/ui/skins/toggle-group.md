# ToggleGroup 皮肤（app/ui/skins/toggle.tsx）

1. 两种形态由 `variant` 定，缺省 `capsule`；条目外观两形态同源（同一组状态串），差异只在外壳与条目布局：
   1. `capsule`——描边分段条（用户定 2026-12-10 去胶囊：外壳圆角回归阶梯答 `rounded-md`，`capsule` 名沿用指连续条带形态）：外壳 owns 边框与圆角，`grid w-fit grid-flow-col auto-cols-fr` + `rounded-md` + `border-hair border-border` + `overflow-hidden` + `bg-background` 配 `text-foreground`（方角裁切裁不出沿弧描边，边框必须由外壳自绘才沿圆角连续）；等宽列在 `w-fit` 上解析为最宽标签宽，组条随内容取宽；条目 `flex`、透明底、随列等宽、`rounded-none`、px 退回基础档、去外框与静止阴影（外壳 owns 后条目阴影被裁无效）；相邻条目 `not-first:border-l-hair` 分隔线，避免相邻选中项的 primary 填充糊成一片。
   2. `borderless`——无壳无边框的行流：外壳 `flex w-fit max-w-full flex-wrap items-center` + 固定 `gap-2` 两轴间距（skin-rules 第 12 条换行流式组两轴都写），不设边框、圆角、背景与 `overflow-hidden`，也不再等分列、不吃 `w-full`（宽度随内容取，窄容器收到上限后按固定 gap 折行）；条目按内容取宽（`min-w-control` 保命中区）、各自 `rounded-sm`，条目间无分隔线。
2. 两形态共用条目状态：透明底配 `text-foreground`；hover 吃 accent 悬停态（并写配对前景 `accent-foreground`），门控在 `not-aria-pressed:` 上——选中项不响应 hover（2026-12-07 用户裁定：激活态给底色加深是假反馈）；按下换 primary 强色实底 + `primary-foreground` 前景色（solid 方案 = `primary` 深色档实底配 `primary-foreground` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4）；`active:crush` 保留；过渡走 `motion-frame`。
3. 条目按 `disabled || option.disabled` 选择独立禁用类串：禁用色（`bg-disabled` 配 `text-disabled-foreground`）与 `cursor-not-allowed`，不挂 hover / active；布局串随所属形态。
4. 宽度车道（用户定 2026-12-09）：两形态都随内容取宽、不铺满宿主——条体过长源于 `w-full` 把等分列拉满容器，与选项数无关；条目不再逐个设宽上限（`auto-cols-fr` 的等宽列已由最宽标签定宽，逐钮 `max-w-*` 只会让列内留空）。
5. 条目首选图标钮（用户定 2026-12-09）：组条是并列的多强调位，`label` 只放图标、经 `attrs` 传 `aria-label`，`min-w-control` + `min-h-control` 自然成方形命中区；文字标签会把组条读成单选 / 复选清单，那类语义归 Radio / Checkbox；Segment 只有一个强调部，才用文字。
6. 互不绑定的独立开关不用组条——逐个使用 `Toggle`（见 `.agents/docs/blueprints/app/ui/skins/toggle.md`）。
7. 专属令牌：无。
