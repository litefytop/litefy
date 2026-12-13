---
name: changelog
description: 发版、插版本小节或被要求写更新日志时调用——组件写 changelog/ui.md，CLI 写 changelog/cli.md
---

# 更新日志撰写

1. 先判轨道：组件、皮肤、方案、分发资源 → `changelog/ui.md`（英文，`ai/changelog` 同源，`litefy update` 的版本口径）；CLI 命令与安装行为 → `changelog/cli.md`（英文，npm 包版本口径）。站点改动写 `changelog/site.md`，不归本技能。
2. 落笔：新小节 `## x.y.z` 插在文件头说明段之后、旧小节之上（最新在最上），标题下留一空行；标题必须被 `^## \d+\.\d+\.\d+\s*$` 命中（`litefy update` 与 `parseChangelog` 按它取版本）。
3. 版本号：组件轨按变更量定——破坏性变更 minor（0.x 阶段不走 major）、新组件或新功能 minor、修缺陷 patch；CLI 轨取 `scripts/release.mjs` 的版本参数；拿不准问用户。
4. 内容收集：组件轨先跑 `node scripts/check-changelog.mjs`（列出上个组件日志提交之后触达分发面的提交，非零即有漏），再按同一范围 `git log --oneline $(git log -1 --format=%H -- changelog/ui.md)..HEAD` 取提交；CLI 轨按 `git log --oneline $(git log -1 --format=%H -- changelog/cli.md)..HEAD` 与 `packages/cli/src` 取；未提交改动一并清点。
5. 只写消费方可见变更：新组件、新皮肤、新方案、CLI 行为变化、破坏性迁移；纯文档修订与站点内部重构不写。
6. 每条一行 `- ` 开头，动词开头祈使句，不写提交哈希；破坏性变更置顶，以 `Breaking:` 开头并给迁移动作（与 `npx litefy update` 的迁移检查对应）。
7. 两条轨不互相搬条目：CLI 轨只写命令与安装行为，组件轨只写组件与分发资源，互指文件路径、不引用对方小节号。
8. 写完自检：新小节是文件首个 `## x.y.z` 且正则可解析；CLI 本体发版走 `scripts/release.mjs <版本> --changelog`（只开空标题，条目仍按本技能写）；组件更新只插小节后 push，npm 包不动。
