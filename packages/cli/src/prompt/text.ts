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
   - 初始化：运行 npx litefy@latest init -s minimal -y（把 minimal 换成所需方案，none 为纯 headless；-i 选图标库 lucide | tabler | phosphor；不带参数则交互选择）。它写入 litefy.json、建好 ui/litefy 目录与聚合导出，并安装依赖和方案样式表。图标库只在 init 选定，add 不能改；风格方案可用 npx litefy style <scheme> 原地切换（只替换 styles/index.css 与 styles/design.md，不动组件与依赖）。
   - 添加组件：运行 npx litefy@latest add button input card，把组件名换成实际需要的；CLI 下载骨架、皮肤、hooks 与 utils，自动补齐依赖并刷新聚合导出。
4. 样式入口：在 Tailwind 入口样式表里先写 @import "tailwindcss";，再写 @import "@/ui/litefy/styles/index.css";。
5. 导入组件：皮肤项目从 @/ui/litefy/skins 导入，例如 import { Button, Input, Card } from "@/ui/litefy/skins";，并读工程内随方案安装的 design.md（styles 目录，默认 src/ui/litefy/styles/design.md，路径以 litefy.json 的 styles.path 为准），视觉 token 与类名以它为准。纯 headless 项目没有 design.md，从 @/ui/litefy/components 导入骨架并自写样式；纯样式组件没有 headless 版。
6. UI 用法：以随 CLI 装进工程的技能为准——跨组件默认用法读 .agents/skills/litefy/usage.md（在线 https://litefy.top/r/packages/cli/skill/usage.md），逐组件用法读 .agents/skills/litefy/references/ 下对应族的文件（actions / forms / navigation / data / feedback / overlays / charts，另有 utilities 与 templates）；写改用 Litefy 令牌的 TSX/CSS 后运行 node .agents/skills/litefy/scripts/check-color-pairing.mjs 与 node .agents/skills/litefy/scripts/check-text-background.mjs 自检；开发者明确指定时以开发者为准。
7. 生成默认：组合 Litefy 组件而非手写 HTML + Tailwind；只用语义 token（bg-background、text-primary-independent 等）；复合成品与低层零件二选一，不混用。
8. 更新：用户说「帮我更新 Litefy」时运行 npx litefy update，按输出里的变更小节检查导入、用法与类名。`,
  en: `You are working with Litefy UI. Follow these rules:

1. Docs: read https://litefy.top/en/llms.txt for the doc map, and https://litefy.top/en/llms-full.txt for component props, behavior and examples.
2. Prerequisites: React 19+, TypeScript and Tailwind CSS 4. Litefy installs UI source only and does not scaffold an app; pages and routes come from the host framework.
3. New project:
   - Init: run npx litefy@latest init -s minimal -y (replace minimal with the wanted scheme, none = pure headless; -i picks the icon library lucide | tabler | phosphor; omit the flags to answer prompts). It writes litefy.json, creates the ui/litefy folders and barrel exports, and installs dependencies and the scheme stylesheet. The icon library is chosen once in init and add cannot change it; the style scheme can be switched in place later with npx litefy style <scheme> (only styles/index.css and styles/design.md are replaced; components and dependencies stay untouched).
   - Add components: run npx litefy@latest add button input card, swapping in the components you need. The CLI downloads each skeleton, skin, hooks and utils, resolves dependencies and refreshes the barrel exports.
4. Stylesheet entry: in your Tailwind entry CSS write @import "tailwindcss"; first, then @import "@/ui/litefy/styles/index.css";.
5. Imports: skinned projects import from @/ui/litefy/skins, for example import { Button, Input, Card } from "@/ui/litefy/skins";, and read the scheme's design.md installed in the project (styles lane, default src/ui/litefy/styles/design.md; path from litefy.json styles.path) — visual tokens and class names follow it. Pure headless projects have no design.md; import skeletons from @/ui/litefy/components and write their own styles — style-only components have no headless build.
6. UI usage: follow the skill the CLI installs into the project — read .agents/skills/litefy/usage.md for cross-component defaults (online: https://litefy.top/r/packages/cli/skill/usage.md) and the matching family file under .agents/skills/litefy/references/ (actions, forms, navigation, data, feedback, overlays, charts, plus utilities and templates); after writing or editing TSX/CSS that uses Litefy tokens, run node .agents/skills/litefy/scripts/check-color-pairing.mjs and node .agents/skills/litefy/scripts/check-text-background.mjs. When the developer has specified, follow the developer.
7. Generation defaults: compose Litefy components instead of hand-written HTML + Tailwind; use semantic tokens only (bg-background, text-primary-independent, ...); pick either composite components or low-level parts, never both.
8. Updating: when the user says "update Litefy", run npx litefy update and check imports, usage and class names against the changelog section it prints.`,
};

export function bootstrapPrompt(lang: PromptLang): string {
  return BOOTSTRAP[lang];
}

export function instructionsPrompt(lang: PromptLang): string {
  return INSTRUCTIONS[lang];
}