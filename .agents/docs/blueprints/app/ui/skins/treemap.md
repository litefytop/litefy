# Treemap 皮肤（app/ui/skins/treemap.tsx）

做什么：Treemap 皮肤——根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色，缝隙由消费方背景露出。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [treemap](../components/treemap.md) — 使用其 `Treemap`、`TreemapProps`

## 步骤

1. 根与画布：同「做什么」。
2. 块：`transition-opacity duration-sm data-[dimmed=true]:opacity-35`，填充色由骨架内联（运行期色板）。
3. 标注：`fill-primary-fg text-xs font-label tracking-label case-label tabular-nums`——块色是 primary 家族的运行期强半段，文字按该家族的配对前景取色。
4. 读数：`mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums`，与 Bar 同款。
5. 专属令牌：无（块色为运行期色板）。