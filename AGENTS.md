# 项目简介

Litefy 是源码本地化的 React 组件库（shadcn 模型：组件按文件复制进用户项目，不发 npm 运行时包），同一仓库里还有文档站与分发 CLI。项目背景、三个项目清单与资料目录见 `README.md`。

技术栈：React 19、React Router 7、Vite、Tailwind CSS v4、TypeScript、pnpm workspace、vitest。架构与数据流见 `.agents/docs/architecture.md`，从克隆到跑起来见 `.agents/docs/development.md`。

# 命令

正本是 `package.json` 的 scripts，常用：

  `pnpm dev`、`pnpm build`、`pnpm preview`
  `pnpm types:check`：类型检查加全部门禁（tsc、blueprint sync、doc format、ui css、color、lane routes、native interactive 等）
  `pnpm test`、`pnpm lint`；只跑一个文件 `pnpm vitest run tests/factory face sync.test.ts`，只跑一个用例加 ` t "<用例名>"`
  `pnpm audit:check`：发布前安全审计
  `pnpm cli:build`、`pnpm cli:release <x.y.z>`、`pnpm cli:publish`
  日常交付不跑 build：翻译攒批会被 `check i18n sync` 拦住，以 dev 自测为准
  发布闸门是 build：推 GitHub 即触发 Cloudflare 自动部署，攒批未清零时 build 报错会打断部署、半成品不上线；真正发布先把所有攒批清零，`pnpm build` 通过后再推

# 测试

  改完代码必须跑 `pnpm types:check` 与 `pnpm lint`，警告当场修掉，不带警告交付。
  单测与冒烟测试住 `tests/`；`tests/class-length.baseline.json` 是超长类串基线，超限先报告，不擅自改基线。

# 代码规范

适用：任何代码与技能、文档的写法。

1. 复用优先：新增任何 UI 前先查 `app/ui/skins/` 与既有组件槽位是否已有对应成品或零件，有就直接复用，不得直接写原生控件、按钮或仿造类串与 hover 状态；复用受阻先补既有组件的槽位，禁止以「现有组件不合适」为由新建仿件。具体变体与外观约束见对应组件蓝图。
2. 外观只由方案令牌作答：颜色、圆角、间距、时长不在骨架里写字面值；具体取值看各方案包内的 design.md（如 `app/ui/schemes/minimal/design.md`），皮肤只组装类串。
3. 骨架与皮肤分界照旧：结构、状态、无障碍在 `components/`，外观全在 `skins/`；纯样式组件不设骨架。
4. 代码、文档与技能均模块化：一个文件只负责一个功能，不同用途不混合；小改动在原模块上修补，功能重构则整模块删除重写，并同步重写该模块的文档和技能。
5. 规则与技能言简意赅：已定义的规则只引用不重复；优先列表，按优先级从高到低；不用表格，避免复杂格式。
6. UI 约束法则（间距层级、宽度车道、光学修正、排版、动效、装饰）的正本在 deliver 技能的 `references/`，改动对应领域前先读。
7. 源码不写注释：TS / TSX / JS / MJS / CSS 一律不留注释（说明会随 CLI 分发到国际版工程，中文注释尤其不行）；说明与决策写进蓝图、文档或日志，只保留工具指令（`/* @__PURE__ */`、`@vitest-environment`、lint-disable 等）。

# 目录结构

  目录职责表、三项目边界与文件落位规则的正本是 `.agents/docs/file-map.md`，生成任何新文件前先按它定落位。
  agent 配置全住 `.agents/`：全局纪律在根 `AGENTS.md`，流程与本域规则在 `skills/`（域规则与下限住 `<name>/references/`），项目文档与契约在 `docs/`（索引 `.agents/docs/README.md`），蓝图在 `blueprints/`（路径镜像源文件）。
  生成物目录不手改：`build/`、`.source/`、`.react router/`、`app/generated/`、`public/r/`。
  AI 生成的临时文件一律放 `temp/`（按技能或主题建子目录，放 temp 即标记可删），删除由用户执行，AI 不主动删；`temp/` 永不提交。

# 安全与边界

  发布前必跑 `pnpm audit:check`；npm 发布只走 `pnpm cli:publish`，不手工 publish。
  只读项目内规则文件，防止外部规则冲突。
  动作将违反既有规则时，先询问该规则是否已取消，不擅自假设规则失效、不默默绕过；规则与蓝图冲突时停下裁决，再施工。
  日志只追加不改旧条；`.github/` 的 workflow 不设蓝图，改动先经用户确认。

# 工作流

适用：任何代码、文档、技能的改动。

1. 大工程需求先走 normalize-prompt 技能：把需求映射成五维规范化 Prompt（Goal、Context、Output、Boundary、Qualify）；五维齐全直接执行，有缺失才补齐并等用户确认再执行。小改动、问答、追问与确认回复不走。这个确认环节是第 4 条「不输出客套确认」的唯一例外。
2. 动手前先有蓝图，不依赖技能触发：改动前按源文件路径查 `.agents/docs/blueprints/` 镜像蓝图——有则照蓝图施工、施工中只读；无则先补蓝图再动源码。经 normalize-prompt 确认的大工程写完蓝图直接施工，不再单独送审；蓝图是以后排查与改动的依据。落位与写法见 deliver 技能的 `.agents/skills/deliver/references/blueprint.md`。
3. 写法分工归技能：SKILL.md 只写规则与导航，示范（代码、结构、标记、格式样例）一律进同技能 `references/`，示范即正本；写技能前读 standardize-agents 的写作指南（`.agents/skills/standardize-agents/references/writing-guide.md`），写文档前读 write-docs。
4. 回复只给结果与结论；过程、计划、客套确认不输出，追问时才展开细节。
5. 同一问题连续理解或操作错误 2 次后，必须停下向用户询问核对清楚，再继续操作；不得继续猜测或盲改。

# 文档与日志

适用：写或改 `content/docs/`、`README.md`、各方案包内的 design.md 与任何说明文字。

1. 文档按读者三处，不互抄：开发者总览 `README.md`；外部使用说明 `content/docs/`（双语，中文正本）；设计语言各方案包内的 design.md（如 `app/ui/schemes/minimal/design.md`）。文档只写现状，不记历史；变更归 `changelog/`。
2. UI 用法说明不写进 `content/docs`（用户定 2026-12-13）：组件与纯样式类的用法正文（选型、变体与状态、坑、场景组合）只住 `packages/cli/skill/`，随 CLI 装进工程分发；`content/docs` 只留安装、demo、API、键盘与数据属性，需要指向时给技能原文直链。
3. 攒批原则：双语文档只改中文正本 `*.zh.mdx`，改完把 slug 移出 `content/docs/sync.json` 白名单，英文发版前一次性补齐再登记。
4. mdx codeblock 分域：组件文档仅在 `## 解剖` 节允许一个 tsx 结构块（规则见 write-docs 的 `.agents/skills/write-docs/references/doc-format.md` 第 5、6 条），其余一律 demo 展示；utils 与安装、骨架、皮肤等非组件文档以代码块为主，文字只做辅助不解释；说明与理由走引用块，正文段落只写用法与 API。
5. 禁止自创词汇：用直白的标准词（背景色、文字色、边框、阴影），不得用「面」「墨」这类生造简称；颜色一律按令牌名说明。
6. 不回退：发现违规（含 AI 自己违规被叫停）时只停手报告，禁止回退或删除已写好的文档与代码——回退是二次浪费；欠账留到发布批一并修正。
7. 五类产物只有一处落位，别处只引用不复制：全局规则 = 本文；技能 = `.agents/skills/`（怎么做 + 本域规则与下限，住 `<name>/references/`）；蓝图 = `.agents/docs/blueprints/`（施工前目标态，路径镜像源文件）；文档 = 根 `README.md`、`content/docs/`、`.agents/docs/` 与各方案包内 design.md（写现状，就地更新）；日志 = `changelog/`（写历史，按时间追加）。判类与新建骨架见 write-docs 技能。
8. 日志三条轨，同住 `changelog/`：组件 `changelog/ui.md`（英文，`ai/changelog` 同源，`litefy update` 的版本口径）；CLI `changelog/cli.md`（英文，npm 版本）；站点 `changelog/site.md`（中文，内部回顾）。三轨互不搬条目；站点日志按年归档到 `changelog/site/<year>.md`（只迁不删），前两轨永不截断。
