# Callout 皮肤（app/ui/skins/callout.tsx）

做什么：Callout 皮肤——包装 headless `Callout`：按 `data-variant` 选类串表，消费方 `classNames` 经 `mergeSlots` 叠加，`className` 合并进根。

## 组合

- [callout](../components/callout.md) — 使用其 `Callout`、`CalloutProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 包装 headless `Callout`：按 `data-variant` 选类串表，消费方 `classNames` 经 `mergeSlots` 叠加，`className` 合并进根。
2. 根：flex 行——`items-start` 供多行正文、`gap-x-2`、`px-3 py-snug rounded-md`、`text-label leading-6 font-label`、`w-full min-w-0`；起始侧立强调条 `border-s-4`，色取变体配对 `*-foreground`（经验规则：admonition 强调条档——发丝档夹在粉彩底与页面底之间读不出竖线）。
3. 语义底：容器铺语义背景色档 `bg-info` / `bg-success` / `bg-warning` / `bg-destructive`（令牌即档位、无 JS 取色，见 `.agents/docs/schemes.md`「词表」第 3 条），文字取配对 `*-foreground`；正文继承根文字档。
4. 图标盒：`inline-flex shrink-0 mt-1`（(行高 24 − 缺省字形 16) / 2 的 4 档，对标题行首按视觉重心居中）+ 变体 `*-foreground`；尺寸归字形自身（缺省字形 16px 档），不给消费方传入的图标定尺寸（skin-rules 第 8 条）。
5. 文本列：`min-w-0 flex-1`；标题 `font-strong` + 变体 `*-foreground`。
6. 专属令牌：无。
