# Input 皮肤（app/ui/skins/input.tsx）

做什么：Input 皮肤——字段壳正本在 `skins/field.md`：`fieldClasses` = `relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame border-border borderless:border-0`，**透明面**（不写 `bg-background`、不写 `shadow-frame`），`focus-within:focus-ring` 与 `field-invalid` 角色类挂根，`relative` 是浮层与三槽的定位锚点。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldAddonClasses`、`fieldClassesByState` 等
- [input](../components/input.md) — 使用其 `Input`、`InputProps`

## 步骤

1. 字段壳：本文件从 `./field` 导入共享类串，不另写壳外观（不再代为再导出，宿主直连 `./field`）；旧 `<fieldset>` + legend 缺口机制不复活。禁用态走 `fieldDisabledClasses`（`cursor-not-allowed select-none border-border text-disabled-fg`，不写 `bg-disabled`，不保留正常态焦点类）。
2. 无 label 不留位：裸 Input 与字段模式共用同一档输入区类串，只在 label 有内容时额外挂 `fieldFloatingLabelClasses`——空串 / `null` / `false` 视为无标签；壳高恒 `min-h-control`；仅 description / validate 而无 label 同走无浮层档。
3. 焦点双通道：`focus-within` 换壳读法——描边 + 阴影表达与背景换档二选一由方案答；本档以描边为主。
4. 无效态：挂 `field-invalid` 角色类（`data-invalid` / `aria-invalid` 双 hook 边转 `destructive-independent`、focus-within 叠危险环，见 `schemes.md`「共享角色类」第 3 条）。
5. 内层输入：透明融入壳面，继承壳前景色；`min-w-0 grow basis-0 self-stretch border-0 px-3 focus:outline-hidden` + `font-field`；值区 padding 恒定；字段模式不用 `placeholder`（骨架在有 label 时不写该属性），皮肤只保留单一输入区类串（`placeholder:text-inherit` 供裸用）；选区 `primary` 背景 + `primary-fg` 文字；禁用由壳级禁用类串替换正常焦点与颜色类，内层输入显式 `pointer-events-none`（原生 `disabled` 保留）。
6. 前后置插件槽（leading / trailing）：`inline-flex` + `px-3` + 透明底，文字色继承壳；可见盒两轴下限 `min-h-[var(--height-field)] min-w-[var(--height-field)]`，`-my-px` 出血到壳外缘不撑高。压缩链固定：后缀先让位但仍守正方体下限（`min-w-[var(--height-field)] overflow-hidden`）→ 内容区（`grow basis-0`）→ 前缀锁死（`shrink-0`）；外壳 `w-full min-w-0 max-w-[20rem]`。插件与输入区 padding 恒定。
7. 组合导出：`fieldClassesByState` / `fieldAddonClasses` / `fieldTrailingClasses` / `fieldInputClasses` / `fieldInputDisabledClasses` 自 `./field` 导入，`inputPartClasses`（槽键 `field` / `root` / `leading` / `trailing`）+ `fieldChromeClasses` / `fieldFloatingLabelClasses` 合成装配面。悬浮真值只读 headless `Field` 的 `data-float`。
8. 专属令牌：无。
9. 尺寸档位 `size`：`"regular"`（默认）与 `"compact"`。紧凑档只换几何——字段壳叠 `rounded-none`、经 `compactHeightClasses` 重答 `[--height-control:var(--height-compact)] [--height-field:var(--height-compact)]`（28px）；内层输入、前后置插槽随令牌自适应，颜色、内距与交互不变。`size` 由消费方显式传，不做全局作用域。