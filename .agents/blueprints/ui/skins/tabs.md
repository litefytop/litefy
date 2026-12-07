# Tabs 皮肤（app/ui/skins/tabs.tsx）

1. 根与列表：根默认 `w-full min-w-0`，不内置最大宽度；皮肤将消费者 `className` 与 `classNames.root` 经 `cn` 合并后交给骨架。横竖两轴，皮肤 wrapper `orientation` prop 解析成两套类串（默认横向——根横 `flex-col` / 纵 `flex-row`；纵向列表 `flex-col items-stretch`）。列表是组件自己的可点控件条，按 `ui/schemes/elevation.md`「归属判据」第 1 条归 background（阅读画布档），两变体同铺工具条面：`rounded-lg bg-background text-foreground shadow-surface`；横条下缘 `border-b-frame`、竖条右缘 `border-r-frame` 的条线保留；列表带 `group` 标记——箭头经 `group-data-[overflow=true]` 显形。
2. 滚动轨：横滚、隐藏滚动条——条线归列表；「此条可滚」由两端箭头说；所有宽度同一形态，放不下就横向拖动，不改布局。
3. 触发件两变体（皮肤 wrapper `variant` prop 解析成两套类串，根上发 `data-variant`；默认 `line`）：
   - `line`：`min-h-control` 命中 + `px-4 py-2`，下缘 hair 档透明底线（选中前无下划线），`text-sm` + `control-label`，落在画布上文字读 `foreground`；line 是文字态变体，不铺任何背景色（用户定 2026-12-05：用 `primary` 作前景色）。hover（未选中页）文字转 `primary-hover`（primary 的同族深化档），下横线经 `border-current` 随文字色现形；激活（`data-[state=active]`）文字转 `text-primary`（primary 深色档，亮暗档画布可读），底线随 `border-current` 同读 primary——文字与下划线同色；激活页不挂 hover。
   - `primary`：无底线、`rounded-md` 块；未选中 `text-foreground`、hover 吃 `accent` 背景档（并写它的配对前景 `accent-foreground`）；激活铺 `primary` 对（primary 深色档实底 + 配对文字色，solid 方案，用户定 2026-12-05）。
   - 禁用观感：两变体触发件按 `disabled` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。
4. 箭头：44 方（`min-h-control min-w-control`）+ `rounded-md`，落在画布上显式读 `foreground`；到边禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`。
5. 内容体：自有表面、落每个 tabpanel——`w-full rounded-lg bg-background p-4 text-base leading-body`，铺 `background` 阅读画布档，承载面自铺实底、不透明随宿主；消费方经 `panelClassName` 铺自己的面时经 `cn` 合并覆盖默认底。
6. 专属令牌：无。
