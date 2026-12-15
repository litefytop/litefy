# NumberStepper 皮肤（app/ui/skins/number-stepper.tsx）

做什么：NumberStepper 皮肤——服务数字步进器（`components/number-stepper.md`）：独立三格壳，不装配 Field；与数字输入框壳（skins/number-field.md）分文件（用户定 2026-12-11 拆分）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [field](./field.md) — 使用其 `fieldClassesByState`
- [number-stepper](../components/number-stepper.md) — 使用其 `NumberStepper`、`NumberStepperProps`

## 步骤

1. 服务数字步进器（`components/number-stepper.md`）：独立三格壳，不装配 Field；与数字输入框壳（skins/number-field.md）分文件（用户定 2026-12-11 拆分）。
2. 壳：`w-fit max-w-full` + `rounded-md border-frame`（描边留壳上，透明面）+ `min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame`，`inline-flex` 三格、组内后代强制 `m-0`；窄容器随 `max-w-full` 让位；名义 3 格加框距与边框（`w-control` 基准）。
3. 步进钮：两端 `w-control` 竖条（`--width-control` 派生自 `--height-control`）+ 自带完整描边（`border-control` + `border-border`）+ 透明底，文字色继承壳；贴壳侧两角读 `--radius-field-inner`（start 侧 `rounded-s-(--radius-field-inner)`、end 侧 `rounded-e-(--radius-field-inner)`，贴值区一侧直角）；命中区即盒子；hover 吃 `accent` 背景档 + 配对前景 `accent-fg`，按下沿 `--translate-crush` 压平；± 字形 `size-4`；禁用挂 `pointer-events-none`（原生 `disabled` 保留），颜色由壳承担。
4. 值区：输入无边框、透明融入壳面，继承壳前景色；定档车道 `w-control` 与步进钮同宽、零运行期计算，超宽内容框内横向滚动，值文本 `text-center tabular-nums`；选区 `primary` 背景 + `primary-fg` 前景；禁用挂 `pointer-events-none`（原生 `disabled` 保留）；`placeholder:text-inherit`；开发者改大 `max` 时自行经 `classNames.root` 加宽值区。
5. 禁用壳：`fieldClassesByState(true)` 底串 + `bg-disabled` 面与 `shadow-frame` 叠加（与数字输入框禁用档同源），步进钮与值区不再挂正常态 hover / active 类。
6. 专属令牌：无。
- 组合导出 `stepperSkinProps({ disabled })`：整包注入壳串与槽位串（`NumberStepper` 皮肤本体也经它取串）。
