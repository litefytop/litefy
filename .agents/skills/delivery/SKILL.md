---
name: delivery
description: 任何代码或文档改动前调用——蓝图先行，按域分支施工，门禁后逐环交付（demo→文档→双语门禁）。合并原 blueprint / ui-source-workflow / ui-docs-workflow / guide-workflow / batching；UI 约束法则见 ui-rules，结构落位见 file-map，新增风格见 new-scheme。
---

# 交付链（改了上游就逐环检查下游，不许只改一环）

1. 蓝图先行：开工前读 `references/blueprint.md`，按域判定找 `.agents/blueprints/` 对应蓝图；无蓝图先补域定义再建文件。蓝图重写永远第一个执行：先把目标蓝图整文件重写（Write 覆盖）经用户同意，之后才动源码，施工中蓝图只读。
2. 域分支施工：
   1. UI 库源码（components / skins / utils，不含 schemes）→ `references/ui-source.md`
   2. 组件/utils 文档正文（content/docs/component、utils 的 mdx）→ 转 docs-writing 技能（模板见其 `references/doc-format.md`）
   3. demo（app/demos）与文档页维护链 → `references/ui-docs.md`
   4. 指南页（content/docs 根目录六篇正文）→ `references/guide.md`
   5. 新增风格（schemes 第三套起）→ 转 new-scheme 技能
3. 门禁：源码 `pnpm types:check` 零警告（内含 tsc 与 check-blueprint-sync / check-doc-format / check-icon-adapters / check-ui-css / check-color-pairs / check-lane-routes / check-native-interactive 七道脚本门禁）+ lint 零警告；双语 `node scripts/check-i18n-sync.mjs`；交付不跑 build（翻译攒批会拦 build）。每次改动完成后必须跑门禁，报错当场清零，不许带违规交付。
4. 源码门禁通过后必须走 `references/ui-docs.md` 交付 demo/文档，禁止跳过或绕开手写。
5. 攒批与不回退纪律：正本在根 `AGENTS.md`「文档与日志」节（改中文移出白名单、英文发版前一次性补齐；发现违规只停手报告，禁止回退已写好的文档）。

# 参考文件（按触发条件读，不凭记忆）

1. `references/blueprint.md`——任何改动前读：域划分、三层目录、命名与写法
2. `references/ui-source.md`——写改 UI 源码前读：源码律、门禁、维护链
3. `references/ui-docs.md`——写改 demo/文档前读：格式路由与维护链
4. `references/guide.md`——维护指南页前读
5. `references/skin-rules.md`——写改任何皮肤串前读：通用外观律（含间距层级、宽度车道、光学修正）
6. `references/typography.md`——定字号 / 行高 / 字距 / 行宽、写中文正文前读
7. `references/motion.md`——定时长 / 缓动、写过渡与动画前读
8. `references/decoration.md`——写渐变背景 / 光晕 / 着色器 / 动态背景前读
9. `references/demo-format.md` / `i18n-gate.md`——写 demo / 双语门禁时读；文档正文归 docs-writing 技能