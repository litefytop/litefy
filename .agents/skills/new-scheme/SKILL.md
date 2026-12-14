---
name: new-scheme

description: 为 Litefy 新增一套 UI 风格方案（schemes）。用户要新增一套风格、或照现役风格另起一套样式包时使用。
---

# 新增风格

现役四套：`minimal`、`neo-brutalist`、`flat-minimal`、`neon-gradient`。共通结构照这四套起手，取值不照抄。`design.md` 的章节骨架以 `minimal` / `neo-brutalist` / `flat-minimal` 为准；`neon-gradient` 的 `design.md` 未按骨架写（只有 `## Colors` 加英文正文），结构别照抄它。

## DO NOT

1. 不在 `design.md` 之外写字面值：文件头 YAML 块是数值唯一权威，`index.css` 的 `@theme` 逐档对齐，不一致以 YAML 为准并报告冲突。
2. 共享角色一条不许缺席：`shadow-frame` / `shadow-block` / `shadow-surface` / `shadow-elevated` / `focus-ring` 系 / `--stroke-cap` / `--stroke-join` / 控件标签声 / `--animate-pulse`——缺答的角色在共享皮肤串里是静默缺失，编译不报错、观感直接丢。
3. 不造平行件：核心已有的能力（先例 `animate-pulse`），新方案只在 `@theme` 重答值，不新造自定义 utility 复制核心。
4. 不设运行期色梯：`data-brand` / `data-muted` / `data-background` 三组块已删除（2026-12-14），站点已改为整包换风格 + 自定义槽快照派生（`.agents/docs/blueprints/app/lib/style-derive.md`），档位通道不再存在；改色只走快照派生或整包换风格。
5. 排版作用域不用 `:where` 链：用 `@scope (.typography) to (.not-typography)`，内部只写元素名选择器（@scope 不加权，层契约与岛语义见参照 `index.css`）。

## 步骤

1. 跨方案的新约定先落蓝图 `.agents/docs/schemes.md` 再动源码。令牌与结构不变量的正本也在那里——22 枚色板、六块定序、角色完备律、机制值单源，本文件不重复。
2. 先列签名特征清单（形态类 2~5 项）：写进 `design.md`「总览」节（现役写法是「识别点 N 条」清单，`neo-brutalist` 写作「签名清单」），并在蓝图「逐案签名」增一条、排在「所有方案」条之前。排版节奏类参数（间距基数、行高阶梯、全局默认字体、标签大小写）不承载风格、回归基础档。
3. 写 `design.md`：文件头 YAML 答全令牌，正文只讲规则与去处——编号分段短句；Do / Don't 只留方案语言边界，通用禁令外链 delivery 的 `references/skin-rules.md`、排版 `references/typography.md`、动效 `references/motion.md`、装饰 `references/decoration.md`、无障碍 `.agents/skills/ui-rules/SKILL.md`；Components 只留专属令牌与未迁移短条，组件角色归 `.agents/docs/blueprints/app/ui/skins/<name>.md`；长文作用域机制描述随 `index.css` 同步。
4. 写 `index.css`：按蓝图第 8 条六块实现。`@theme` 声明判定三档——核心不存在的名字 → 方案声明（先例：`--text-h1…h6`、`--height-control`）；核心存在但取值不同 → 重答（先例：`--font-sans`、neo 的 `--tracking-tight`）；核心存在且同值 → 不声明，核心即答案（先例：minimal 的 `tracking-*` / `font-weight-*` 已删）。例外：字体族必在 `@theme` 声明、值即 YAML（蓝图第 10 条），与核心同值也声明。
5. 自答三层参数，缺答即静默降级：字号阶梯逐档配行高与字距（不是全局一个 line-height）；时长三档配缓动与减动效清零；装饰层参数全部出自令牌。判定与下限见第 3 步的排版、动效、装饰三份外链。
6. base 层全局 vs 挂载判定：会与皮肤产生目标歧义或属性竞争的，不设全局、改为显式挂载（先例：焦点环走 `focus-visible:focus-ring`，内层件不挂即无环；按压反馈由皮肤显式挂 `active:` utilities，未挂即无按压）；皮肤表达不了、或表达错了会变成功能缺陷的，留在方案层（先例：禁用 + `[inert]` 契约、裸 `border` 发丝色）。
7. 门禁：`pnpm types:check` 零警告；dev 冒烟核产物——外观面板切到新方案、日夜档、令牌保持。
