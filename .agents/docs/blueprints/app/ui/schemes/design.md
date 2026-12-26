# 方案设计语言（app/ui/schemes/<slug>/design.md ×4）

做什么：四案 `design.md` 的统一契约——随 CLI 装进消费方 `styles/design.md` 的英文自包含设计语言；`packages/cli/src/utils/style-preset.ts` 的 `presetDesign` 生成的自定义 `design.md` 是"派生令牌表 + 本契约 minimal 正文"。

## 步骤

1. 双语边界：四案正文一律英文（消费方技能 `packages/cli/skill/` 与 CLI 提示词为英文）；YAML 文件头 `description` 也只写英文。YAML 令牌块保持 `check-color-pairs` / `sync-factory-snapshot` 可解析的格式不变，只改 `description` 文案时不影响数值。
2. 章节骨架（四案同构，技能索引按此点名）：`How to use this file` · `Overview` · `Colors` · `Typography` · `Layout` · `Elevation & Depth` · `Motion` · `Shapes` · `Decoration` · `Components` · `Do / Don't`。
3. 自包含：消费方工程只装 `styles/index.css`、`styles/design.md`、`components/`、`skins/` 与 `.agents/skills/litefy/`。`design.md` 不得引用 `.agents/` 内部路径（蓝图、`deliver` / `check-ui-rules` 技能、`.agents/docs/schemes.md`、脚本）。原外链规则直接写进对应节：
   - 通用外观律（令牌化、禁字面量、成品与零件二选一、静态件禁 hover、图标只取图标库、消费者图标不被后代选择器定尺寸、皮肤不自带定位、形态复用、行式列表纵向节奏、组眉、浮层宽度两车道、状态成对、相连条目阴影归组根）→ `Components` 通用条。
   - 排版律（档名是角色、行高与字号反比、字距随字号反走、中文混排 `text-autospace` / `text-spacing-trim`、行宽只挂一次、`typo-*` 单挂家族与长文作用域）→ `Typography`。
   - 动效律（三档按量级、缓动走令牌、可打断、编排延迟 ≤ 一档、只动 transform / opacity / 颜色、减动效）→ `Motion`。
   - 装饰六边界（位置 / 参数令牌化 / 可读性 / 渐变质量 / 预算 / 减动效）与"装饰不承担语义" → `Decoration`。
   - 命中区（三车道、24 地板、12px 互压、label 行盒、连体组让位、输入壳热区即自身）→ `Layout`；宽度六车道与光学修正 → `Layout`。
   - 轨道车道、两层底色、选色与配对律（`<role>` / `-fg` / `-independent` 三层、裸 `text-<role>` 禁止、`muted-fg` 只压实际 `muted` 面、排版颜色跟随父容器（`typo-body` / `typo-quote` / `typo-secondary` 不另设色））→ `Elevation & Depth`。
4. 组件去向：`Components` 写五态 / 按钮档位 / 字段 / 卡片 / 浮层 / 状态 / bar 容器 / Avatar / SwipeActions 等方案规则与短条；具体类串指向已装皮肤 `<skins.path>/<name>.tsx`（`litefy.json`），不引用内部皮肤蓝图。
5. 三处同步：`packages/cli/skill/SKILL.md` Documentation 节列出章节索引；`packages/cli/skill/usage.md` 第 26 条同点名；`packages/cli/src/prompt/text.ts` 第 5 条（中英）同列。`presetDesign(snapshot, baseDesign)` 取 minimal `design.md` 去掉 YAML 后的正文附在派生令牌表之后；`style.ts` 的 `installCustomPreset` 从 registry `style/minimal/design` 拉取正文，拉取失败退化为只出令牌表。