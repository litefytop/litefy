# Card 卡面（app/ui/schemes/base.css 的 `@utility card` / `@utility card-button`）

蓝图：`schemes.md`「共享角色类」第 5 条跨组件角色清单。

1. 定位：无组件、无导出、无安装、无 registry 条目——类名即约定。原生元素挂 `card` 得卡框，可点元素叠 `card-button` 得交互态；CardSelect / PreviewCard 的卡面、站点 card-link 与 demo 均引 `card` 类。
2. `@utility card` 只答卡框结构：块级全宽（`display: block; width: 100%; min-width: 0`）、圆角 `--radius-lg`、发丝描边 `var(--border-width-frame) solid var(--color-border)`、块阴影 `var(--shadow-block)`——形体与机制值进 utility，四案随令牌自答形态。
3. 配色不进 utility：`bg-card text-card-fg` 两件由消费方 class 串显式给出（读类名即见配对）；经 `cn` 与卡框合并，禁用换 `bg-disabled text-disabled-fg`、选中换 `has-[:checked]:shadow-checked` 等覆盖照常生效（配色留在外面以保证覆盖落在已知的 `bg-*` / `text-*` 家族排序上）。
4. `@utility card-button` 用 `@apply` 组合既有工具类：`cursor-pointer text-left motion-frame` + `hover:lift hover:shadow-block-hover focus-visible:focus-ring active:crush active:shadow-frame-active` + `data-[variant=text]` 退底退边退阴影、hover 补描边（原 card-plain 机制）；本体带 `font: inherit` 供按钮元素。变体特异性 (0,2,0) 压过卡框基态 (0,1,0)。
5. 内容排布与尺寸档不进 utility：内层 `flex flex-col gap-* p-*` 与外层 `max-w-*` 全是 stock 工具类，文档给四档配方表——sm 20rem · md 24rem（默认）· lg 28rem · xl 32rem；内层 sm `gap-3 p-3` · md `gap-4 p-6` · lg `gap-5 p-6` · xl `gap-6 p-8`；可点卡只有内边距档，不做两层；禁再造 `card-*` 尺寸类。
6. 专属令牌：无——读既有令牌（`--radius-lg` / `--border-width-frame` / `--color-border` / `--shadow-block` / `--shadow-block-hover` / `--focus-*` / `--translate-*`）。