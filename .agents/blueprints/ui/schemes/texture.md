# Texture 纹理（app/ui/schemes/base.css 的 `@utility texture-dots` / `@utility texture-grid`）

蓝图：schemes.md「共享角色类」第 5 条跨组件角色清单在本文件展开（对齐 kbd.md / card.md 先例）；装饰边界正本见 delivery `references/decoration.md`。

1. 定位（用户定 2026-12-12，同 card / kbd / paper 去组件化口径）：纯样式类族，无组件、无导出、无安装、无 registry 条目——类名即约定。纹理只答"面里的花纹"，不答"面的轮廓"：异形、圆角、裁切归消费方的几何（单侧椭圆圆角、`clip-path`、SVG path），纹理只负责往已有的面里铺图案。
2. 绘制通道：纹理画在 `::before` 覆盖层上，不写元素自身的 `background-image`——`bg-*` 家族已占用该通道（`--fill-*` 方案渐变），同通道会让纹理与方案渐变互斥。覆盖层让纹理叠在任意 `bg-*` 卡面上，配色与卡面角色解耦。
3. 层叠与裁切：类本体答 `position: relative` + `isolation: isolate`；`::before` 答 `content: ""`、`position: absolute`、`inset: 0`、`z-index: -1`、`border-radius: inherit`、`pointer-events: none`。`z-index: -1` 让纹理压在元素背景之上、内容之下（tree 行 `after:-z-10` 同款手法），`isolation` 保证负层不落到祖先层叠上下文，`border-radius: inherit` 让纹理跟随卡面圆角与异形裁切、消费方不需 `overflow-hidden`。
4. 令牌（机制值，定义在 `base.css` 的 `@layer base` `:root` 一处，四案同源，不进 design.md 的 YAML 逐案表、不进快照与编辑器，随日 / 夜档自动跟随）：`--texture-ink` 由 `--foreground` 以 `color-mix(in oklab, … 8%, transparent)` 派生（8% 为经验规则：正文与卡面文字对比仍在 AA 之上，只作底色微扰；夜档随前景翻白）；`--texture-pitch` 12px、`--texture-dot` 1px、`--texture-line` 1px（示例值，光学取值，消费方可按实例以内联 `--texture-*` 覆盖调密度）。类内禁裸写色值、角度与尺寸。
5. `texture-dots`（点阵）：单层 `radial-gradient(circle, var(--texture-ink) var(--texture-dot), transparent var(--texture-dot))`，`background-size: var(--texture-pitch) var(--texture-pitch)`——方格网点阵。
6. `texture-grid`（方格网格）：两层 `linear-gradient`（0deg / 90deg）各画 `var(--texture-line)` 线，同读 `--texture-pitch` 作 tile；两轴交点的 alpha 叠加会略深于单线，ink 取低值兜住（经验规则）。
7. 语义与默认外观：纹理不承担状态、层级、选中与否（decoration.md 第 3、4 条）；不并入任何方案的卡面、画布或控件默认外观，只由消费方显式挂类——neo-brutalist 撤销方格底纹的结论保留（schemes.md「逐案签名」第 1 条），纹理不得回落成任何方案的签名底纹。
8. 消费方约束：目标元素须自带背景色（`bg-card` 等）与内容；元素已有 `::before` 时不可叠（纹理层独占该伪元素）；纹理类会把元素变成层叠上下文，卡内需要压过卡外兄弟层级的浮层应移出纹理容器；纹理铺在留白区或展示面，压在正文下时只允许上述 ≤8% 的微扰档。
9. 延期（首批不入）：等距网格、交叉线、蜂巢、棋盘格、斜 / 竖 / 横条纹、锯齿纹、人字纹、等高线、电路板、散点、波点；渐变网格 / 渐变光线归 neon 的 `--fill-*` 填充车道，不做纹理类。追加新纹样沿用本文件令牌与 `::before` 通道，不新开绘制方式。
10. 门禁：`check-color-pairing.mjs` 规则 3 只拦 `@utility` 里的 `background-color` / `color`，`background-image` 读机制值不拦（`bg-*` 同车道先例）；`check-color-pairs.mjs` 只扫四案 palette 字面性与配对，base.css 机制值不参与。
