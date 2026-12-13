# 可点卡链接（app/components/card-link.tsx）

做什么：整卡可点的 `Link`——card 卡框 + `card-button` 交互态，配色两件由方案令牌作答（正本 `.agents/docs/blueprints/app/ui/schemes/card.md`），站点内跳转卡片的统一原子件。

## 组合

- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`cn`）

## 步骤

- 类串：`card card-button bg-card text-card-foreground p-6` 整串穿戴在 `Link` 上，消费方可传 `className` 追加——卡框、hover 交互态、内距全部来自方案 utility，本件零自创外观。
- 边界：不做图标、箭头或内部布局；剩余 props 原样透传 react-router `Link`。