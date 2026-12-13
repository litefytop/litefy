# Tabs 皮肤（app/ui/skins/tabs.tsx）

做什么：Tabs 皮肤——根默认 `w-full min-w-0`，不内置最大宽度；皮肤将消费者 `className` 与 `classNames.root` 经 `cn` 合并后交给骨架。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [tabs](../components/tabs.md) — 使用其 `Tabs`、`TabsOrientation`、`TabsProps`

## 步骤

1. 根与列表：根默认 `w-full min-w-0`，不内置最大宽度；皮肤将消费者 `className` 与 `classNames.root` 经 `cn` 合并后交给骨架。横竖两轴，皮肤 wrapper `orientation` prop 解析成两套类串（默认横向——根横 `flex-col` / 纵 `flex-row`；纵向列表 `flex-col items-stretch`）。变体 × 方向按两维查表选串（用户定 2026-12-13）：`triggerClassesByVariant` / `triggerDisabledClassesByVariant` / `listClassesByVariant` / `scrollerClassesByVariant` 与 `rootClassesByAxis`，槽位只做一次索引，不用嵌套三元；新增变体只加一行，六个分支不会指数膨胀。列表是组件自己的可点控件条，带 `group` 标记——箭头经 `group-data-[overflow=true]` 显形。三形态（`line` / `button` / `card`）按 Semi Design Tabs 复刻（用户定 2026-12-11，`variant` prop 解析成类串，根上发 `data-variant`，缺省 `line`）；Semi 第四形态 `slash` 斜线式已撤（用处少，用户定 2026-12-12），browser / muted 变体撤（2026-12-11 用户裁定）；Semi 色档到令牌的映射：`text-0`→`text-foreground`、`fill-0` 悬浮底→`accent` 对、`primary-light` 选中底→solid 律 `primary` 对（2026-12-05 solid 方案，用户定 2026-12-11 映射确认）、`--semi-color-border`→`border`；Semi 的次级灰字档 `text-2` **不映射到 `muted-foreground`**——触发件落在画布上、没有次要背景，未选中读 `typo-secondary`（画布次级墨，随日 / 夜换值），激活读 `foreground`，层级由墨色档 + 字重 + 标示线三层承担（用户定 2026-12-12：次要文本色必须跟随次要背景使用，夜间亮面墨色落到深画布上就看不见）；几何不走 Semi 线性值，控高与内距沿用控件车道（`min-h-control` + `px-4 py-2`）。
2. `line`（线条式，横向）：条 `border-b border-border` 走满条宽直角线（2026-12-10 直角裁定沿用），无阴影无底色；触发件 `border-b-2 border-b-transparent` 标示线常驻占位——未选中 `typo-secondary`，hover 转 `text-foreground` 且标示线现形读 `border-border`（Semi 灰线 hover），激活转 `text-foreground` + `font-strong` + 标示线 `border-b-primary`，激活项不挂 hover。`line`（纵向）：条 `border-r border-border`；触发件 `border-s-2 border-s-transparent`，hover 转 `bg-accent` 对 + 标示线现形，激活铺 `primary` 对（solid）+ `font-strong` + 标示线 `border-s-primary`。
3. `button`（按钮式）：条无描边无底色，横 `gap-x-2` / 纵 `gap-y-2`；触发件 `rounded-md` 块状——未选中 `typo-secondary`，hover 吃 `accent` 对，激活铺 `primary` 对（solid）+ `font-strong`。
4. `card`（卡片式）：条上横 `border-b` / 纵 `border-e` 发丝线以 `before:` 伪元素画在条内（`before:absolute` 落条底 / 条右缘）——伪元素先于定位触发件绘制，激活页自铺底色可盖住自己那一段线完成「与内容体相连」。横向条 `items-stretch`、滚动轨 `items-stretch pb-px`；触发件 `relative`（盖线前提）+ `rounded-t-md` + `border-x border-t border-transparent`（纵向 `rounded-l-md` + `border-y border-s border-transparent`），全部触发件 `-mb-px`（纵向 `-me-px`）探进滚动轨的 1px 内距贴住发丝线，几何不随状态变；未选中 `typo-secondary`，hover 吃 `accent` 对，激活 `bg-background text-foreground` + `border-border` + `font-strong`（Semi 卡片选中 = 内容体同色相连）。卡式内容体与条零间距贴接由消费方经 `panelClassName` 自答（皮肤内容体不画边框）。
5. 禁用观感：各形态触发件按 `disabled` 选择独立禁用类串——`line` 换 `text-disabled-foreground`（标示线保持透明）、`button` / `card` 换禁用色与 `cursor-not-allowed`（`button` 另铺 `bg-disabled`），均不挂 hover / active。
6. 箭头：44 方（`min-h-control min-w-control`）+ `rounded-md`，落在条上显式读 `foreground`；到边禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`。
7. 内容体：`w-full p-4 text-base leading-body`，不再自有表面（Semi 面板画布直读，卡式的「相连」依赖消费侧同底）——消费方经 `panelClassName` 自铺面时经 `cn` 合并覆盖。
8. 专属令牌：无。
