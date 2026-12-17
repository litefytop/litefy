---
name: write-docs

description: 写或改项目文档：判定文档类别与落位并按正文规范成文。写或改任何文档、日志或项目说明前使用。
---

# 文档与日志

1. 落位按根 `AGENTS.md`「文档与日志」的五类产物；判不清先问「这是将来应该怎样，还是已经怎样」——前者进蓝图，后者进文档或日志。
2. 一类只一处正本，其他文件用路径引用；发现两处同义条文，删一处留指针。
3. 按读者分三处：开发者总览 `README.md`；外部使用说明 `content/docs/`（双语，中文正本）；设计语言 `app/ui/schemes/<slug>/design.md`。UI 用法（选型、变体与状态、坑、场景组合）只住 `packages/cli/skill/`（随 CLI 分发），`content/docs` 只留安装、demo、API、键盘与数据属性。
4. 文档写现状、就地改；蓝图写目标态、施工中只读；日志写历史、只追加；技能写步骤与本域规则（规则住 `references/`），不抄目标态细节。
5. 日志按发布单元一文件，同住 `changelog/`，文件名即单元名；新增单元 = 新增文件 + 同批改根 `AGENTS.md` 日志轨清单与 `.agents/docs/file-map.md`；日志必须入库。文件头三句：收什么、不收什么、怎么归档。
6. 正文模板：动笔前读 `references/doc-format.md`（章节骨架、相关组件模块、组件页示范）。
7. 输出压缩律（shadcn 同款）：代码块为主、文字辅助——每条命令、每个 demo、每个文件只配一句话，不解释原理、不复述代码、不写收尾总结；组件文档除 `## 解剖` 的 tsx 结构块外禁 codeblock，一律 demo 展示；utils 与安装、骨架、皮肤等非组件文档以代码块为主。
8. 用法节纪律与 utils 三节见 `references/doc-format.md` 第 2、4 条；门禁 `node scripts/check-doc-format.mjs` 挂 `types:check` 与 prebuild，违规当场修。
9. 相关组件模块由 docs-shell 自动渲染，mdx 禁手写；数据来自 `app/generated/component-relations.ts`（`copy-registry.js` 生成，勿手改），新增依赖关系改扫描口径。
10. 双语攒批：只改中文正本 `*.zh.mdx`，改完把 slug 移出 `content/docs/sync.json` 白名单，英文发版前一次补齐；门禁 `node scripts/check-i18n-sync.mjs`，细则见 `write-ui-docs` 的 `references/i18n-gate.md`。
11. 页目规范（写对应页面前先读）：指南页 `references/pages/guide.md`（维护链 `references/guide-page.md`）、组件导航 `references/pages/component-nav.md`、模板章节 `references/pages/templates.md`、utility 页 `references/pages/utility.md`。
12. 正文链接观感零手写：mdx 一律普通 markdown 链接，观感由 `.typography a` 统一承担（`typo-inline-link` 形态：常显下划线、行尾箭头、不折行、常态文本色、hover 主色悬停档）；站点件导航链接手写 `<a>` 沿用同一套 `typo-inline-link`。
13. 新项目按 `references/new-project.md` 一次建好骨架，缺项不开工；根 `AGENTS.md` 起手模板见 `references/agents-template.md`。
14. 路径搬迁或改名：脚本、生成物、registry 条目、文档直链、技能引用同批改；改完全局搜旧名，残留为零才收工。
15. demo 不归本技能：格式与维护链见 `write-ui-docs`（`references/demo-format.md`）；文档页只经 `<ComponentPreview>` / `<Installation>` 引用，不复写代码。