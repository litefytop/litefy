# NumberRangeInput 骨架（app/ui/components/number-range-input.tsx）

- 职责：紧凑数字区间输入（参考 TDesign React RangeInput）：一个字段框内两个数字输入框、中间 `-` 分隔符；专供 Filter 数值段等紧凑场景，不替代双 NumberField 表单形态。

## 布局 / 结构

- 导出：`NumberRangeInput`、`NumberRangeValue`、`NumberRangeInputProps`
- 根为字段框组（外观全由皮肤经 `className` 注入），内直排：起始 input → `-` 分隔符 span → 结束 input；无标签、无卡片包装
- 两个 input 原生元素：`inputMode="numeric"`，`maxLength` 由调用方传（Filter 按字段上限位数给，默认上限 99999 即 5 位）；宽度由皮肤钉死为 5 字符档（`w-[5ch]`，`值不大于 5 个文字`），文字居中
- `aria-label` 复用占位文案（起始/结束各一），分隔符 `aria-hidden`

## 行为 / 状态

- `value: NumberRangeValue = { start: string | null; end: string | null }`，受控；任一 input 输入即 `onValueChange` 回传整对（空串归 `null`）
- `disabled` 组级禁用：根发 `data-disabled`，两个 input 原生禁用
- 槽位：`classNames.input` / `classNames.separator`；`className` / `style` 落根
