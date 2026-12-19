# 指南页正文规范（content/docs/ 根目录）

- 只负责指示性正文：介绍、安装、图标库、智能体接入、动画与系统设置。总览归 `blueprints/content/docs/overview.md`（示例墙）；组件与 utils API 归 `blueprints/app/ui/` 对应蓝图；导航外壳归 `blueprints/app/components/docs-shell.md`；外观与动效面板归 `appearance-panel.md`；应用内动效偏好归 `blueprints/app/ui/utils/use-motion-preference.md`；顶部横幅归 `motion-preference-notice.md`。本规范只维护篇目与正文。
- 侧栏由界面域渲染，本域只提供导航数据；一、二级只表示显示层级，领域不随侧栏层级变化。
- 指南页不用组件 demo；版式走 MDX 全局注册的指南版式件（`GuideHero`、`GuideCards`、`GuideSteps`、`GuideQuickStart`、`GuideCommands`、`LayerDiagram`，蓝图在 `blueprints/app/components/guide-*.md` 等；有序步骤一律用 `GuideSteps`，它复用皮肤 `Steps`，不再用编号卡片手写步骤）；正文里必要的业务交互（实时偏好状态等）放 `app/components/`，按蓝图维护。
- 文风律：版式优先、文字辅助——能用卡片、步骤、命令条说清的不写长段；每条命令、每个文件只配一句，不解释原理、不复述代码、不写收尾总结、不做括号解释；每页以 `<GuideHero>` 开篇（眉标 + 大标题 + 一句导语 + 指标行，可选视觉插槽）。
- 卡片只收同主题的并列项，没关联的内容不平铺成卡片；有先后顺序的流程用 `GuideSteps`；快速开始单列平铺，不把命令与步骤拆成左右两张卡；易变的方案清单、未成对主题不写进正文。
- 正文与文档站交互组件按 deliver 的 guide 参考维护；引用的 UI 库能力按源码蓝图交付。
- 中文为正本；日常修改完成局部验证；英文同步与完整构建属发版流程。
- 篇目按导航顺序：介绍 → 安装 → 图标库 → 智能体接入 → 动画与系统设置；slug 与中英标题以 `content/docs/_meta.ts` 为准。
- 只支持 CLI 安装：不设骨架（headless）与皮肤（styles）指南页；design.md 展示并入智能体接入页。

## 导航与领域边界

- 导航正本为各目录 `_meta.ts`；指南页由本规范维护，组件与 utils 各按领域蓝图维护。
- 内容分四目录：`component/` 组件（可安装件）、`utils/` 工具函数、`utility/` 样式类（kbd、typo-* 等纯样式件，无组件封装 / 导出 / 安装，随皮肤样式层自带）、`templates/` 模板（归同目录 `templates.md`）。
- 侧栏里的界面入口（非正文页，如颜色工具）由壳层追加（`docs-shell.md`）；目标页归 `blueprints/app/routes/`，本域只写指向它的正文句子。

## 1. 介绍（index → content/docs/index.zh.mdx）

图文版式介绍页（对标 lyra-ui 介绍页的 hero + 卡片分组 + 步骤节奏）：

- 开篇 `<GuideHero>`：眉标「React 19+ · 源码本地化 · MIT」+ 大标题「把组件库，建进项目里。」+ 一句定位导语 +「开始安装 / 智能体接入」两枚行动钮 + 三项指标（0 第三方运行时依赖 / 1 条命令完成初始化 / 100% 源码可改）+ 右栏 `<LayerDiagram />`（`components/` / `skins/` / `schemes/` 三层与 `styles/index.css` 入口）。
- 「为什么选择源码分发」：说明 Litefy 本身就是组件库，区别在分发方式——npm 组件包定制困境一句 + 直接复制源码与导入口径一句 + 两张对照卡（npm 组件包 / 源码分发）。
- 「三条核心原则」：三卡——开放代码 / 骨架与皮肤分离（写清 `components/` / `skins/` / `schemes/` 分工）/ 可组合接口（复合组件、零件、纯样式件）+ 一句所有组件共享的无障碍下限（语义 DOM、键盘操作、可见焦点环、44px 命中区、WCAG 2.2 A/AA）。
- 「分发」：一句注册表与同域分发 + `<GuideSteps>` 三步（初始化 / 添加与切换 / 更新与维护，附命令条）+ 一句主题编辑器预设码与导出 Prompt。
- 「AI 就绪」：三卡（机器可读文档 / 技能随工程分发 / 可迁移的更新）。
- 不写四套风格方案的画廊与清单（方案未来会变）；环境要求只归安装页首节，本页不写环境与更新。
- 事实以根 `README.md`、`.agents/docs/schemes.md` 与 `cli-distribution.md` 为准；文末给安装与智能体接入两处导航。

## 2. 安装（installation → content/docs/installation.zh.mdx）

- 篇首 `<GuideHero>`：眉标「INSTALLATION · 源码分发」+ 一句定位 + 三项指标（3 步接入 / 9 条 CLI 命令 / 4 种包管理器）。
- 「环境要求」放在第一节（紧跟 hero）：一段平铺正文——React 19+、TypeScript、Tailwind CSS 4、现代浏览器；不写上游更新。
- 「快速开始」：`<GuideQuickStart>` 单列平铺（不拆左右卡）——眉标 + `litefy@latest init` 命令卡 + 一行 `@/ui/litefy/skins` 导入片段，下面直接接皮肤 `Steps` 竖向步骤条（初始化 / 添加组件 / 接入样式表与导入）；块后跟 Tailwind 入口样式表两行 css 代码块。
- 「命令参考」：`<GuideCommands>` 双列九卡（init / add / install / style / repair / update / rm / clean / uninstall）——命令名、一句用途、`PackageManagerCard` 命令条；带选项的命令（init / add / install）以选项清单行（标志 + 一句短说明）列 `-y` / `-s` / `-i` / `-o`，不摆 Usage / Options 帮助文本代码块。
- 「自定义风格」：一句引导到主题编辑器（链到 `/zh/showcase/custom`）+ `<GuideSteps>` 三步（调整并预览 → 复制预设码 / 导出 Prompt → `npx litefy@latest style --preset "litefy1.…"` 导入，只覆写 `styles/index.css` 与 `styles/design.md`）+ 一句切回内置方案会清除预设码；不写 CLI 语义参数覆盖与参数卡，引导用户只用可预览的主题编辑器预设码。
- 「配置文件」：五层目录一句 + 四卡（scheme / iconLibrary / version / skill）+ 一句样式表与导入口径。
- 说明以 `packages/cli/readme.md` 为准；交互流程、删配置重 init 等机制细节不进正文。

## 3. 图标库（icons → content/docs/icons.zh.mdx）

- 篇首 `<GuideHero>`：眉标「ICON LIBRARY · 三选一」+ 一句定位（逐个落在 `ui/icons/icon-<字形>.tsx`、无汇总文件、共用导出名与路径）+ 三项指标（3 套库 / 36 个字形 / lucide 默认 0 npm 依赖）。
- 预览节：一行说明由 `<IconAdapterPlayground />` 自带，正文不重复；三库切换、点图标复制组件导出名（`ArrowDownIcon`，不显示源库原名）；瓦片为正方形 `span`（`size-14`）包图标 + 下方名称（禁横向 chip；名称列宽 9rem 让导出名单行显示、行高一致），网格 `auto-fill` 最小 9rem 列。
- 只留一个预览，不再另列选用与替换卡片或清单。

## 4. 智能体接入（agents → content/docs/agents.zh.mdx）

面向 AI 编码助手的双语文档集（antd for-agents 模式），按关注点拆分：结构文档皮肤无关，design.md 皮肤专属；不做 headless / 皮肤两套平行文档。

- 篇首 `<GuideHero>`：眉标「FOR AGENTS · 机器可读文档」+ 一句定位 + 三项指标（1 条指令 / 6 类文件 / 3 步更新）。
- 文档集组成：
  - `/:lang/llms.txt`：导航索引（`app/llms/` 输出）
  - `/:lang/llms-full.txt`：组件全文（按 locale 分语）
  - `design.md`：皮肤专属，各皮肤目录产出；本页只写用途与占位符链接口径（`https://litefy.top/r/app/ui/schemes/<方案名>/design.md`），不列各皮肤直链；中英两份，英文攒批。唯一皮肤专属文件——技能不随包分发，消费方只读文档与 design.md
- 页面内容：
  - 一条指令接入（`<AgentPrompt />`）：一句让 AI 执行 `npx litefy@latest prompt --lang <zh|en>` 取回完整接入指令，附无终端时读 `llms.txt` 兜底；完整指令正本住 CLI（`packages/cli/src/prompt/text.ts`），随 npm 包装进工程，页面不复述；附一句 `--lang` 与在线读取 / 复制全文口径
  - 新项目流程：`<GuideSteps>` 四步（初始化 → 添加组件 → 接入样式表 → 导入组件），每步一句 + 命令条；用 `litefy@latest`，明确 React 19+、TypeScript、Tailwind CSS 4 前提，覆盖 `init` / `add`、样式表导入与皮肤 / headless 导入；固定版本仅用于临时冒烟
  - 文件清单：平铺地址列表（不用卡片），每条为「一句用途 + 完整可点击 URL」——`llms.txt`、`llms-full.txt`、`SKILL.md`、`usage.md`、`references/*.md`（示例 `forms.md`）、`scripts/*.mjs`（示例 `check-color-pairing.mjs`）；附一句 `<方案名>` 与版本号口径
  - 设计语言文件：一句皮肤专属与安装位置说明 + `<DesignDocs />` 直出当前车道 design.md 的完整原文地址链接（新窗口打开，不用按钮、不做页内预览）；正文不写风格事实
  - 不写消费规则（已删除该节）
  - 更新感知：技能安装路径与通用安装器命令块 + `<GuideSteps>` 三步更新闭环（update 重拉重写技能 → stdout 打印变更小节 → 助手按迁移清单检查）；变更正本是 `changelog/ui.md`（registry 条目 `ai/changelog`），页面放直链 `https://litefy.top/r/changelog/ui.md`
  - 技能内容展示：SKILL.md 与 usage.md 条目用 `/r/` 原文直链（`https://litefy.top/r/packages/cli/skill/SKILL.md`、`.../usage.md`），页面不嵌全文

## 5. 动画与系统设置（motion → content/docs/motion.zh.mdx）

- 面向使用者说明系统减少动态效果、应用内动效设置与组件暂停的关系，不把偏好当环境错误；内容不多，保持轻量平铺正文，不用 `GuideHero` / `GuideCards` / `GuideSteps` 等指南版式件。
- 开篇一段说清合并口径与顶部提示；当前偏好节用 `<MotionPreferenceStatus />` 直出实时状态，后接三层级取值表（系统偏好 / 应用内 / 实际结果）+ 一句 `playing` 受播放开关与悬停约束。
- 调整与恢复：侧栏底部外观按钮 → 动效三档；存于 `localStorage`（`motion-preference-storage`），只影响本站；应用内首选「完整动态」（优先于系统设置）；系统层写 Windows / macOS，附 MDN 外链；DevTools 媒体查询模拟可能覆盖系统设置，检测以 `prefers-reduced-motion: reduce` 为准。
- 给开发者：两条列表——`useMotionPreference` 合并结果（`reduced` / `systemReduced`，只检测不改设置，服务端与首次 hydration 保守按减少处理）与皮肤 CSS `data-motion` 分档。
- 不嵌 `ComponentPreview`、不展示示例源码，API 链接到 utils 文档；页面不强制启用动画。

## 交付状态

- `_meta.ts`：篇目、顺序与中英标题一体。
- 翻译欠账由 `content/docs/sync.json` 记账：改中文只移出白名单，发布前补齐再登记。
- 验收 = dev 自测相符 + 双语门禁脚本；完整构建只在发布前跑。