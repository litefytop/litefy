/* 消费方形态的类型探针：只参与 tsc（tests 在 tsconfig include 里），vitest 不会执行。
   皮肤给 size 重新声明时若退回 `Props & { size?: … }` 的交叉写法，Props 自带的
   `size?: number` 会把 size 压成 never，这里先报 TS2322——仓库里没有 <Checkbox size>
   调用点，缺了这份探针就没人拦。 */
import { Checkbox, CheckboxGroup, Input, NativeSelect } from "@/ui/skins";

export function SkinPropsProbe() {
  return (
    <div>
      <Checkbox size="compact">compact</Checkbox>
      <CheckboxGroup size="compact" options={[{ label: "a", value: "a" }]} />
      <Input size="compact" />
      <NativeSelect size="compact" options={[{ label: "a", value: "a" }]} />
    </div>
  );
}
