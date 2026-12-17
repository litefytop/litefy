# agent-reorg

做什么：把 agent 配置统一到 standardize-agents 标准——蓝图迁 `.agents/docs/blueprints/` 镜像源文件路径、重写为 write-blueprint 目标态格式并在重写时建立「组合」依赖、发现继承而非组合的记入 `.agents/docs/inheritance.md`。边界：不改 UI 源码行为、不动对外文档 `content/docs/`。

## 已完成

1. 蓝图镜像迁移：逐文件蓝图按源文件相对路径落 `.agents/docs/blueprints/app/{ui/{components,skins,utils,schemes},components,routes,lib,styles}` 与 `.agents/docs/blueprints/content/docs/`。
2. 蓝图库并入 docs：`.agents/` 下不设顶级 `blueprints/`；`standard.toml` 的 `[blueprints].dir` 与全仓引用同步；`[paths].ignore_dirs` 加 `blueprints`（检查器不审计蓝图）。
3. 域级规则按归属落位（局部规则住对应技能的 `references/`，全局规则住根 `AGENTS.md`）：`icon-contract.md` 归 `write-ui`；`demo-conventions.md` / `demo-templates.md` 归 `write-ui-docs`；`contrast.md` / `showcase-shared.md` 归 `write-site-shell`；`check-ui-rules/SKILL.md` 与六份细则归 `check-ui-rules`。`.agents/docs/` 只留契约与项目文档（`schemes.md`、`file-map.md`、`cli-distribution.md`、`inheritance.md`）与蓝图；`docs-tabs.md` 并入 `app/components/mdx.md`。
4. 脚本与规则同步：`scripts/check-blueprint-sync.mjs`、write-blueprint 的 `new-blueprint.mjs` / `check-blueprint.mjs` 改为全路径镜像；standardize-agents 的 `[docs]` dir 切 `.agents/docs`；deliver、write-changelog、check-class-length、optimize-performance、AGENTS.md、docs/、scripts 内引用改齐。
5. 技能层：`.agents/skills/` 共十二项——write-blueprint、check-class-length、deliver、write-docs、new-scheme、optimize-performance、write-site-shell、standardize-agents、write-ui-docs、check-ui-rules、write-ui、write-changelog。
6. 多源页蓝图拆分（每条路由有同名镜像蓝图）：home 家族（`home-view.md` 主体 + `home.md` / `neo-home.md` / `flat-home.md` / `neon-home.md` 薄路由）、tools-color 家族（`tools-color-view.md` 主体 + 四薄路由）、appearance 家族（`appearance-view.md` 编辑器契约 + `showcase.md` 路由行为）。

## 步骤

1. 蓝图格式转换完成：258 份经 `temp/agent-reorg/blueprint-rewrite.mjs` 批量转为「做什么 / 组合 / 步骤」；备份在 `temp/agent-reorg/blueprints-backup/`（281 份）。
   - 无单一源文件 9 份豁免：schemes 域 9 份（capsules / card / chip / elevation / kbd / paper / texture / typography 等，正本是 base.css 与各案 index.css 的 `@utility` 块）维持镜像豁免登记。
   - 既有失步修复：`filter-combobox.md` 补点名 `FilterComboboxStatus`，`check-blueprint-sync` 全绿。
2. 继承候选核对完成：83 对「skin 直连 import 其它 skin」经类串重叠初筛——58 对零重叠（合法组装）、25 对低嫌疑、0 对覆盖嫌疑；记 `.agents/docs/inheritance.md` 与 `temp/agent-reorg/inheritance-verdicts.md`，不改源码。
3. 多源页蓝图拆分完成（见「已完成」第 6 条）。
4. 镜像覆盖口径：豁免域登记——`app/demos/`、`app/generated/`、`app/ui/components/icon-*.tsx` 免蓝图，写进 write-blueprint SKILL.md 镜像规则与 `check-blueprint.mjs`（豁免源逐条 skip、源文件不存在即报路径错）；其余缺蓝图源文件 47 份已补齐；全库 328 份，组合链接 631 条断链 0。

## 组合

- [write-blueprint](../../skills/write-blueprint/SKILL.md) — 蓝图格式与镜像规则的依据