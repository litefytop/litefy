# 组件导航清单规范（content/docs/component/_meta.ts）

- 本规范只约束各段目录的 `_meta.ts`：篇目集合、顺序、显示名与「新」标记的登记口径；组件正文与 API 归各自组件蓝图与文档，侧栏渲染归 `.agents/docs/blueprints/app/components/docs-sidebar.md`，总览卡片归 `.agents/docs/blueprints/app/components/example-wall.md`。
- 键与英文文档文件名一致（`color-swatch` ↔ `color-swatch.mdx`）；`name` 用英文组件名，`displayName.en` / `displayName.zh` 各自只写一种语言。
- 侧边栏永远只有该语言的标题（用户定 2026-12-16）：`displayName` 的 en 与 zh 必须成对给全，缺哪个语言就当场补齐，不许靠回落让另一语言的 `name` 或正文标题漏进侧栏；侧栏渲染按 locale 只取 `displayName` 对应语言的那个值，en / zh 标题不混排、不并用（`build-page-trees.mjs` 一处取值）。
- 侧栏标题门禁 `scripts/check-sidebar-labels.mjs`（挂 `types:check` 与 prebuild）：读 `build-page-trees.mjs` 生成物，zh 标题全部字符必须落在汉字编码区间（U+3400–U+4DBF / U+4E00–U+9FFF），en 标题不得含汉字，空缺或回落正文标题即失败；`_meta.ts` 条目缩进写坏会丢条目并回落正文标题，当场报错。
- 篇目按 slug 字母序升序；每篇中文正本 `*.zh.mdx` 与英文 `*.mdx` 同时存在时才登记，新增组件在双语文档齐备后补入对应位置。
- 目录内每个 `.mdx`（除 `.zh.mdx`）都有对应条目，每个条目都有对应文档；`build-page-trees.mjs` 生成的 `app/generated/page-trees.ts` 是派生数据，不手改。
- 「新」标记登记：条目可挂 `addedAt: "YYYY-MM-DD"`，值为该篇目中英双语正本首次提交的日期（以 git 首次新增为准）；只登记真实新增，重写、改名、换段迁移不登记。`utility` / `utils` 段同规则，字段语义与组件段一致。
- 标记只发日期、不发布尔：`_meta.ts` 不写 `isNew` 一类手工开关，过期靠日期自动失效，避免忘记清理；派生规则由 `build-page-trees.mjs` 一处判定，侧栏与总览只读派生结果。
- 有效期 14 天（经验规则：覆盖一个发布周期，用户至少看见一次）；同屏最多 5 个（经验规则：超出按日期降序取前 5，同日按 `_meta.ts` 键序）——批量上线时不至于把每个菜单都标满，标记一旦成片就等于没有。
- 标记不进正文、不进面包屑、不进搜索索引：节点名保持纯字符串，标记走独立字段，不让装饰混进导航语义。
