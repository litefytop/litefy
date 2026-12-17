# 组件导航清单规范（content/docs/component/_meta.ts）

- 只约束各段目录的 `_meta.ts`：篇目集合、顺序、显示名与「新」标记；组件正文与 API 归各自蓝图与文档，侧栏渲染归 `blueprints/app/components/docs-sidebar.md`，总览卡片归 `example-wall.md`。
- 键与英文文档文件名一致（`color-swatch` ↔ `color-swatch.mdx`）；`name` 用英文组件名，`displayName.en` / `displayName.zh` 各写一种语言。
- 侧栏永远只有该语言的标题：`displayName` 的 en 与 zh 必须成对给全，缺即补，不许靠回落让另一语言的 `name` 或正文标题漏进侧栏；侧栏按 locale 只取对应语言值，en / zh 不混排（`build-page-trees.mjs` 一处取值）。
- 门禁 `scripts/check-sidebar-labels.mjs`（挂 `types:check` 与 prebuild）：读 `build-page-trees.mjs` 生成物，zh 标题全部字符落在汉字区间（U+3400–U+4DBF / U+4E00–U+9FFF），en 标题不含汉字，空缺或回落正文标题即失败；`_meta.ts` 条目缩进写坏会丢条目并报错。
- 篇目按 slug 字母序升序；中文正本 `*.zh.mdx` 与英文 `*.mdx` 同时存在才登记，双语齐备后补入。
- 目录内每个 `.mdx`（除 `.zh.mdx`）都有对应条目，每个条目都有对应文档；`app/generated/page-trees.ts` 是派生数据，不手改。
- 「新」标记：条目可挂 `addedAt: "YYYY-MM-DD"`，值为该篇中英双语首次提交日期（以 git 首次新增为准）；只登记真实新增，重写 / 改名 / 迁段不登记；`utility` / `utils` 同规则。
- 只发日期不发布尔：不写 `isNew` 手工开关，过期靠日期自动失效；派生规则由 `build-page-trees.mjs` 一处判定，侧栏与总览只读派生结果。
- 有效期 14 天（经验规则：覆盖一个发布周期）；同屏最多 5 个（经验规则：超出按日期降序取前 5，同日按 `_meta.ts` 键序）。
- 标记不进正文、面包屑、搜索索引：节点名保持纯字符串，标记走独立字段。