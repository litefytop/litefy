# 组件导航清单（内容域 · content/docs/component/_meta.ts）

- 本蓝图只约束组件目录的 `_meta.ts`：篇目集合、顺序与显示名；组件正文与 API 归各自组件蓝图与文档，侧栏渲染归 `site/shell/navigation.md`。
- 键与英文文档文件名一致（`color-swatch` ↔ `color-swatch.mdx`）；`name` 用英文组件名，`displayName.en` / `displayName.zh` 各自只写一种语言，侧栏按 locale 取 `displayName`，不回退到混合语言的正文中英标题。
- 篇目按 slug 字母序升序；每篇中文正本 `*.zh.mdx` 与英文 `*.mdx` 同时存在时才登记，新增组件在双语文档齐备后补入对应位置。
- 目录内每个 `.mdx`（除 `.zh.mdx`）都有对应条目，每个条目都有对应文档；`build-page-trees.mjs` 生成的 `app/generated/page-trees.ts` 是派生数据，不手改。
