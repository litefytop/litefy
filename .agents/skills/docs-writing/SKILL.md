---
name: docs-writing
description: 写或改 content/docs/ 正文（组件与 utils 的 API 文档、指南页正文）前调用——文档模板、章节纪律、相关组件块与双语攒批；demo 格式归 delivery 技能，页面结构与篇目归 content 蓝图。
---

# 文档正文（content/docs/**）

1. 模板正本：动笔前读本技能 `references/doc-format.md`——章节骨架、写法与示范全在里面（含键盘交互之后的相关组件模块），按模板写防错。
2. 输出压缩律（全站文档，用户定 2026-12-11，shadcn 同款）：代码块为主、文字辅助——每条命令、每个 demo、每个文件只配一句话，不解释原理、不复述代码、不写收尾总结段；组件文档禁 codeblock，一律 demo 展示；utils 与安装、骨架、皮肤等非组件文档以代码块为主（CLI 帮助文本样式，范本 shadcn CLI 文档）。
3. 相关组件是独立模块，固定在键盘交互之后、页面底部（heroui 同款）：由 docs-shell 自动渲染，mdx 正文禁止手写；数据来自 `app/generated/component-relations.ts`（`scripts/copy-registry.js` 生成，勿手改），新增依赖关系回 `copy-registry.js` 改扫描口径，详见 references/doc-format.md「相关组件模块」。
4. 用法节纪律：首个 demo 前一行概括（一句话单段落），utils 文档三节缺一不可——细则与门禁口径见蓝图第 1、4 条；门禁 `node scripts/check-doc-format.mjs` 挂 `types:check` 与 prebuild，违规当场修。
5. 双语攒批：只改中文正本 `*.zh.mdx`，改完把 slug 移出 `content/docs/sync.json` 白名单；英文发版前一次性补齐；双语门禁 `node scripts/check-i18n-sync.mjs`，细则见 delivery 技能 `references/i18n-gate.md`。
6. demo 不归本技能：demo 文件格式与维护链见 delivery 技能 `references/demo-format.md` 与 `references/ui-docs.md`；文档页只经 `<ComponentPreview>` / `<Installation>` 引用，不复写代码。
7. 正文链接观感零手写（用户定 2026-12-11 三定，2026-12-12 二次收口）：mdx 里一律写普通 markdown 链接，静置无下划线、hover 下划线、行尾导航箭头与不内折行由 `typo-link` 的 typography 作用域自动承担——禁止手写图标组件、箭头字符或折行处理类串；站点件（`app/components/`）的导航链接清单一律经 `PageNav` 的 `text` 变体装配（`ui/components/page-nav.md`），不得自拼 `<a>` 或手写链接观感类串。
8. 指南页（content/docs 根目录六篇）正文：域规则见 `.agents/blueprints/content/guide.md`，文风与双语纪律同本技能第 2、5 条。
