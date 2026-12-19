# Shiki 渲染层（app/styles/shiki.css）

做什么：Shiki 渲染层——基础重置只由 Tailwind preflight 承担：`app/styles/` 不设手写 reset，入口不额外引入重置层。

## 步骤

- 基础重置：同「做什么」。
- 业务层零令牌、零自定义 class：样式只写组件内 Tailwind 工具类；间距、圆角走皮肤 `@theme` 阶梯；断点 sm=40rem / md=48rem / lg=64rem；子代选择用 `[&>*]`；皮肤令牌值用 `(--token)`。
- 单文件承担全部 shiki 渲染规则，两段式排列：先 shiki 主题着色（fumadocs 代码块亮暗主题、diff / highlighted / 行号、注释对比度修正），后容器布局规则（`code`/`pre` 字体、`.code-stage` 4:3 定窗与内滚、`.code-stage .shiki` 融入容器）；后段依赖同特异度下后来者胜出压过前段的缺省内边距与描边。纯文本 prompt 块不经本文件（见 `app/components/agents-prompt.md`）。
- 高亮 HTML 的来源：文档 mdx 由构建期 rehype-code 编译；demo 源码与 `app/ui` 文件由 `scripts/highlight-plugin.ts` 在构建期产出 `?highlight` 分片（github-light / github-dark、`defaultColor: false`、失败回落 text）。浏览器端不再跑 shiki，本文件只管两类产物的样式。
- 代码块画布自铺实底：亮暗两段 `.shiki` 都答 `background-color: var(--background)`——代码块是正文里的示例框，自铺实底不透明；`.code-stage .shiki` 融入容器照旧。
- Shiki 文字色遵 `.agents/skills/write-site-shell/references/contrast.md`：代码 token 继续读亮暗主题，普通行号与注释读 `foreground`，增删行符号读 `success` / `destructive`；`muted-fg` 与状态 `-foreground` 不直接落在代码块画布上。