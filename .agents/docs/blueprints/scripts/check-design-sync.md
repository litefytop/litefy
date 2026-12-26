# scripts/check-design-sync.mjs

四案设计规范同步门禁：`node scripts/check-design-sync.mjs`，挂 `pnpm types:check`；以各案 `app/ui/schemes/<slug>/design.md` 的 YAML 为令牌数值唯一权威，比对同目录 `index.css` 的 `:root` / `.dark` / `@theme` 令牌。

- 输入：`app/ui/schemes/*/index.css` 与同目录 `design.md`；零外部依赖，内置缩进式 YAML 解析与 CSS 块 / 自定义属性解析
- 颜色：`colors.*` 与 `text-independent.*` 按日 / 夜档比对同名 CSS 变量；`*-independent` 映射到 `--text-*-independent`
- 排版：`typography.sans/mono.fontFamily`、各档 `fontSize`（仅当 CSS 有 `--text-<key>`）、`typography.headline` 行高与字距、`typography.label` 六项（字族 / 字号 / 字重 / 行高 / 字距 / 大小写）
- 尺寸与动效：`rounded.*`（反查 CSS 圆角阶梯缺项，`none` / `full` 除外）、`spacing`、`heights`、`borders`、`motion`、`layout`
- 装饰：`shadows`（夜）/ `shadows-light`（日）、`gradients`（夜）/ `gradients-light`（日）、`fill-column*`、`link`、`glow`
- 归一化：解析 `var()` 引用与 `{a.b}` YAML 引用，rem 换算 px 仅用于长度字段；不一致逐条打印「design.md 值 / CSS 值」并以非零码退出
- 当前覆盖四案：minimal、flat-minimal、neo-brutalist、neon-gradient