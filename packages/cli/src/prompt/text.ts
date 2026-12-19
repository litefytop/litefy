export type PromptLang = "zh" | "en";

export const PROMPT_LANGS: readonly PromptLang[] = ["zh", "en"];

export function isPromptLang(value: string): value is PromptLang {
  return value === "zh" || value === "en";
}

const BOOTSTRAP: Record<PromptLang, string> = {
  zh: `请接入 Litefy UI：
运行 npx litefy@latest prompt --lang zh，按返回的指令和流程执行。
无法执行命令时，读取 https://litefy.top/zh/llms.txt 并按其说明工作。`,
  en: `Integrate Litefy UI:
Run npx litefy@latest prompt --lang en and follow the instructions it prints.
If you cannot run commands, read https://litefy.top/en/llms.txt and follow it.`,
};

const INSTRUCTIONS: Record<PromptLang, string> = {
  zh: `你在使用 Litefy UI，按以下规则接入和工作：

1. 文档：文档地图读 https://litefy.top/zh/llms.txt；组件 props、行为与示例读 https://litefy.top/zh/llms-full.txt。
2. 前提：项目已有 React 19+、TypeScript、Tailwind CSS 4。Litefy 只安装 UI 源码，不生成项目脚手架；页面与路由由宿主框架创建。
3. 新项目接入：
   - 初始化：运行 npx litefy@latest init -s minimal -y（把 minimal 换成所需方案；-i 选图标库 lucide | tabler | phosphor；不带参数则交互选择）。它写入 litefy.json、建好 ui/litefy 目录与聚合导出，并安装依赖和方案样式表。图标库只在 init 选定，add 不能改；风格方案可用 npx litefy style <scheme> 原地切换（只替换 styles/index.css 与 styles/design.md，不动组件与依赖），自定义主题编辑器预设用站点「复制预设码」/「导出 Prompt」给出的 npx litefy style --preset <code> 导入；不用预设码时可用语义参数覆盖（如 npx litefy style --primary slate-900 --radius 6px --shadow glow，颜色接受 Tailwind 调色板名 / oklch(...) / #rrggbb，深色槽加 --dark- 前缀），与 --preset 同用则以预设为底、只给语义参数则以当前自定义预设或 minimal 出厂快照为底，结果仍写回 stylePreset。
   - 添加组件：运行 npx litefy@latest add button input card，把组件名换成实际需要的；CLI 下载骨架、皮肤、hooks 与 utils，自动补齐依赖并刷新聚合导出。
4. 样式入口：在 Tailwind 入口样式表里先写 @import "tailwindcss";，再写 @import "@/ui/litefy/styles/index.css";。
5. 导入组件：只从 @/ui/litefy/skins 导入组件，例如 import { Button, Input, Card } from "@/ui/litefy/skins";，并读工程内随方案安装的 design.md（styles 目录，默认 src/ui/litefy/styles/design.md，路径以 litefy.json 的 styles.path 为准），视觉 token 与类名以它为准。design.md 分节：Overview · Colors · Typography · Layout · Elevation & Depth · Motion · Shapes · Decoration · Components · Do / Don't；写或改 UI 前先读负责该决策的一节（排版看 Typography，间距 / 宽度车道 / 命中区看 Layout，阴影 / 焦点 / 边框 / 轨道 / 配色配对看 Elevation & Depth，时长与过渡看 Motion，圆角看 Shapes，组件默认看 Components，交付前用 Do / Don't 核对硬禁令）。不要在业务代码里从 @/ui/litefy/components 或裸 barrel @/ui/litefy 导入——它们导出的是无样式骨架，骨架只给皮肤组合；hooks 与 utils 从 @/ui/litefy/utils 导入。组件渲染出来没有样式，就是导入路径错了，先改路径，不要补样式。
6. UI 用法：以随 CLI 装进工程的技能为准——跨组件默认用法读 .agents/skills/litefy/usage.md（在线 https://litefy.top/r/packages/cli/skill/usage.md），逐组件用法读 .agents/skills/litefy/references/ 下对应族的文件（actions / forms / navigation / data / feedback / overlays / charts，另有 appearance、utilities 与 templates）；组合页面前先按 usage.md 的 Design plan 写计划并自评，外观归属见 references/appearance.md；写改 Litefy UI 的 TSX/CSS 后运行 node .agents/skills/litefy/scripts/check-color-pairing.mjs、node .agents/skills/litefy/scripts/check-text-background.mjs 与 node .agents/skills/litefy/scripts/check-style-usage.mjs 自检；开发者明确指定时以开发者为准。
7. 生成默认：先查已安装组件与 registry，形状对得上且放得下就用 Litefy 组件；没有合适的可以写本地组件（不视为违规），但只用语义 token（bg-background、text-primary-independent 等）、守可访问性底线，不硬编码颜色，不给库组件叠外观覆盖类；复合成品与导出零件二选一，不混用，不直接引骨架。
8. 更新：用户说「帮我更新 Litefy」时运行 npx litefy update，按输出里的变更小节检查导入、用法与类名。`,
  en: `You are working with Litefy UI. Follow these rules:

1. Docs: read https://litefy.top/en/llms.txt for the doc map, and https://litefy.top/en/llms-full.txt for component props, behavior and examples.
2. Prerequisites: React 19+, TypeScript and Tailwind CSS 4. Litefy installs UI source only and does not scaffold an app; pages and routes come from the host framework.
3. New project:
   - Init: run npx litefy@latest init -s minimal -y (replace minimal with the wanted scheme; -i picks the icon library lucide | tabler | phosphor; omit the flags to answer prompts). It writes litefy.json, creates the ui/litefy folders and barrel exports, and installs dependencies and the scheme stylesheet. The icon library is chosen once in init and add cannot change it; the style scheme can be switched in place later with npx litefy style <scheme> (only styles/index.css and styles/design.md are replaced; components and dependencies stay untouched), and a custom theme-editor preset is imported with npx litefy style --preset <code> (the site's "Copy preset code" copies the raw code; "Export prompt" copies a ready-to-run AI prompt with that command); without a preset code, semantic flags override a custom snapshot (e.g. npx litefy style --primary slate-900 --radius 6px --shadow glow — colours take a Tailwind palette token / oklch(...) / #rrggbb, dark slots add a --dark- prefix), layered on --preset when both are given, else on the current custom preset or the minimal factory snapshot, and stored back into stylePreset.
   - Add components: run npx litefy@latest add button input card, swapping in the components you need. The CLI downloads each skeleton, skin, hooks and utils, resolves dependencies and refreshes the barrel exports.
4. Stylesheet entry: in your Tailwind entry CSS write @import "tailwindcss"; first, then @import "@/ui/litefy/styles/index.css";.
5. Imports: import components only from @/ui/litefy/skins, for example import { Button, Input, Card } from "@/ui/litefy/skins";, and read the scheme's design.md installed in the project (styles lane, default src/ui/litefy/styles/design.md; path from litefy.json styles.path) — visual tokens and class names follow it. design.md sections: Overview · Colors · Typography · Layout · Elevation & Depth · Motion · Shapes · Decoration · Components · Do / Don't; read the section that owns a decision before writing or editing UI (Typography for type tiers, Layout for spacing / width lanes / hit areas, Elevation & Depth for shadows / focus / borders / tracks / ink pairings, Motion for durations and transitions, Shapes for radii, Components for per-component defaults, Do / Don't as the hard-ban checklist before delivery). Never import from @/ui/litefy/components or the bare @/ui/litefy barrel in app code: both export the unstyled skeletons, which exist only for skins to compose; hooks and utils import from @/ui/litefy/utils. A component that renders unstyled was imported from the wrong lane — fix the import path, do not add styles to it.
6. UI usage: follow the skill the CLI installs into the project — read .agents/skills/litefy/usage.md for cross-component defaults (online: https://litefy.top/r/packages/cli/skill/usage.md) and the matching family file under .agents/skills/litefy/references/ (actions, forms, navigation, data, feedback, overlays, charts, plus appearance, utilities and templates); before composing a page run the Design plan pass in usage.md and read references/appearance.md for who owns what; after writing or editing TSX/CSS that uses Litefy UI, run node .agents/skills/litefy/scripts/check-color-pairing.mjs, node .agents/skills/litefy/scripts/check-text-background.mjs and node .agents/skills/litefy/scripts/check-style-usage.mjs. When the developer has specified, follow the developer.
7. Generation defaults: check the installed components and the registry first and use a Litefy component when its shape matches the job and fits the layout; when none fits (does not fit the container, lacks the behavior, or a local component is clearly better), a local component is allowed and not a violation — still use semantic tokens only (bg-background, text-primary-independent, ...), keep the accessibility floor, never hard-code colors and never re-skin a library component with override classes; pick either composite components or exported parts, never both, and never import skeletons directly.
8. Updating: when the user says "update Litefy", run npx litefy update and check imports, usage and class names against the changelog section it prints.`,
};

export function bootstrapPrompt(lang: PromptLang): string {
  return BOOTSTRAP[lang];
}

export function instructionsPrompt(lang: PromptLang): string {
  return INSTRUCTIONS[lang];
}