# Toaster 皮肤（app/ui/skins/toast.tsx）

1. 视口：顶部居中固定（`top-4`、`max-w-112` 定档、`px-4` 边沟），`z-100`，平铺纵列 `gap-1` + `items-center`——无收起堆叠、无悬停展开（触屏没有 hover，hover-only 展开违 a11y 车道 17）；`pointer-events-none` 视口 + 卡 `pointer-events-auto`，不挡页面点击；视口背景透明（`bg-transparent`）；原生 popover 的 UA 样式显式中和——`overflow-visible` + `m-0` + `bg-transparent` + `border-0`（UA 默认 `Canvas` 底与 `solid` 边会白块显形）。
2. 卡（提示卡）：`w-fit` 宽随内容 + `max-w-full` 移动端收窄 + `px-4 py-3` + `items-start`（图标贴首行）+ `rounded-md` + `border-frame` + `shadow-hint`（轻提示层——minimal 答 elevated 档、neo 答 `none`）+ `pointer-events-auto`；`cursor-pointer`——点击暂停倒计时（骨架发 `data-tapped`）。
   - 圆角取 `md`：卡是带标题与描述的提示卡，`md` 档半径远低于卡高，形状随方案阶梯可辨；容器级 `xl` 档在矮卡上会被浏览器钳成半圆胶囊，提示卡不用。
   - 双行常显：标题 `truncate` 一行放不下即省略；描述常驻可见并按 `line-clamp-2` 折行——提示卡自带完整消息，不靠点击展形（单行 chip 在矮卡上读成胶囊，用户定 2026-12-10）。
   - 语义色（与 callout 同法）：卡底常铺语义背景色档配 `*-foreground` 文字色——缺省 info 对（`bg-info`/`text-info-foreground`，无 type 的 promise pending 同随缺省），`data-type=success` / `error→destructive` / `warning` 切对应配对（`bg-success`/`text-success-foreground` 一族）；图标与描述继承卡的文字色。
   - 背景层：卡 `isolate` 保留裁切，独立语义背景层（`absolute inset-0 -z-10 pointer-events-none isolate`）承载语义背景色；不再叠加不透明 `background` 伪元素，避免画布色盖住状态渐变后让 `<status>-foreground` 文字失去对比。
   - 悬停不换色：卡面配色恒定——语义浅底与配对文字色常驻（与 callout 一致，语义消息面不因交互换色）；可点击示能由 `cursor-pointer` 与关闭钮的悬停显现承担。
   - 无倒计时条：卡内不承载任何动态进度内容——自动消失时长由 `duration` 控制、悬停 / 点击暂停计时（行为不随视觉删除），显眼动效会捕捉注意力（1.4.11 不适用于非必需图形）；`duration: Infinity`（promise pending）无自动关闭。
   - 关闭钮：默认 `opacity-0`，hover 卡（`group-hover/toast`）、展开（`group-data-[tapped]/toast`）或自身键盘聚焦（`focus-visible`）时浮现为 `opacity-100`，右侧与首行对齐，文字色继承卡、无 hover 换色（text 钮——透明底不换面）。
   - 计时暂停：视口 hover（骨架 `data-expanded`）或卡被点击（`data-tapped`）任一即暂停倒计时。
3. 图标：`shrink-0` + `mt-0.5`（与标题首行对齐）+ `me-3`；按 `data-type` 取语义文字色——success / error / warning 各配 `*-foreground`；info 不另染。
4. 内容列：纵列 `min-w-0`；标题 `font-medium`；描述 `mt-1` + `text-sm leading-5` + `line-clamp-2`，文字色继承卡（与第 2 条一致）；卡内有动作按钮时内容右侧让位（`group-has-[button]/toast:pr-5`）。
5. 关闭钮：右上角 `p-1` 小钮 + `rounded-sm`，文字色继承卡、无 hover 换色（同第 2 条）；`::after` 外扩 44 命中。
6. 装配：`Toaster.success / error / warning / info / promise` 命令入口整包递入同一 `skinClassNames`；`root` 承载布局、边框、阴影与语义文字色，`surface` 承载语义背景色；退场时长随 `--duration-lg`（方案自答）。
7. 专属令牌：无。
