---
name: new-scheme

description: 为 Litefy 新增一套 UI 风格方案（schemes）。用户要新增一套风格、或照现役风格另起一套样式包时使用。
---

# 新增风格

现役四套：`minimal`、`neo-brutalist`、`flat-minimal`、`neon-gradient`。结构照四套起手，取值不照抄。四案 `design.md` 同一套章节骨架与英文正文（随 CLI 分发给英文技能使用者）：`How to use this file`、`Overview`、`Colors`、`Typography`、`Layout`、`Elevation & Depth`、`Motion`、`Shapes`、`Decoration`、`Components`、`Do / Don't`。

## DO NOT

1. 不在 `design.md` 之外写字面值：文件头 YAML 是数值唯一权威，`index.css` 的 `@theme` 逐档对齐，不一致以 YAML 为准并报告冲突。
2. 共享角色一条不许缺席：`shadow-frame` / `shadow-block` / `shadow-surface` / `shadow-elevated` / `focus-ring` 系 / `--stroke-cap` / `--stroke-join` / 控件标签声 / `--animate-pulse`——缺答的角色在共享皮肤串里静默缺失，编译不报错、观感直接丢。
3. 不造平行件：核心已有能力（先例 `animate-pulse`）只在 `@theme` 重答值，不新造自定义 utility 复制核心。
4. 不设运行期色梯：`data-brand` / `data-muted` / `data-background` 块已删；改色只走快照派生或整包换风格（`blueprints/app/lib/style-derive.md`）。
5. 排版作用域不用 `:where` 链：用 `@scope (.typography) to (.not-typography)`，内部只写元素名选择器。

## 步骤

1. 跨方案新约定先落 `.agents/docs/schemes.md` 再动源码；令牌与结构不变量（22 枚色板、六块定序、角色完备律、机制值单源）正本也在那里。
2. 列签名特征清单（形态类 2–5 项）：写进 `design.md`「总览」节（现役写法「识别点 N 条」清单，`neo-brutalist` 写作「签名清单」），并在蓝图「逐案签名」增一条、排在「所有方案」条之前。排版节奏类参数（间距基数、行高阶梯、全局默认字体、标签大小写）不承载风格，回归基础档。
3. 写 `design.md`：自包含、英文正文、章节骨架同上；文件头 YAML 答全令牌（数值权威），`index.css` 实现并答机制值（focus / track / motion / shadow / stroke）；正文只讲规则与去处——编号短句，不写内部路径（`.agents/`、蓝图、内部技能在消费方工程不存在，引用即断链）。通用外观律、排版律、动效律、装饰律、命中区与无障碍下限直接写进 `design.md` 对应节；`Components` 只写组件规则与方案短条，组件具体类串指向已装皮肤文件（`skins/<name>.tsx`）；长文作用域机制描述随 `index.css` 同步；语言边界收在 `Do / Don't`。
4. 写 `index.css`：按蓝图第 8 条六块实现。`@theme` 声明判定三档——核心不存在 → 方案声明（先例 `--text-h1…h6`、`--height-control`）；核心存在但取值不同 → 重答（先例 `--font-sans`、neo 的 `--tracking-tight`）；核心存在且同值 → 不声明（核心即答案，先例 minimal 的 `tracking-*` / `font-weight-*` 已删）。例外：字体族必在 `@theme` 声明、值即 YAML（蓝图第 10 条）。
5. 自答三层参数，缺答即静默降级：字号阶梯逐档配行高与字距（不是全局一个 line-height）；时长三档配缓动与减动效清零；装饰层参数全出令牌。
6. base 层全局 vs 挂载判定：会与皮肤产生目标歧义或属性竞争的，不设全局、改显式挂载（先例：焦点环 `focus-visible:focus-ring`，内层不挂即无环；按压反馈由皮肤挂 `active:` utilities）；皮肤表达不了、或表达错了会变功能缺陷的，留在方案层（先例：禁用 + `[inert]` 契约、裸 `border` 发丝色）。
7. 门禁：`pnpm types:check` 零警告；dev 冒烟核产物——外观面板切到新方案、日夜档、令牌保持。