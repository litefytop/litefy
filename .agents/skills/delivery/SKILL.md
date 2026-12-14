---
name: delivery

description: 任何代码或文档改动的统一交付入口：判定落位并接入对应域技能与门禁链。项目内有代码、文档或技能要改动时使用。
---

# 链

1. 蓝图先行：开工前读 `references/blueprint.md`，按源文件路径找 `.agents/docs/blueprints/` 镜像蓝图；无蓝图先用 blueprint-writing 的 `new-blueprint.mjs` 补骨架再填。蓝图重写永远第一个执行：先把目标蓝图整文件重写（Write 覆盖）经用户同意，之后才动源码，施工中蓝图只读。
2. 按改动落在哪个目录转交单域技能，一个域一个技能，不跨域混改：
   1. `app/ui/components` / `app/ui/skins` / `app/ui/utils` → `ui-source` 技能
   2. `app/demos` 与文档页维护链 → `ui-docs` 技能
   3. `app/components` / `app/routes` / `app/styles` → `site-shell` 技能
   4. `content/docs` 的 mdx 正文与指南页 → `docs-writing` 技能
   5. `app/ui/schemes` 新增一套风格 → `new-scheme` 技能
3. 门禁：源码 `pnpm types:check` 零警告（内含 tsc 与 check-blueprint-sync / check-doc-format / check-icon-adapters / check-ui-css / check-color-pairs / check-lane-routes / check-native-interactive 七道脚本门禁）+ lint 零警告；双语 `node scripts/check-i18n-sync.mjs`；交付不跑 build（翻译攒批会拦 build）。报错当场清零，不许带违规交付。
4. 顺序：源码改动 → 源码门禁 → demo → 文档正本 → 格式门禁 → 双语门禁。改了上游就逐环检查下游，不许只改一环；源码门禁通过后必须走 `ui-docs`，禁止跳过、禁止绕开手写。
5. 攒批与不回退纪律：正本在根 `AGENTS.md`「文档与日志」节（改中文移出白名单、英文发版前一次性补齐；发现违规只停手报告，禁止回退已写好的文档）。build 是发布闸门：攒批未清零时 build 必报错，推送后 Cloudflare 部署被打断、半成品不上线；真正发布先清零攒批、`pnpm build` 通过再推。

# 全局规则（跨域共用，按触发读，不凭记忆）

1. `references/blueprint.md`——任何改动前读：域划分、三层目录、命名与写法
2. `references/skin-rules.md`——写改任何类串前读：间距层级、宽度车道、光学修正、状态成对
3. `references/typography.md`——定字号 / 行高 / 字距 / 行宽、写中文正文前读
4. `references/motion.md`——定时长 / 缓动、写过渡与动画前读
5. `references/decoration.md`——写渐变背景 / 光晕 / 着色器 / 动态背景前读

# 加规则的落点

新增规则不改本文件：域规则写进对应单域技能的 `references/`；全局纪律写进根 `AGENTS.md`。`.agents/docs/` 只放项目文档与蓝图，不放规则；本文件只按域加一行转交。
