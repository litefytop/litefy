# 开发指南

从新克隆到能跑起来、日常交付与发布的完整路径。命令清单的正本在根 `AGENTS.md`「命令」节，本文写顺序、前置条件与失败处理。

## 环境要求

Node.js 20+、pnpm。包管理只用 pnpm（`pnpm-lock.yaml` 是唯一锁文件）。

## 首次启动

1. `pnpm install`——postinstall 自动执行 `fumadocs-mdx` 生成 `.source/`。
2. `pnpm dev`——predev 自动执行 `scripts/sync-factory-snapshot.mjs` 与 `scripts/sync-scheme-identities.mjs`，同步工厂快照与四案身份色卡。
3. 打开本地站点确认组件页可访问。

## 构建前的同步链

`pnpm build` 的 prebuild 依序执行六步，任何一步失败都中止构建：

1. `sync-factory-snapshot.mjs` — 同步工厂快照
2. `sync-scheme-identities.mjs` — 从四案 `design.md` YAML 生成身份色卡 `app/lib/scheme-identities.gen.ts`
3. `copy-registry.js` — 扫描 `app/ui/` 生成 `packages/cli/registry.json`
4. `sync-sources.mjs` — 镜像 registry 指向的源文件进 `packages/cli/sources`（CLI 离线兜底）
5. `build-page-trees.mjs` — 扫描 `content/docs/` 生成 `app/generated/page-trees.ts`（文档导航数据）
6. `check-sidebar-labels.mjs` + `check-i18n-sync.mjs` + `check-doc-format.mjs` — 侧栏标题语言、双语同步与文档格式门禁

## 门禁清单

`pnpm types:check` = `tsc --noEmit` + 各脚本门禁 + oxlint。各门禁的职责：

| 脚本 | 拦什么 |
| --- | --- |
| `check-blueprint-sync.mjs` | 源码导出未在组件蓝图点名 |
| `check-doc-format.mjs` | 用法节一行概括、demo 根容器居中 |
| `check-sidebar-labels.mjs` | 侧栏标题语言：zh 纯汉字、en 无汉字，缺 `displayName` 回落正文标题 |
| `check-icon-adapters.mjs` | 图标适配一致性 |
| `check-ui-css.mjs` | UI 库 class 冗余（重复 token、无效 relative、冗余 display、无意义 cn 拆分） |
| `check-color-pairs.mjs` / `check-color-pairing.mjs` / `check-text-background.mjs` | 配色对与文字底色约束 |
| `check-design-sync.mjs` | 四案 `design.md` YAML 与 `index.css` 令牌数值不一致 |
| `sync-scheme-identities.mjs --check` | 四案身份色卡生成物与 `design.md` YAML 不一致 |
| `check-lane-routes.mjs` | 车道页面族完整性（routes、预渲染、链接白名单对 STYLE_TEMPLATES） |
| `check-native-interactive.mjs` | 原生交互元素约束 |

报错当场清零，不带警告交付（纪律见 `AGENTS.md`「测试」节）。

## 日常交付

1. 蓝图先行：改动前查 `.agents/docs/blueprints/`，按源文件路径找镜像蓝图（`AGENTS.md`「工作流」节）。
2. 改中文正本 `*.zh.mdx`，把 slug 移出 `content/docs/sync.json` 白名单；不跑 build，以 dev 自测为准。攒批欠账即发布欠账：欠账没清零前 build 必报错。
3. 交付前跑 `pnpm types:check` 与 `pnpm lint`，双语文档另跑 `node scripts/check-i18n-sync.mjs`。
4. 消费方可见变更由 changelog 技能写进 `changelog/ui.md` 对应小节。

## 发布

- CLI 发版：`pnpm cli:release <x.y.z>`（内部走 `scripts/release.mjs`），发布走 `pnpm cli:publish`（自动先跑 `audit:check`）。
- 组件更新只插 changelog 小节后 push，npm 包不动（口径见 `AGENTS.md`「文档与日志」节）。
- 站点发布 = 推 GitHub：Cloudflare 自动部署接 build，build 是发布闸门——攒批未清零（英文翻译欠账等）时 `check-i18n-sync` 报错拦下部署，半成品不上线；真正发布先清零所有攒批、`pnpm build` 通过再推。
