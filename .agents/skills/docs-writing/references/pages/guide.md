# 指南页正文规范（content/docs/ 根目录）

- 本规范只负责指示性正文：介绍、安装、智能体接入、动画与系统设置；总览归 `.agents/docs/blueprints/content/docs/overview.md`（主体是示例墙，不是文档），组件与 utils API 的骨架与外观分别归 `.agents/docs/blueprints/app/ui/components/`、`.agents/docs/blueprints/app/ui/skins/`、`.agents/docs/blueprints/app/ui/utils/` 蓝图。
- 导航外壳（侧栏面板、顶栏、页脚工具区、目录）归 `.agents/docs/blueprints/app/components/docs-shell.md`；外观与动效面板归 `.agents/docs/blueprints/app/components/appearance-panel.md`；应用内动效偏好归 `.agents/docs/blueprints/app/ui/utils/use-motion-preference.md`；顶部横幅归 `.agents/docs/blueprints/app/components/motion-preference-notice.md`。本规范只维护篇目与正文。
- 侧栏由界面域渲染，本域只提供它消费的导航数据；一级、二级只表示显示层级，领域不随侧栏层级变化。
- 指南页不使用组件 demo；正文里必要的文档站业务交互（实时偏好状态等）放 `app/components/`，按 `.agents/docs/blueprints/app/components/` 蓝图维护。
- 文风律（用户定 2026-12-11，shadcn 同款）：代码块为主、文字辅助——每条命令、每个文件只配一句话，不做解释、不复述代码、不写收尾总结、不做括号解释；组件文档禁 codeblock、一律 demo 展示，安装、智能体接入等非组件指南页以代码块为主。规范正本见技能 `SKILL.md` 第 7 条。
- 正文与文档站交互组件按 delivery 的 guide 参考维护；引用的 UI 库能力按对应源码蓝图交付。
- 中文为正本；日常修改完成局部验证；英文同步与完整构建属于发版流程。
- 篇目按导航顺序：介绍 → 安装 → 图标库 → 智能体接入 → 动画与系统设置；slug 与中英标题以 `content/docs/_meta.ts` 为准。
- 手动源码分发已取消，只支持 CLI 安装（用户定 2026-12-16）：不设骨架（headless）与皮肤（styles）指南页，源码展示不作分发预览；design.md 的展示并入智能体接入页。

## 导航与领域边界

- 文档导航正本为各目录 `_meta.ts`；指南页由本规范维护，组件与 utils 各按自己的领域蓝图维护。
- 内容篇目分四目录：`component/` 组件（可安装件）、`utils/` 工具函数、`utility/` 样式类——kbd、typo-* 等纯样式件（无组件封装、无导出、无安装，随皮肤样式层自带）归样式类，文档只写用法；`templates/` 模板（常见场景的成品组合）归同目录 `templates.md`。
- 侧栏里的界面入口（非正文页，如颜色工具）由壳层追加，见 `.agents/docs/blueprints/app/components/docs-shell.md`；入口指向的页面本身归 `.agents/docs/blueprints/app/routes/`，本域只写指向它的正文句子。

## 1. 介绍（index → content/docs/index.zh.mdx）

shadcn 简介页同款结构，纯文字无交互（不摆 demo、不摆代码块，命令写行内）：

- 开篇：定位一句（源码本地化的 React 19+ UI 工具库与代码分发平台，面向现代浏览器，开源开放代码）+「这不是一个组件库」论点 + 传统组件库的定制困境。
- 原则章：开放代码 → 骨架与皮肤分离 → 组合 → 分发 → 漂亮的默认值 → AI 就绪，每章一段立论 + 若干要点；骨架与皮肤分离写清 `components/` / `skins/` / `schemes/` 三样分工与 headless 模式，漂亮的默认值列四套方案与无障碍下限。
- 环境要求：React 19+、TypeScript、Tailwind CSS 4、Web 基线现代浏览器。
- 上游更新问答：`npx litefy update` 按已装清单重拉覆盖、重写技能、打印变更小节；提醒更新前提交本地改动。
- 事实以根 `README.md`、`.agents/docs/schemes.md` 与 `cli-distribution.md` 为准；文末给安装与智能体接入两处导航。

## 2. 安装（installation → content/docs/installation.zh.mdx）

shadcn CLI 文档同款结构，每条命令一节 = 一句话说明 + PackageManagerCard 命令卡 + 选项代码块（Usage / Options 帮助文本样式）；说明以 `packages/cli/readme.md` 为准。

- 篇目：init / add / install / rm / repair / update / clean / uninstall / 配置文件
- init 节：一句话（生成 `litefy.json`、创建 `ui/litefy` 目录结构与聚合 barrel、安装依赖）+ 命令块 + 选项块（`-y` / `-s` / `-i`）；交互流程、图标库与方案的一次性决定、样式自动同步、删配置重 init、未初始化自动触发等机制细节不进正文（用户定 2026-12-11）
- 配置文件节：目录四层与默认父目录 `./src` 一句话 + 根级四字段（scheme / iconLibrary / version / skill）各一行
- 其余命令节各一句话，不加机制解释段

## 3. 图标库（icons → content/docs/icons.zh.mdx）

独立指南页（用户定 2026-12-16：骨架页删除后图标库单独成篇，保留可替换图标库的可发现性）。

- 页首一句：图标逐个落在 `ui/icons/icon-<字形>.tsx`、无汇总文件；图标库 `litefy init` 三选一。
- 预览节：一行说明 + `<IconAdapterPlayground />`——三库切换、点图标复制组件导出名（`ArrowDownIcon`，不显示源库原名）；图标瓦片是正方形 `span`（`size-14`）包图标、下方名称（app 图标网格形态，禁横向 chip；名称列宽 9rem 让导出名单行显示、行高一致，用户定 2026-12-16），网格 `auto-fill` 最小 9rem 列。
- 选用与替换：lucide 默认（内联 SVG 零依赖）与另两库（包装 npm 包）、`-i` 参数 / `iconLibrary` 字段、换库删 `litefy.json` 重 init、缺字形内联回退与手写同名导出。

## 4. 智能体接入（agents → content/docs/agents.zh.mdx）

面向 AI 编码助手的双语文档集（antd for-agents 模式），按关注点拆分：结构文档皮肤无关，design.md 皮肤专属；不做 headless/皮肤两套平行文档。

文档集组成：

- `/:lang/llms.txt`：文档导航索引（app/llms/ 路由输出）
- `/:lang/llms-full.txt`：组件全文文档；按 locale 分语，即 antd 的 llms-full + llms-full-cn
- `design.md`：皮肤专属，由各皮肤目录产出；本页文件清单只写用途与占位符链接口径（`https://litefy.top/r/app/ui/schemes/<方案名>/design.md`，与 `agents-prompt` 文案同口径），不列各皮肤直链。中英两份，英文按攒批补齐。这是唯一的皮肤专属文件——技能不随包分发，消费方只读文档与 design.md

页面内容：

- 设计语言文件：页内以 `<DesignDocs />` 直出当前车道的 design.md，无列表无切换、正文不写任何风格事实（用户定 2026-12-16：手动源码分发取消、骨架与皮肤两篇指南页删除，design.md 展示并入本页）
- 页首引导句（`<AgentPrompt />`）：只给一句让 AI 执行 `npx litefy@latest prompt --lang <zh|en>` 取回完整接入指令的引导，附无终端时读 `llms.txt` 的兜底；完整指令正本住 CLI（`packages/cli/src/prompt/text.ts`），随 npm 包装进工程、与 CLI 版本一致，页面不复述全文（用户定 2026-12-16）。完整指令覆盖文档入口、新项目流程、样式与导入、headless / 皮肤之分、技能用法入口与更新指令
- 新项目流程：按步骤编号，每步一句说明 + 对应代码块（用户定 2026-12-16）；使用 `litefy@latest`，明确 React 19+、TypeScript、Tailwind CSS 4 前提，覆盖 `init` / `add`、样式表导入和皮肤 / headless 组件导入；固定版本仅用于临时冒烟测试
- 文件清单表：名称、URL、语言、用途、适用范围（headless/皮肤）；URL 一律取最新（`@main`），不固定提交——样式变更不动 API，消费方随时可升级（用户定 2026-11-27）
- 消费规则含「默认用法」条目：开发者未指定时，让助手按技能内 `usage.md` 生成（跨组件默认用法），开发者自己的想法永远优先（用户定 2026-11-29：表述为默认用法，不构成对人的强制约束）
- 技能内容展示：文件清单里 SKILL.md 与 usage.md 条目用 `/r/` 原文直链（`https://litefy.top/r/packages/cli/skill/SKILL.md` 与 `.../usage.md`），人点开即读技能内容，页面不嵌入技能全文——原文唯一真相源，页面不复制（用户定 2026-11-29：用法参考页删除，内容由技能 usage.md 承载，人在本页经直链查看）
- 更新感知：更新闭环三步（update 重拉重写技能 → stdout 打印变更小节 → 助手按迁移清单检查）；变更小节真相源是 `changelog/ui.md`（registry 条目 `ai/changelog`），页面放直链 `https://litefy.top/r/changelog/ui.md` 供人查阅，不在页面复述小节
- 接入方式：在线读取 URL / 复制全文

## 5. 动画与系统设置（motion → content/docs/motion.zh.mdx）

- 面向使用者说明系统减少动态效果、应用内动效设置与组件主动暂停的关系，不把偏好当作环境错误。
- 应用内设置分为跟随系统、减少动态、完整动态；完整动态会忽略系统设置，正文要明确提示。入口在导航外壳的外观面板，不在正文里复制控件。
- 恢复动画以应用内为主：外观面板选“完整动态”，它优先于系统偏好；系统设置不维护各版本路径，只说明方向（Windows 开启动画效果、macOS 关闭减少动态）并外链 MDN。保留减少动态效果也是有效选择，不提供修改系统设置的网页按钮。
- 浏览器开发者工具的媒体查询模拟可能覆盖系统设置；检测结果以 `prefers-reduced-motion: reduce` 为准。
- 用文档站业务组件 `MotionPreferenceStatus` 同时显示系统偏好、应用内模式与合并后的实际效果；不嵌 `ComponentPreview`、不展示示例源码，开发者 API 链接到 utils 文档，不在本页复制接口说明。
- 明确 Banner 使用系统与应用内偏好合并后的结果，`playing` 不能绕过；恢复动画后仍受播放开关和悬停影响；页面不强制启用动画。
- 顶部提示为固定叠层，可随时关闭；关闭按标签页会话记忆，不改变任何偏好。

## 交付状态

- `_meta.ts`：篇目与顺序如篇目清单，slug 与中英标题一体。
- 翻译欠账由 `content/docs/sync.json` 白名单记账：改中文只移出白名单，发布前一次性补齐并登记，未翻译页面不登记。
- 验收 = dev 自测相符 + 双语门禁脚本；完整构建只在发布前跑，细则引用 delivery 的 guide 参考。
