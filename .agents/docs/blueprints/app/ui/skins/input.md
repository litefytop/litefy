# Input 皮肤（app/ui/skins/input.tsx）

做什么：Input 皮肤——字段壳（共享正本，用户定 2026-12-09 字段框 Field）：字段框类串的正本在 `skins/field.md`——`fieldClasses` = `relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**（不写 `bg-background`、不写 `shadow-frame`），`focus-within:focus-ring` 与 `field-invalid` 角色类挂根，`relative` 是浮层与三槽的定位锚点。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldAddonClasses`、`fieldClassesByState` 等
- [input](../components/input.md) — 使用其 `Input`、`InputProps`

## 步骤

1. 字段壳（共享正本，用户定 2026-12-09 字段框 Field）：字段框类串的正本在 `skins/field.md`——`fieldClasses` = `relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**（不写 `bg-background`、不写 `shadow-frame`），`focus-within:focus-ring` 与 `field-invalid` 角色类挂根，`relative` 是浮层与三槽的定位锚点。本文件从 `./field` 导入共享类串，不另写壳外观（不再代为再导出，宿主直连 `./field`）。旧的 `<fieldset>` + legend 缺口机制不复活。禁用态走 `fieldDisabledClasses`（`cursor-not-allowed select-none border-border text-disabled-foreground`，不写 `bg-disabled` 填充块、不保留正常态焦点类）。
2. 无 label 不留位（门禁沿用）：裸 Input 与字段模式共用同一档输入区类串，只在 label 有内容时额外挂 `fieldFloatingLabelClasses` 浮层——空串 / `null` / `false` 视为无标签，不挂浮层标签，壳高恒 `min-h-control`，壳上不得出现标签空位；仅 description / validate 存在而无 label 同走无浮层档。
3. 焦点双通道：`focus-within` 换壳读法——描边 + 阴影表达与背景换档二选一由方案答；本档以描边为主。
4. 无效态：挂 `field-invalid` 角色类（`data-invalid` / `aria-invalid` 双 hook 边转 `destructive-foreground`、focus-within 叠危险环，定义见 `.agents/docs/schemes.md`「共享角色类」第 3 条）。
5. 内层输入（输入元素，透明融入壳面）：不自绘背景与文字色，继承壳的前景色；`min-w-0 grow basis-0 self-stretch border-0 px-3 focus:outline-hidden` + `font-field`；值区 padding 恒定（用户定 2026-12-09：聚焦不抖——浮起的只有标签，输入文字全程钉在值线）；字段模式不使用 `placeholder`（骨架在有 label 时不写该属性），皮肤只保留单一输入区类串（`placeholder:text-inherit` 供裸用），无 label 专用 `placeholder:text-transparent` 档位；裸用输入的原生 placeholder 继承壳前景色；选区 `primary` 背景 + `primary-foreground` 文字；禁用由壳级禁用类串替换正常焦点与颜色类，内层输入显式 `pointer-events-none`（原生 `disabled` 保留）。
6. 前后置插件槽（leading / trailing）：`inline-flex` + `px-3` 呼吸 + 透明底，文字色继承壳；可见盒两轴下限等于字段高度（`min-h-[var(--height-field)] min-w-[var(--height-field)]`：44 档 44×44、33 档 33×33），`-my-px` 出血到壳外缘不撑高。压缩链固定：后缀先让位但仍守正方体下限（`min-w-[var(--height-field)] overflow-hidden`）→ 内容区（`grow basis-0`）→ 前缀锁死（`shrink-0`）；外壳宽度 `w-full min-w-0 max-w-[20rem]` 封顶 320px。插件与输入区 padding 恒定（图标与值文字同轴居中，浮起时不位移），插件宽度不参与任何计算。
7. 浮动提示（`fieldHintClasses`）：字段右上绝对定位的底色浮签——`accent` 背景 + 发丝边 + `text-xs` + `tracking-label` / `case-label` + `shadow-subtle`，由 `peer-focus-visible` 显形，`pointer-events-none`。
8. 组合导出：`fieldClassesByState` / `fieldAddonClasses` / `fieldTrailingClasses` / `fieldInputClasses` / `fieldInputDisabledClasses` 自 `./field` 导入，`inputPartClasses`（槽键 `field` / `root` / `leading` / `trailing`）+ `fieldChromeClasses` / `fieldFloatingLabelClasses` 合成装配面。悬浮真值只读 headless `Field` 的 `data-float`（前缀 / 聚焦 / 有内容任一成立即 `up`），皮肤不再用兄弟选择器另算、不再需要常浮串 `fieldFloatingLabelPinnedClasses`。
9. 专属令牌：无。
10. 尺寸档位 `size`（用户定 2026-12-10）：`"regular"`（默认）与 `"compact"` 两档。紧凑档只换几何——字段壳叠 `rounded-none`（与筛选面板同口径，不圆角）、把 `--height-control` / `--height-field` 两枚令牌压到 `1.75rem`（28px，与紧凑按钮 `h-7` 齐高）；内层输入、前后置插槽随令牌自适应，颜色、内距与交互一律不变。用于表格工具栏、筛选面板等紧凑行中的裸输入。`size` 由消费方显式传，不做全局作用域（shadcn 口径，同 `skins/button.md` 第 2 条）。
