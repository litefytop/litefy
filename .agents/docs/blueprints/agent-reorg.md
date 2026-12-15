# agent-reorg

做什么：把 agent 配置统一到 standardize-agents 标准——蓝图迁 `.agents/docs/blueprints/` 镜像源文件路径、重写为 blueprint-writing 目标态格式并在重写时建立「组合」依赖、发现继承而非组合的记入 `.agents/docs/inheritance.md`。边界：不改 UI 源码行为、不动对外文档 `content/docs/`。

## 已完成

1. 蓝图镜像迁移（全部 251 份）：逐文件蓝图按源文件相对路径落 `.agents/docs/blueprints/app/{ui/{components,skins,utils,schemes},components,routes,lib,styles}` 与 `.agents/docs/blueprints/content/docs/`
2. 蓝图库并入 docs：`.agents/` 下不设顶级 `blueprints/`，全部蓝图住 `.agents/docs/blueprints/`；standard.toml 的 `[blueprints].dir` 与全仓引用同步；`[paths].ignore_dirs` 加 `blueprints` 保持「检查器不审计蓝图」的约定
3. 域级规则按归属落位（用户定 2026-12-13：局部规则必须住对应技能的 `references/`，全局规则住根 `AGENTS.md`）：`icon-contract.md` 归 `ui-source`；`demo-conventions.md` / `demo-templates.md` 归 `ui-docs`；`contrast.md` / `showcase-shared.md` 归 `site-shell`；`ui-rules.md` 与六份细则归 `ui-rules` 技能。`.agents/docs/` 只留契约与项目文档（`schemes.md`、`file-map.md`、`cli-distribution.md`、`theme-tint.md`、`inheritance.md`）与蓝图；`docs-tabs.md` 并入 `app/components/mdx.md`
4. 脚本与规则同步：`scripts/check-blueprint-sync.mjs`、blueprint-writing 自带 `new-blueprint.mjs` / `check-blueprint.mjs` 改为全路径镜像；standardize-agents 的 `[docs]` dir 切 `.agents/docs`、`[agent_docs]` 并入 `[docs]`；delivery、write-changelog、check-class-length、optimize-performance、AGENTS.md、docs/、scripts 内引用全部改齐
5. 技能层重整：blueprint-check 删除（收尾核对并入 blueprint-writing）；skill-authoring 删除（写作指南归 standardize-agents）；`ui-rules` 独立为技能（规则与六份细则住其 `references/`）；`file-map.md` 留 `.agents/docs/`（目录职责表属项目文档）；changelog → write-changelog、class-length → check-class-length、performance → optimize-performance。`.agents/skills/` 共十二项：blueprint-writing、check-class-length、delivery、docs-writing、new-scheme、optimize-performance、site-shell、standardize-agents、ui-docs、ui-rules、ui-source、write-changelog
6. 多源页蓝图拆分完成（每条路由有同名镜像蓝图）：
   - home 家族：`home-view.md`（主体正本，做什么/组合/步骤新格式）+ `home.md` / `neo-home.md` / `flat-home.md` / `neon-home.md`（各车道薄路由，组合链回 home-view，meta 差异逐条如实记录：minimal 有 robots、neo 无 canonical 无钳制、flat/neon 有 canonical 无 robots）
   - tools-color 家族：`tools-color-view.md`（主体正本，十六条步骤全量迁入）+ `tools-color.md` / `neo-tools-color.md` / `flat-tools-color.md` / `neon-tools-color.md`（各车道薄路由）
   - appearance 家族：`appearance-view.md`（编辑器契约正本）+ `showcase.md`（`showcase.tsx` 路由行为）已是同名镜像，仅修正标题归属

## 步骤

1. ~~蓝图重写为 blueprint-writing 格式~~ 已完成（2026-12-13）：258 份经 `temp/agent-reorg/blueprint-rewrite.mjs` 批量转换（做什么/组合/步骤；组合从源文件 import 面、re-export 面与 export * 桶级再导出生成，正文旧二级标题降为三级），10 份此前已转的跳过；坏链 0。备份在 `temp/agent-reorg/blueprints-backup/`（281 份，转换前状态）。收尾：
   - 做什么薄开头 141 份已回填（`temp/agent-reorg/purpose-fill.mjs` 从步骤首条描述提取职责句），无残留
   - 无单一源文件 9 份豁免：schemes 域 9 份（capsules/card/chip/elevation/kbd/paper/texture/typography 等，正本是 base.css 与各案 index.css 的 @utility 块，非 1:1 源文件）维持镜像豁免登记（原 `segment-group.md` / `toggle-group.md` 两份额外豁免已于 2026-12-15 并入 `segment.md` / `toggle.md`）
   - 既有失步修复：`filter-combobox.md` 补点名 `FilterComboboxStatus`（更早提交新增导出后蓝图未跟上，与重整无关），`check-blueprint-sync` 恢复全绿
2. ~~继承候选核对~~ 初筛完成（2026-12-13）：83 对「skin 直连 import 其它 skin」经类串重叠初筛——58 对零重叠（合法组装）、25 对低嫌疑（共串均为通用惯用串，人工抽查核实）、0 对覆盖嫌疑；结论与逐对数据记 `.agents/docs/inheritance.md` 与 `temp/agent-reorg/inheritance-verdicts.md`，待用户认可后关闭，不改源码
3. ~~多源页蓝图拆分~~ 已完成（见已完成第 6 条）
4. ~~镜像覆盖口径~~ 已定并落地（用户定 2026-12-13，选项 1）：豁免域登记——`app/demos/`、`app/generated/`、`app/ui/components/icon-*.tsx` 免蓝图（demo 与生成件），已写进 blueprint-writing SKILL.md 镜像规则与 `check-blueprint.mjs`（豁免源逐条 skip、源文件不存在即报路径错）；其余缺蓝图源文件 47 份全部补齐（app/components 12、app/lib 13、app/llms 3、app/routes.ts 与 routes 域 9、ui components 4、ui skins 5、ui utils 1），格式同目标态（做什么/组合/步骤）。全库 328 份，组合链接 631 条断链 0

## 组合

- [blueprint-writing](../../skills/blueprint-writing/SKILL.md) — 蓝图格式与镜像规则的依据
