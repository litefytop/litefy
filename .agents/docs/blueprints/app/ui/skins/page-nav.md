# PageNav 皮肤（app/ui/skins/page-nav.tsx）

做什么：PageNav 皮肤——两套形态、同一组件（用户定 2026-12-12）：`button` 页尾按钮型、`text` 页内文字型；皮肤按 `variant` 换根槽与条目槽，不靠 `data-*` 门控类名。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [page-nav](../components/page-nav.md) — 使用其 `PageNav`、`PageNavProps`

## 步骤

1. 两套形态、同一组件（用户定 2026-12-12）：`button` 页尾按钮型、`text` 页内文字型；皮肤按 `variant` 换根槽与条目槽，不靠 `data-*` 门控类名。
2. 按钮型根槽：`flex flex-wrap items-center justify-between gap-x-2 gap-y-1`——两枚条目同一行，`previous` 在首、`next` 在尾；窄容器放不下时换行，不缩命中区。
3. 按钮型条目槽：`inline-flex min-w-0 items-center gap-1 rounded-md px-2 py-1 text-sm` 承命中区与字号，文字色 `text-foreground`；静置透明，悬停成对换表面与前景色（`hover:bg-accent hover:text-accent-foreground`），焦点走 `focus-visible:focus-ring`，过渡走 `motion-frame`；`next` 挂 `ms-auto` 守尾位。不复用 chip：chip 自带边框、底面色与 chip 尺寸，是标签控件（同次定稿）。
4. 按钮型文字槽：`min-w-0 max-w-40 truncate`——长页名截断，不撑破行；截断与 `nowrap` 由文字槽自答。
5. 按钮型图标槽：`size-3.5 shrink-0`，随文字同排、禁止被挤压；字形由骨架 `previousIcon` / `nextIcon` 决定，本件不内置形状。
6. 文字型根槽：`flex flex-wrap items-center gap-x-4 gap-y-1`——一组链接同行排列、放不下整枚换行；字号随消费方（页内正文不设档，页尾清单传 `text-sm`）。
7. 文字型链接槽：`typo-inline-link` + `focus-visible:focus-ring`——常驻下划线、行尾导航箭头、不内折行全由排版档自答，不手写链接观感。常态取文本色 `text-foreground`（用户定 2026-12-12：链接与正文同色，靠下划线区分，不常态占主色）；悬停才换色 `hover:text-primary-hover`，下划线位置不动（`hover` 把 `typo-inline-link` 抬升的下划线偏移拉回基础档 `calc(var(--spacing)*1)`，位移式 hover 不够明显）。行尾箭头色随文字走 `[&::after]:bg-current`——排版档默认 `muted-foreground`，不改则夜间与悬停时箭头不跟文字变色（用户定）。下划线与箭头同色同字色，是文字型的形态特征。
8. 缺一侧不渲染禁用仿件（骨架已保证）；本件不自贴边框、阴影与外距——外距归消费方 `className`。
9. 专属令牌：无。
