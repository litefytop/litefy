# Skeleton 骨架（app/ui/schemes/base.css 的 `@utility skeleton`）

蓝图：schemes.md rule 8 第 ⑤ 块在本文件展开。

1. 定位：纯样式件不设组件、无导出、无安装——类名即约定；本体一行 `@apply motion-safe:animate-pulse`（用户定 2026-12-16，随 chip 去组件化先例升为共享类），`--animate-pulse` 动效档随方案重答（minimal / flat 用 Tailwind 默认两极脉冲、neo `2s linear` 硬切、neon `2s ease-in-out`），keyframes 由 @apply 依赖照常发射。
2. 配色不进 utility（base.md rule 3 同律）：`skeleton` 只答动效，`bg-muted` 底色与 `rounded-md` 形状由消费方类串显式给出；红色系 / 品牌色脉冲（chat 打字点 `bg-current`）不引用本类、自写 `motion-safe:animate-pulse`，相位错开等特殊动效同理。
3. 消费方：Avatar 皮肤缺省加载占位（`block size-full bg-muted skeleton`）、Image 皮肤默认骨架层（`absolute inset-0 bg-muted skeleton`）、站点水合骨架（hydrate-fallback / component-preview / example-wall / templates-detail / templates-gallery 的 `bg-muted skeleton` 圆角条块）；thought-line 的 group 门控呼吸与 chat 打字点的相位脉冲保留自写。
4. 专属令牌：无（`--animate-pulse` 归各案 `@theme` 动效档）。
