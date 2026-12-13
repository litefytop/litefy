# Radio 皮肤（app/ui/skins/radio.tsx）

做什么：Radio 皮肤——label 行盒承担 44 下限（`min-h-control`），隐藏 input 保持 `size-6` 小方块居中（`opacity-0`）；隐藏 input 显式 `cursor-pointer`；禁用态由 `disabled` 选择独立禁用类串，input 与 label 显式挂 `cursor-not-allowed`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [radio](../components/radio.md) — 使用其 `Radio`、`RadioGroup`、`RadioProps`、`RadioGroupProps`

## 步骤

1. 命中区车道：label 行盒承担 44 下限（`min-h-control`），隐藏 input 保持 `size-6` 小方块居中（`opacity-0`）；隐藏 input 显式 `cursor-pointer`；禁用态由 `disabled` 选择独立禁用类串，input 与 label 显式挂 `cursor-not-allowed`。
2. 圆环：`size-4`（16px 可见环，与 Checkbox 指示框同档）+ `rounded-pill` + `border-hair` 描边——未选中空心（`bg-background` background不透明衬底只显描边，理由同 Checkbox 指示框第 2 条）+ `shadow-unchecked` 外环（画布色间隙 2px + `muted-foreground` 外环 2px，与 `shadow-checked` 同构——足迹同 24px，点击只换色填充不跳尺寸；环色取 `muted-foreground`：比 `primary` 选中环轻一档，层级不倒）；选中实心（`:has(:checked)`）免边框、`bg-primary`（primary 深色档实底，solid 方案，同 Checkbox，契约见 schemes/base.md 职责 4）填满 16px 全盘（neon 4px 边框档只留 8px 内点，实心态去边框，用户定 2026-11-22）+ 共享 `shadow-checked` 双层光环（画布色间隙 + 主色外环，与 ColorSwatch 激活态同一角色），无圆点零件；`has-[:focus-visible]:focus-ring-halo` 焦点环（状态环让位档，见 `.agents/docs/schemes.md`「共享角色类」第 6 条：焦点环只画 outline、落在 `shadow-unchecked` / `shadow-checked` 的 0–4px 足迹之外，两层共存、聚焦不擦掉外环）；`motion-frame` 过渡束。
3. label 行：字号行高方案自答 + `font-field` + `gap-x-4`；禁用（`:has(:disabled)`）选择独立禁用类串，使用 `disabled` / `disabled-foreground` 与 `cursor-not-allowed`。
4. RadioGroup：方向为皮肤 wrapper 自有 `orientation` prop（骨架不收方向），解析成两套类串——纵向默认紧贴栈（禁纵向间距）；横向换行铺开，横向允许 `gap-x-4`。
5. 组标签：格式与 Field label 同档（`block ps-2 select-none text-sm control-label`），与选项间 4px（`mb-1`）；横向取向时 `w-full` 独占首行。
6. 覆盖折入：Radio 的 `className` 折进 label 槽、Group 的外观合进每个 option——自装式的选项仍保圆环。
7. 紧凑档位 `size`：`"regular"`（默认）与 `"compact"` 两档，`Radio` 与 `RadioGroup` 同收（Group 透传给每个 option）。compact 是原生档（用户定 2026-12-10）——input 不再隐藏、去掉绝对定位命中区，直接以浏览器原生 radio 外观呈现（`size-3.5` 定档 14px，选中色 `accent-primary`），indicator 不自绘（类串置空），label 行 `min-h-7`（28px 行高）+ `gap-x-2`；焦点环由浏览器原生绘制、皮肤零焦点类；禁用档同规则独立组串：input `cursor-not-allowed`（禁用观感交原生），label `text-disabled-foreground` + `cursor-not-allowed`。
8. 专属令牌：无。
（frame 阴影）承载面阴影并入 `--shadow-unchecked`（引用 var(--shadow-frame)，随各案 frame 值走），不再单独挂 shadow-frame 类——可交互件必有阴影（neo design.md 阴影律）由令牌组合承担。
