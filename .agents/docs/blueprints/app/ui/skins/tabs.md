# Tabs 皮肤（app/ui/skins/tabs.tsx）

做什么：Tabs 皮肤——根默认 `w-full min-w-0`，不内置最大宽度；皮肤将消费者 `className` 与 `classNames.root` 经 `cn` 合并后交骨架。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [tabs](../components/tabs.md) — 使用其 `Tabs`、`TabsOrientation`、`TabsProps`

## 步骤

1. 根与列表：根默认 `w-full min-w-0`。横竖两轴，皮肤 wrapper 由 `orientation` prop 解析两套类串（默认横向——根横 `flex-col` / 纵 `flex-row`；纵向列表 `flex-col items-stretch`）。变体 × 方向按两维查表选串：`triggerClassesByVariant` / `triggerDisabledClassesByVariant` / `listClassesByVariant` / `scrollerClassesByVariant` 与 `rootClassesByAxis`，槽位只做一次索引。列表带 `group` 标记——箭头经 `group-data-[overflow=true]` 显形。三形态（`line` / `button` / `card`，`variant` prop 解析成类串，根上发 `data-variant`，缺省 `line`）；色档映射：`text-0`→`text-foreground`、悬浮底→`accent` 对、选中底→solid 律 `primary` 对、`--semi-color-border`→`border`；未选中读 `typo-secondary`，激活读 `foreground`；几何 `min-h-control` + `px-4 py-2`。
2. `line`（线条式，横向）：条 `border-b border-border` 走满条宽直角线，无阴影无底色；触发件 `border-b-2 border-b-transparent` 标示线常驻占位——未选中 `typo-secondary`，hover 转 `text-foreground` 且标示线读 `border-border`，激活转 `text-foreground` + `font-strong` + 标示线 `border-b-primary`，激活项不挂 hover。`line`（纵向）：条 `border-r border-border`；触发件 `border-s-2 border-s-transparent`，hover 转 `bg-accent` 对 + 标示线现形，激活铺 `primary` 对 + `font-strong` + 标示线 `border-s-primary`。
3. `button`（按钮式）：条无描边无底色，横 `gap-x-2` / 纵 `gap-y-2`；触发件 `rounded-md` 块状——未选中 `typo-secondary`，hover 吃 `accent` 对，激活铺 `primary` 对 + `font-strong`。
4. `card`（卡片式）：条上横 `border-b` / 纵 `border-e` 发丝线以 `before:` 伪元素画在条内（`before:absolute` 落条底 / 条右缘）；横向条 `items-stretch`、滚动轨 `items-stretch pb-px`；触发件 `relative` + `rounded-t-md` + `border-x border-t border-transparent`（纵向 `rounded-l-md` + `border-y border-s border-transparent`），全部触发件 `-mb-px`（纵向 `-me-px`）探进滚动轨的 1px 内距贴住发丝线；未选中 `typo-secondary`，hover 吃 `accent` 对，激活 `bg-background text-foreground` + `border-border` + `font-strong`。内容体与条零间距贴接由消费方经 `panelClassName` 自答。
5. 禁用观感：各形态触发件按 `disabled` 选独立禁用类串——`line` 换 `text-disabled-fg`（标示线保持透明）、`button` / `card` 换禁用色 + `cursor-not-allowed`（`button` 另铺 `bg-disabled`），均不挂 hover / active。
6. 箭头：44 方（`min-h-control min-w-control`）+ `rounded-md`，显式读 `foreground`；到边禁用独立禁用类串。
7. 内容体：`w-full p-4 text-base leading-body`，不自有表面——消费方经 `panelClassName` 自铺面时经 `cn` 合并覆盖。
8. 专属令牌：无。