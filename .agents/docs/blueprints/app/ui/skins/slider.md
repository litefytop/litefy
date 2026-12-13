# Slider 皮肤（app/ui/skins/slider.tsx）

做什么：Slider 皮肤——单皮肤双变体，`data-variant` 切换（Button 同款车道：显式声明 + 透传根节点 + 皮肤读取）——`default` 细轨 + 球形拇指、一行结构（标签 / 轨道 / 值同轴流内排布）；`cell` 整行/整列即轨道 + 透明拇指带 `::after` 细竖条指示、`primary` 弱色调填充、标签与值裸排挂轨道内部两端。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [slider](../components/slider.md) — 使用其 `Slider`、`SliderProps`

## 步骤

- 定位：单皮肤双变体，`data-variant` 切换（Button 同款车道：显式声明 + 透传根节点 + 皮肤读取）——`default` 细轨 + 球形拇指、一行结构（标签 / 轨道 / 值同轴流内排布）；`cell` 整行/整列即轨道 + 透明拇指带 `::after` 细竖条指示、`primary` 弱色调填充、标签与值裸排挂轨道内部两端。文本仅横向承载：纵向两变体均无标签，value 独占读数（default 悬于列上方、cell 顶部居中横排）。两变体共享骨架行为（绝对映射、键盘、整行按下即拖、Esc 撤回）；增量气泡槽位两变体均不启用。
- 面拆分（用户定 2026-12-13 收冲突域）：`sliderFaces` 以变体为键，每面自带 `root(vertical)`、`slots({ vertical, hideIndicator })` 与骨架行为参数 `labelPlacement`（default `outside` / cell `inside`）。槽位不再按 `variant` 逐槽三元选择——加第三套外观只加一个面，既有面不动；皮肤替骨架定的唯一行为参数就是 `labelPlacement`，集中在这一处声明。
- 定向：皮肤不设方向默认——`orientation` 未传时原样透传，由骨架默认横向渲染；纵向必须显式传 `orientation="vertical"`；方向类由 wrapper 读 `orientation` 解析成两套类串选取（未传按横向，与骨架默认一致），不发方向标记；皮肤不做任何视口宽度或指针类型自适应（触屏需要纵向由消费者按媒体查询或 JS 显式设置）；两变体一致。
- 值显示默认：值文本默认显示，`hideValue` 显式隐藏（数值已由相邻控件展示时避免重复）——两变体一致，无兜底分支。
- 禁用观感：根与滑块按 `disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，两变体共享；动作由原生 disabled 阻断，不使用 inert。

### 硬约束（长期决策，禁止删除）

以下两条是长期设计决策而非缺陷，任何重构、整固、迁移必须原样保留，禁止移除或改写：

1. cell 变体拇指本体恒纯透明——无底色、无描边、无阴影、无增量气泡、无 `focus-visible` 焦点环，本体元素内任何形态、任何状态下不得有一点颜色；唯一可见形态是 `::after` 细竖条位置指示（横向 3px 宽竖条、纵向 3px 高横条，`rounded-pill` + `primary` 色，锚在拇指中心即填充末端），禁用态换 `disabled-foreground` 色；除该 `::after` 外不得给拇指补回上述任何一项。仅适用 cell 变体，default 变体不受此条约束。
2. 方向恒定——皮肤不得按视口宽度或指针类型改写方向：`orientation` 未传恒按横向渲染（骨架默认，见定向），纵向只能显式传 `orientation="vertical"`；不得重新引入触控或断点自适应默认。

### default 变体

1. 根：flex 布局容器——横向 `w-full max-w-80 flex items-center gap-3`（标签、轨道、值同行；整行上限 20rem，与字段控件 20rem 同上限，用户定 2026-12-10——上限压根不压轨道，宽容器里整行随容器收缩居中，需要更宽由消费者覆盖根的 `max-w`），纵向 `flex flex-col-reverse items-center gap-3`（DOM 序 track → value 经列序翻转呈现为值上、轨下；纵向无标签）；根恒挂 `min-w-0 max-w-full` 收缩护栏，不设固定最小宽。
2. 轨道：随轴自承粗细——横向走区间车道（delivery `references/skin-rules.md` 第 16 条第 3 项）：`h-1` 轨厚 + `w-80` 首选长度 + `grow` 吃余量 + `min-w-0` 让位同轴兄弟（横向封顶由根承担，见第 1 条；`shrink-0` 只挂纵向）；纵向 `w-1` 轨厚 + `h-64` 长度档 + `shrink-0` 防被压缩（轨厚与长度都走数字乘道、随 `--spacing` 逐案缩放）；`rounded-pill` 胶囊 + `bg-track` 轨道底色（用户定 2026-12-10 方案 B：从 `bg-muted` 改——`muted` 随快照可选、可能与画布近似，凹槽改读从画布派生的共享令牌 `--track`）+ `shadow-track` 上缘内阴影（做「槽底暗 + 上缘暗影」双层凹陷，色源 `var(--shadow-ink)`，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」）、无额外描边（细轨清面，参考 HeroUI 轨道形态）；`touch-none select-none` 交由拖拽。禁用态整条换 `bg-disabled`、不叠 `shadow-track`。
3. 填充：`rounded-pill` + `primary` 品牌色；位置与尺寸由骨架内联（运行期值）。
4. 拇指：`size-[1.5rem]` 圆球（视觉 24×24，定值三案同值）+ `border-frame border-border` 发丝描边 + `bg-background` background实底（压住轨道与填充）+ `shadow-base` 浮起，`cursor-grab` / 按下 `cursor-grabbing`，禁用选择独立禁用类串并挂 `cursor-not-allowed`，不挂 grab / active；hover 不升阴影（Motion §4 小控件车道），active 换 `accent` 背景色；`motion-frame` 过渡束；命中区走方案 `thumb-hit` utility（`::after` 外扩回 44×44，`inset: calc(50% - var(--height-control)/2)`）——视觉盒保持小球；`focus-visible:focus-ring` 焦点环。
5. 标签：仅横向渲染——横向位于轨道始端（`shrink-0 whitespace-nowrap`）；纵向骨架不渲染 label 节点（垂直滑块配外部图标，命名走 `aria-label`）；文字 `foreground` 角色；可传可不传，不传时无占位。
6. 值：流内同行/同列排布——横向位于轨道末端（`shrink-0 whitespace-nowrap`）、纵向悬于轨道上方（列序始端）；`text-xs` + `tabular-nums` + `foreground` 角色；`aria-hidden` 不进无障碍树，`pointer-events-none` 不挡命中；默认渲染，`hideValue` 时不渲染。
7. 值气泡（增量提示）：本变体不启用——拇指恒可见，拖拽反馈由拇指移动承担，`hidden` 恒隐（骨架仍渲染空槽，槽位由各变体自定启用）。

### cell 变体

- 形态：厚轨道 + 透明拇指（`::after` 细竖条指示）；标签与值裸排文字绝对定位在轨道内部，横向分列两端；纵向无标签，value 顶部居中横排；填充为 `primary` 弱色调，文字直接叠在轨道面与弱填充上，`*-foreground` 配对令牌保证对比度，不垫底景补丁。

1. 根：横向 `w-full min-w-0 max-w-80`（上限 20rem，与 default 变体及字段控件同上限），纵向 `w-fit min-w-0 max-w-full`；轨道自身承担 cell 外观，根不再额外制造 gap。
2. 轨道：横向 `h-control w-full min-w-0` 厚轨（随根伸缩，封顶由根承担，见第 1 条）、纵向 `w-control h-64 shrink-0` 厚列；`rounded-sm` + `border-frame border-border` + `bg-track typo-secondary`（用户定 2026-12-10 方案 B：底色从 `bg-muted` 改读 `--track`；轨道上不铺次要背景，文字槽统一读画布次级墨 `typo-secondary`，配对门禁不纳入 `track`）+ `shadow-frame` + `overflow-hidden` 裁切填充（方形端头在圆角壳内收边，任意进度不出壳）；cell 轨已有 `shadow-frame` 承载壳层阴影，不另叠 `shadow-track`（避免两套阴影打架，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」）；`touch-none select-none` 交由拖拽；焦点由 `focus-within:focus-ring` 在轨道壳上显示，thumb 本体仍保持零颜色。
3. 填充：`primary` 弱色调 `bg-primary/15`（示例值，弱到文字可直接叠读；primary 深色档的透明派生，solid 方案，用户定 2026-12-05），方形端头不设圆角——填充末端边缘即进度扫掠线；位置与尺寸由骨架内联（运行期值）；禁用改 `bg-disabled`。
4. 拇指：本体纯透明（见硬约束第 1 条）——无底色、无描边、无阴影、不挂 `focus-visible` 焦点环，`outline-none` 压掉浏览器默认聚焦描边（不得按无障碍车道恢复）；唯一可见形态为 `::after` 细竖条：横向 `after:h-5 after:w-[3px]` 竖条、纵向 `after:h-[3px] after:w-5` 横条（示例值），`after:rounded-pill` + `after:bg-primary`（solid 方案），禁用 `after:bg-disabled-foreground`，`after:content-['']` 锚定拇指中心；横向盒 `h-control × w-6` 全轨厚命中列、纵向盒 `w-control × h-6` 全轨宽命中带；拖拽反馈由常显值文本与填充末端承担；键盘焦点由轨道 `focus-within` 环表达；`cursor-grab` / 按下 `cursor-grabbing`。
5. `hideIndicator` 布尔开关（用户定 2026-11-30）：细竖条默认恒显——它同时服务低视力用户定位填充末端；`hideIndicator` 显式隐藏时皮肤在 thumb 正常与禁用两串都拼 `after:hidden`，是硬约束第 1 条「唯一可见形态」的消费方退出通道——隐藏后位置判断退回值文本与填充末端色块，语义值仍由骨架 `aria-valuenow` 承担，读屏不受影响。prop 由皮肤解构消费、不透传骨架（与 `data-variant` 同车道），仅 `cell` 变体生效，`default` 变体拇指本体可见、无此概念。
6. 标签：仅横向——轨道内部绝对定位 `start-0`；`px-3 py-1 text-xs typo-secondary` 裸排（无底景补丁），禁用改 `text-disabled-foreground`；保留 label 点击聚焦，`pointerdown` 由骨架阻止轨道映射；纵向骨架不渲染 label 节点。
7. 值：轨道内部绝对定位——横向 `end-0`，纵向 `top-0 inset-x-0 text-center` 横排（不设竖排书写，数字不旋转）；`px-3 py-1 text-xs tabular-nums typo-secondary` 裸排（无底景补丁），禁用改 `text-disabled-foreground`；`aria-hidden` 不进无障碍树，`pointer-events-none`。
8. 增量气泡：本变体不启用——常显值文本与细竖条已承担位置与变化反馈，`hidden` 恒隐（骨架仍渲染空槽，槽位由各变体自定启用）。

专属令牌：无。
