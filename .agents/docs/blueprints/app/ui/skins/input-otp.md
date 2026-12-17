# InputOtp 皮肤（app/ui/skins/input-otp.tsx）

做什么：InputOtp 皮肤——一排单字符输入，`flex w-full items-center justify-center` + `gap-x-2`；`w-full` 让组在窄容器里随父收缩不超宽，`justify-center` 在宽容器把顶到 44px 上限的格子组居中。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [input-otp](../components/input-otp.md) — 使用其 `InputOtp`、`InputOtpProps`

## 步骤

1. 组：同「做什么」。
2. 槽位：与 Input 字段同框——`h-control` 恒 44px、宽目标 `max-w-[var(--width-control)]`（44px）+ `flex-1 min-w-0`、`rounded-md` 圆角、`border-hair` 描边、底色方案自答 + `shadow-frame` 浮起，`text-label` + 最重字重、居中，`motion-frame`。
3. 焦点：槽自带读法（边 + 底 + 文字色 + 影一起换，方案自答）——一边答描边 + 阴影、一边答整格换底色；不挂 focus-ring。
4. 无效态：`aria-invalid` 逐槽由骨架发——边与危险环挂 `field-invalid` 角色类（见 `schemes.md`「共享角色类」第 3 条），文字转 `destructive` 单轴自挂。
5. 禁用观感：槽按 `disabled` 选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂 hover / active。
6. 专属令牌：无——焦点与无效读法为共享字段档。