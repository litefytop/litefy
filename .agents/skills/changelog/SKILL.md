---
name: changelog
description: 发版、插版本小节或被要求写版本更新文档时调用——自动收集变更、写 packages/cli/CHANGELOG.md 新小节
---

# CHANGELOG 自动撰写

1. 真相源、版本双轨与发版管线看蓝图 `.agents/blueprints/distribution/cli.md`（「版本变更真相源」条），此处不重复
2. 落笔位置：`packages/cli/CHANGELOG.md`，新小节 `## x.y.z` 插在文件头说明段之后、旧小节之上（最新在最上），标题下留一空行；标题格式必须被 `^## \d+\.\d+\.\d+\s*$` 命中（`litefy update` 与 `parseChangelog` 都按它取版本）
3. 版本号：用户给了就用；没给按变更量定——破坏性变更 minor（0.x 阶段不走 major）、新组件或新功能 minor、修缺陷 patch；拿不准就问用户
4. 内容收集：先跑 `node scripts/check-changelog.mjs` 确认漏写范围（它列出上个 CHANGELOG 提交之后触达分发面的提交，退出码非零即有漏；脚本规则看 cli.md 蓝图「发版覆盖检查」条），再按同一范围 `git log --oneline $(git log -1 --format=%H -- packages/cli/CHANGELOG.md)..HEAD` 取提交，feat / fix / refactor 同类项归并成一条；未提交的工作区改动一并清点入账
5. 只写消费方可见变更：新组件、新皮肤、新方案、CLI 行为变化、破坏性迁移；纯文档修订与站点内部重构不写
6. 语言英文（随 `ai/changelog` 分发、`litefy update` 输出给用户侧 AI 读，与 ai/skill 同为英文单语）；每条一行 `- ` 开头，动词开头祈使句，不写提交哈希
7. 破坏性变更条目置顶，以 `Breaking:` 开头并给迁移动作（与 `npx litefy update` 的迁移检查输出对应）
8. 写完自检：新小节是文件首个 `## x.y.z` 标题且正则可解析；CLI 本体发版走 `scripts/release.mjs <版本> --changelog`（它只开空标题，条目仍按本技能写）；组件更新只插小节后 push，npm 包不动
