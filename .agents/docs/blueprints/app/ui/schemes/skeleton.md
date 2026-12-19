# Skeleton 骨架（app/ui/schemes/base.css 的 `@utility skeleton` 与 `--skeleton`）

蓝图：`schemes.md` rule 8 第 ⑤ 块。

1. 定位：纯样式件不设组件、无导出、无安装——类名即约定；本体一行 `@apply motion-safe:animate-pulse`，`--animate-pulse` 动效档随方案重答（minimal / flat 用 Tailwind 默认两极脉冲、neo `2s linear` 硬切、neon `2s ease-in-out`），keyframes 由 `@apply` 依赖照常发射。
2. 配色不进 utility：`skeleton` 只答动效，`bg-skeleton` 底色与 `rounded-md` 形状由消费方类串显式给出；红色系 / 品牌色脉冲（chat 打字点 `bg-current`）不引本类，自写 `motion-safe:animate-pulse`；相位错开等特殊动效同理。
3. 消费方：Avatar 皮肤缺省加载占位（`block size-full bg-skeleton skeleton`）、Image 皮肤默认骨架层（`absolute inset-0 bg-skeleton skeleton`）、站点水合骨架（hydrate-fallback / component-preview / example-wall / templates-detail / templates-gallery 的 `bg-skeleton skeleton` 圆角条块）；thought-line 的 group 门控呼吸与 chat 打字点相位脉冲保留自写。
4. 专属令牌：`--skeleton`（映射 `@theme --color-skeleton`，生成 `bg-skeleton`）——跨案共享派生机制值，定义在 `base.css` 的 `@layer base :root`：`color-mix(in oklab, var(--muted-fg) 10%, var(--muted))`，与 `muted` 解耦，四案 + 自定义槽共用，随 `--muted` / `--muted-fg` 与 `.dark` 自动跟随；不进各案 YAML / 快照 / 编辑器。混色比例 10% 是全局唯一定义处，调深浅只改这一处。