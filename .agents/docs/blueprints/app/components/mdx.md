# MDX 渲染层（app/components/mdx.tsx）

做什么：MDX 渲染层——映射文档正文 MDX 的通用组件：标题锚点、表格、代码块、预览件、链接本地化等；改动影响全部文档路由。

## 组合

- [component-preview](./component-preview.md) — 使用其 `ComponentPreview`
- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeSurface`、`DocsCodeBlock`
- [i18n](../lib/i18n.md) — 使用其 `i18n`、`siteDefaultLanguage`
- [icon-adapter-playground](./icon-adapter-playground.md) — 使用其 `IconAdapterPlayground`
- [installation](./installation.md) — 使用其 `Installation`
- [motion-preference-status](./motion-preference-status.md) — 使用其 `MotionPreferenceStatus`
- [package-manager-card](./package-manager-card.md) — 使用其 `PackageManagerCard`
- [package-manager-tabs](./package-manager-tabs.md) — 使用其 `PackageManagerTabs`
- [source](./source.md) — 使用其 `Source`

## 步骤

- 层：界面域·壳层——映射文档正文 MDX 的通用组件：标题锚点、表格、代码块、预览件、链接本地化等；改动影响全部文档路由。
- 锚点定位：标题与表格不再逐个挂 `scroll-mt`——滚动容器（docs-shell 的 main，见 `.agents/docs/blueprints/app/components/docs-shell.md`）以 `scroll-pt` 一个声明承担全部锚点落点的呼吸空隙，main 列内无覆盖层。
- 表格：表体 `w-full` 定宽撑满正文列，不挂滚动容器与最小宽度，不裁切——超宽由表内换行机制兜底；3 列表挂 `colgroup` 权重 `[1, 2, 3]`、4 列表 `[1, 2, 1, 2]`（宽度权重属结构几何，定值在组件内），配 `table-fixed`；无权重的表不挂固定布局。
- 表内换行：单元格内行内 `code` 在渲染时自动按词界插入 `<wbr>`——小写→大写驼峰界（`defaultActiveKeys` → `default|Active|Keys`）与 `.` `-` `_` `/` 之后；正文层（docs-shell）另挂 `overflow-wrap` 兜底无词界长串；MDX 源码不手写 `<wbr>`。
- 子元素 key 归一：MDX 编译产物给组件的子元素是无 key 数组，直出会触发 React "unique key prop" 警告——表格子树渲染前经 `React.Children.toArray` 逐层归一补 key，克隆节点时子级以展开参数下传（不成数组）；无 key 的 MDX 子元素不告警。
- 性能约束：mdx 代码块构建期高亮（用户定 2026-12-11）——fumadocs 预设的 rehype-code 在编译期输出 shiki 双主题 HTML（github-light / dark、`defaultColor: false`），`pre` 组件识别 `shiki` 类直通渲染（`CodeSurface` 包壳），运行时不重复高亮；无 `shiki` 类的 `pre` 才走运行时 `DocsCodeBlock` 兜底（缓存见 `.agents/docs/blueprints/app/components/docs-codeblock.md`）。
- 包管理器命令卡：`PackageManagerCard` 注册进 MDX 组件表（用户定 2026-12-11）——CLI 安装文档以 `<PackageManagerCard command="litefy@latest …" />` 替换原 `<Tabs>` 四包管理器块；组件文档安装模块（Installation）不换。
- 待定项：无。

### DocsTabs（文档页签）

- MDX `<Tabs>` / `<Tab>` 映射为皮肤 Tabs；标签取 `items` 或各 Tab 的 `value`，默认选中首项。
- 页签高度随内容自然展开，不设等高；非活动面板默认卸载；滚动按钮文案随路由语言。
