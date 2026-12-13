# Litefy

源码本地化的 React 组件库（shadcn 模型：组件按文件复制进用户项目，不发 npm 运行时包），配一个文档站和一个分发 CLI。

## 三个项目

- UI 库：`app/ui/` 是正本——`components/` 骨架（结构与行为）、`skins/` 皮肤（外观）、`utils/` hooks、`schemes/` 四套视觉方案（minimal、flat-minimal、neo-brutalist、neon-gradient），外观全部由 CSS 变量令牌作答；`scripts/copy-registry.js` 生成 `packages/cli/registry.json`，站点构建把条目镜像到 `public/r/`。
- 文档站：`app/`（除 `app/ui/`）、`content/docs/`、`public/` — 路由、壳层、双语文档、llms 入口、组件 demo 与示例墙。
- CLI：`packages/cli/`，npm 包 `litefy`，按注册表把选中组件源码写入用户项目；`packages/theme-tint/` 是自定义风格的运行时换色引擎，站点与消费方共用同一份源码。

技术栈：React 19、React Router 7、Vite、Tailwind CSS v4、TypeScript、pnpm workspace、vitest；校验脚本在 `scripts/`。

## 常用命令

- `pnpm dev`、`pnpm build`、`pnpm preview`
- `pnpm types:check` — 类型检查加全部门禁
- `pnpm test`、`pnpm lint`
- `pnpm cli:build`、`pnpm cli:release <x.y.z>`、`pnpm cli:publish`

## 资料在哪

- 常驻规则：`AGENTS.md`（含五类产物落位、日志四轨）
- 内部文档：`.agents/docs/`（索引、架构、开发指南、协作约定）
- 工作流：`.agents/skills/`
- 施工前目标态：`.agents/docs/blueprints/`
- 站点日志：`changelog/site.md`
- 组件日志：`changelog/ui.md`
- CLI 日志：`changelog/cli.md`
- 换色包日志：`changelog/theme-tint.md`
