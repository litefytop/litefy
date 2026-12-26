---
name: file-map
description: AI 需要了解项目结构、判断新文件落位、找某个职责归属时调用
---

# 结构原则

1. 主应用 = 文档站 + UI 库，同居 `app/`
2. UI 库走 shadcn 式源码分发，正本留 `app/ui/`，不进 `packages/`
3. `packages/` = 需要隔离依赖的分发单元

# 目录

1. `app/` — 文档站与组件库的全部源码
   1. `app/ui/components/` — 无头组件骨架：零样式，只发逻辑 `data-*` 与 aria。字段排版的正本在 `field.tsx`（`Field` 描边框 + `FieldShell` 的 label / 描述 / 错误行 + `useFieldIds`）；控件不得 import `form.tsx`，校验只经 `FormField` 的 `{ invalid, error }` 两个普通 props 进入（用户定 2026-12-15）
   2. `app/ui/skins/` — 皮肤正本：全部组件一份类串，方案只切 token。组件按三形态落位（用户定 2026-12-11，查 `packages/cli/registry.json` 条目 `type` 即辨，不必翻文件）：
      - 有骨架组件：`components/<name>.tsx` + `skins/<name>.tsx` 同名配对，registry `type: "component"` 条目（url + skin 字段），`add` 装骨架带皮肤
      - 纯样式组件（无骨架）：只有 `skins/<name>.tsx`，registry `type: "skin"` 条目（仅 url，如 callout / badge），`add` 直接装皮肤文件
      - 纯样式类（kbd / card / capsules）：连 TS 文件都没有——`app/ui/schemes/base.css` 的 `@utility`，无 registry 条目、无需安装，正本 `.agents/docs/blueprints/app/ui/schemes/kbd.md`、`.agents/docs/blueprints/app/ui/schemes/card.md` 与 `.agents/docs/blueprints/app/ui/schemes/capsules.md`；判据：样式服务跨组件复用且零逻辑，配色由消费方 class 串组合
   3. `app/ui/schemes/<slug>/` — 方案包：只有 `index.css` 与 `design.md`（设计语言正本，中英两份，英文攒批翻译）；四案同构的共享样式基底在 `app/ui/schemes/base.css`，方案文件只留令牌值、色梯块（历史兼容）与签名补丁
   4. `app/ui/utils/` — 无头 hooks 与工具
   5. `app/components/` — 文档站业务壳
   6. `app/demos/` — 组件示例，文档代码块唯一来源；`templates/` 子目录为场景模板 demo（一模板一目录一 `demo.tsx`），布局类整页模板同住此层（`category: "layout"`）
   7. `app/routes/` — 路由模块，每条车道只 link 自己的样式入口
   8. `app/lib/` — 文档站共享工具（i18n、seo、clipboard、demo-table 等）
   9. `app/llms/` — llms.txt 路由模块
   10. `app/styles/` — 业务层 CSS：reset、shiki、site
   11. `app/assets/` — 静态资源（logo、showcase 图）
   12. `app/generated/` — 生成物，不手改
2. `content/docs/` — 双语文档 mdx：根目录为指南页与总览，`component/` 与 `utils/` 为各自 API 文档，`utility/` 为纯样式类页（kbd / typography / card / capsules），`templates/` 为模板章节（常见场景的成品组合）；`_meta.ts` 管导航，`sync.json` 记录双语同步白名单
3. `packages/cli/` — npm 包 `litefy` 分发正本；`skill/` 是对外发放的 AI 技能静态正本（`SKILL.md` 入口 + `usage.md` 跨组件默认用法 + `references/` 逐族用法与纯样式类、场景模板），与仓库 `.agents/skills/` 互不复制；用法见 `packages/cli/readme.md`
4. `scripts/` — 仓库自有脚本，逐文件见下节
5. `.agents/docs/blueprints/` — 蓝图正本，路径镜像源文件；落位与命名规则见 deliver 技能 blueprint 参考；文档页规范不在蓝图，归 `.agents/skills/write-docs/references/pages/`
6. `.agents/skills/` — 技能正本（`.agents/skills/<name>/SKILL.md`），遵循 `.agents/skills` 开放标准目录约定
7. `temp/` — 工作区，永不提交；AI 应开发者要求生成的讨论、交接等临时文档一律放这里
8. `changelog/` — 日志正本，三条轨：`ui.md` 组件（英文，`ai/changelog` 同源）、`cli.md` CLI（英文，npm 版本）、`site.md` 站点（中文，内部回顾）；互不参杂
9. `tests/` — Vitest 单测与冒烟测试（`*.test.ts(x)`），`class-length.baseline.json` 是超长类串基线
10. `public/` — 站点静态资源与构建期镜像 `public/r/`；整目录默认不入库（`.gitignore`），只有早期少数文件例外
11. 生成物目录（不手改）：`build/`、`.source/`、`.react-router/`、`app/generated/`；`.screenshots/` 为本地截图产物，不入库
12. `.github/` — CI 与安全扫描 workflow，不设蓝图

# scripts/ 逐文件

1. `copy-registry.js` — 扫描 `app/ui` 生成 `packages/cli/registry.json`，prebuild 第一步
2. `build-page-trees.mjs` — 扫描 `content/docs` 生成 `app/generated/page-trees.ts`，文档导航数据
3. `check-i18n-sync.mjs` — 挂 prebuild，拦截未同步双语的文档
4. `check-doc-format.mjs` — 用法节一行概括、demo 根容器居中与文档标题无括号门禁，挂 prebuild 与 types:check
5. `check-blueprint-sync.mjs` — 蓝图与源码一一对应门禁，挂 types:check（源码导出未在蓝图点名即失败；反向也管：components / skins / utils / icons 四域里没有同名源文件的孤儿蓝图即失败，`index.md` 桶文档除外）
6. `check-ui-css.mjs` — UI 库 class 冗余门禁，挂 types:check（重复 token、无效 relative、冗余 display、无意义 cn 拆分）
7. `security-audit.mjs` — `cli:publish` 的前置安全检查
8. `sync-sources.mjs` — 经 `cli:sync` 把 registry 指向的仓库源文件镜像进 `packages/cli/sources`，CLI 离线安装兜底
9. `check-lane-routes.mjs` — 车道页面族完整性门禁，挂 types:check（以 STYLE_TEMPLATES 为单一事实源比对 routes.ts、预渲染与链接白名单；页面族为首页 / docs / showcase / tools/color / tools/appearance）
10. `preview-static.mjs` — `preview:static` 脚本：构建后本地静态预览，按产物 SPA 回退约定伺服 `build/client/`（路由路径回落 `__spa-fallback.html`、缺失资源 404），正本 `.agents/docs/blueprints/app/react-router.config.md`「本地静态预览」节
11. `check-sidebar-labels.mjs` — 侧栏标题语言门禁，挂 prebuild 与 types:check（读 `build-page-trees.mjs` 生成物：zh 标题只许汉字，U+3400–U+4DBF / U+4E00–U+9FFF；en 标题不许含汉字；`displayName` 缺语言或 `_meta.ts` 条目缩进写坏导致回落正文标题即失败）
12. `highlight-plugin.ts` — Vite 预高亮插件（挂 `vite.config.ts`，enforce pre）：拦截 `?highlight` 查询，按扩展名选语言（tsx / ts / css / md，失败回落 text）在构建期与 dev 请求时用 shiki 产出 `{ code, html, lang }` 默认导出；dev 下随源文件变更失效重编译
13. `check-design-sync.mjs` — 方案设计规范同步门禁，挂 types:check：解析四案 `design.md` YAML（数值唯一权威）比对 `index.css` 的 `:root` / `.dark` / `@theme` 令牌（颜色、label 排版、圆角、间距、高度、边框、动效、阴影、渐变、glow）
14. `sync-scheme-identities.mjs` — 从四案 `design.md` YAML 生成 `app/lib/scheme-identities.gen.ts`（日 / 夜四槽身份色卡）；predev / prebuild 自动重跑，`--check` 挂 types:check 拦截手改或过期生成物

# 落位与维护

1. 先查目录职责表：哪个目录管这件事，文件就放哪
2. 主应用代码进 `app/` 对应子目录；分发物进 `packages/`
3. 新技能进 `.agents/skills/<name>/SKILL.md`，正本唯一，不放别处
4. 新文件能被目录职责 + 文件名推断：不改本文件
5. 推断不出来：在对应目录行下补一句
6. `scripts/` 新增脚本：必须同时补逐文件一节
