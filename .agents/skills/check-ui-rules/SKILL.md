---
name: check-ui-rules

description: 套用组件复用与无障碍下限规则。写或改组件皮肤、交互结构、表单件、页面或文档站外壳前使用。
---

# 路由

下限与复用律住六个文件，按触发读，不凭记忆：

1. [references/component-first.md](references/component-first.md) — 写交互件与卡片前：组件库优先复用，禁原生件与手写仿件，静态件禁 hover
2. [references/perceivable.md](references/perceivable.md) — 定颜色、字号、动画、图形替身前：对比下限、文本替代、缩放、减动效与闪烁
3. [references/operable.md](references/operable.md) — 定交互结构前：键盘通路、焦点、命中区、手势替代、悬停浮层
4. [references/understandable.md](references/understandable.md) — 写表单、分组、向导、正文前：标签与说明、错误三件套、结构语义、一致命名
5. [references/robust.md](references/robust.md) — 取舍 `role` / `aria-*` / 原生件时：名 / 角色 / 值、live region、`data-*` 与 `aria-*` 分工
6. [references/verification.md](references/verification.md) — 交付前：键盘走查、无障碍树、实测尺寸、缩放与对比的核法

# 用法

1. 链：定车道（哪个文件）→ 对现状（缺口在文件里标「未接线」）→ 落进蓝图或皮肤 → 验收实测。
2. 冲突裁决：本技能定无障碍下限（对比比率、命中尺寸、键盘通路），方案 `design.md` 定取值；取值不得低于下限，冲突以下限为准。系统兜底未接线（`forced-colors`、朗读端默认行为）不算已解决。
3. 缺口当场补，补不动在对应蓝图记一行，不在技能里留待办。
4. 业务层（`app/components`、`app/routes`、`app/demos`）禁写原生交互件：`button` / `input` / `select` 一律用 `app/ui/skins` 的封装组件；`div` 不限；`<a>` 穿 `buttonVariants` 是许可用法。
5. 适配只做大小不改布局：断点、容器查询与运行期测量不切换布局方向、排列、堆叠，只由 prop 固定。豁免：蓝图声明双形态、已完整且无后续开发计划的库组件（如 Toc、Pagination）可按断点 / 容器查询切两套形态，但形态类名必须按形态分离、形态关键槽位不开放覆盖。