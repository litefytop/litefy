---
name: deliver

description: 任何代码或文档改动的统一交付入口：判定落位并接入对应域技能与门禁链。项目内有代码、文档或技能要改动时使用。
---

# 链

1. 蓝图先行：读 `references/blueprint.md`，按源文件路径找 `.agents/docs/blueprints/` 镜像蓝图；无则 `node .agents/skills/write-blueprint/scripts/new-blueprint.mjs <源文件>` 补骨架再填。先整文件重写目标蓝图（Write 覆盖）并经用户同意，再动源码；施工中蓝图只读。
2. 按目录转交单域技能，一域一技能，不跨域混改：
   - `app/ui/components` / `app/ui/skins` / `app/ui/utils` → `write-ui`
   - `app/demos`、文档页维护链 → `write-ui-docs`
   - `app/components` / `app/routes` / `app/styles` → `write-site-shell`
   - `content/docs` 的 mdx 与指南页 → `write-docs`
   - `app/ui/schemes` 新增风格 → `new-scheme`
3. 门禁零警告：`pnpm types:check`（tsc + `check-sidebar-labels` / `check-blueprint-sync` / `check-doc-format` / `check-icon-adapters` / `check-distribution-shape` / `check-ui-css` / `check-ui-side-effects` / `check-color-pairs` / `check-color-pairing` / `check-text-background` / `check-lane-routes` / `check-native-interactive`）+ `pnpm lint`；双语 `node scripts/check-i18n-sync.mjs`。交付不跑 build（翻译攒批会拦 build，发布闸门才跑）；报错当场清零，不带违规交付。
4. 顺序：源码改动 → 源码门禁 → demo → 文档正本 → 格式门禁 → 双语门禁。改上游逐环查下游；源码门禁通过后必须走 `write-ui-docs`，不得跳过或手写。
5. 攒批与不回退：正本在根 `AGENTS.md`「文档与日志」节；发现违规只停手报告，不回退已写内容。

# 全局规则（按触发读，不凭记忆）

- `references/blueprint.md` — 任何改动前：域划分、命名与写法
- `references/skin-rules.md` — 写改任何类串前：间距层级、宽度车道、光学修正、状态成对
- `references/typography.md` — 定字号 / 行高 / 字距 / 行宽、写中文正文前
- `references/motion.md` — 定时长 / 缓动、写过渡与动画前
- `references/decoration.md` — 写渐变 / 光晕 / 着色器 / 动态背景前

# 加规则的落点

域规则进对应单域技能的 `references/`；全局纪律进根 `AGENTS.md`；`.agents/docs/` 只放项目文档与蓝图。本文件只按域加一行转交。