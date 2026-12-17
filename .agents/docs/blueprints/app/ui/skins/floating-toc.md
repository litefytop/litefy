# FloatingToc 皮肤（app/ui/skins/floating-toc.tsx）

做什么：FloatingToc 皮肤——fixed 贴视口侧缘、垂直居中；横条纵向排布；`data-placement=right/left` 决定贴哪侧与横条对齐方向；focus-visible 焦点环。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [floating-toc](../components/floating-toc.md) — 使用其 `FloatingToc`、`FloatingTocTrigger`、`FloatingTocBar`、`FloatingTocContent` 等

## 步骤

- 触发器：同「做什么」。
- 横条：2px 线 + 12px 行距（h-3.5 + py-1.5 + bg-clip-content 技法），方切线头无圆角；静置条铺 `bg-track-line`（读 `--track-line`，见 `schemes/elevation.md`「轨道车道」）；`data-depth` 宽度梯——1 级最长，逐级递减；`data-active` 横向放大并着品牌色（`bg-primary`），生长原点随 `data-placement`；过渡 transform + 背景色。
- 面板：浮层配方自带圆角补偿 `p-[calc(var(--radius-md)/2)]`（见 `schemes.md`「浮层与面板」第 1 条），限宽限高可滚动。
- 条目：文本尺寸行高同 Toc 条目语言，`text-foreground`；hover 只换 hover 背景并写 `accent-fg`；不带行级圆角；`data-active` 文字转 `text-primary-independent` + 加粗；`data-depth` 缩进梯，逐级右移。