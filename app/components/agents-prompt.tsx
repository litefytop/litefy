"use client";

import { useLocation } from "react-router";
import { CodeSurface } from "@/components/docs-codeblock";
import { stripSchemePrefix } from "@/lib/style-templates";

function promptOf(zh: boolean): string {
  return zh
    ? `你将通过 Litefy UI 的机器可读文档工作，消费规则如下：
- 文档结构读 https://litefy.top/zh/llms.txt；组件 props、行为与示例读 https://litefy.top/zh/llms-full.txt。
- 新项目前提：React 19+、TypeScript、Tailwind CSS 4。Litefy 只安装 UI 源码，不生成项目脚手架；页面与路由由宿主框架创建。
- 安装：先执行 npx litefy@latest init -y，再执行 npx litefy@latest add button input card -s minimal。方案在项目级选定，不混用。
- 样式入口先写 @import "tailwindcss";，再写 @import "@/ui/litefy/styles/index.css";。皮肤组件从 @/ui/litefy/skins 导入，例如 import { Button, Input, Card } from "@/ui/litefy/skins";。
- 项目未接皮肤（纯 headless）：忽略一切 design.md；从 @/ui/litefy/components 导入骨架并自行写样式；纯样式组件（无 headless 版）不可用。
- 项目使用皮肤（minimal / neo-brutalist / neon-gradient / flat-minimal）：附加读取 https://cdn.jsdelivr.net/gh/litefytop/litefy@main/app/ui/schemes/<方案名>/design.md，视觉 token 与类名以它为准。
- 跨组件默认用法（组合、变体、字段标签布局、令牌与可访问性）读 https://litefy.top/r/packages/cli/skill/usage.md；开发者明确指定时以开发者为准。
- 默认生成：组合 Litefy 组件而非手写 HTML + Tailwind；只用语义 Token（bg-background、text-primary…）；复合成品与低层零件二选一，不得混用。`
    : `You will work with Litefy UI through its machine-readable docs. Consumption rules:
- Read https://litefy.top/en/llms.txt for the doc map and https://litefy.top/en/llms-full.txt for component props, behavior and examples.
- New-project prerequisites: React 19+, TypeScript and Tailwind CSS 4. Litefy installs UI source only; create pages and routes with your host framework.
- Install: run npx litefy@latest init -y, then npx litefy@latest add button input card -s minimal. Pick one scheme per project; do not mix schemes.
- In your stylesheet entry, write @import "tailwindcss"; before @import "@/ui/litefy/styles/index.css";. Import skinned components from @/ui/litefy/skins, for example import { Button, Input, Card } from "@/ui/litefy/skins";.
- Headless project (no skin installed): ignore every design.md, import skeletons from @/ui/litefy/components and write your own styles; style-only components are unavailable.
- Skinned project (minimal / neo-brutalist / neon-gradient / flat-minimal): additionally read https://cdn.jsdelivr.net/gh/litefytop/litefy@main/app/ui/schemes/<scheme>/design.md; visual tokens and class names follow it.
- Read https://litefy.top/r/packages/cli/skill/usage.md for the cross-component defaults (composition, variants, field label layouts, tokens and accessibility); when the developer has specified, follow the developer.
- Generation defaults: compose Litefy components instead of hand-written HTML + Tailwind; use semantic tokens only; pick either composite components or low-level parts, never both.`;
}

export function AgentPrompt() {
  const zh = stripSchemePrefix(useLocation().pathname).startsWith("/zh");
  const prompt = promptOf(zh);

  return (
    <CodeSurface code={prompt} label={zh ? "复制 prompt" : "Copy prompt"}>
      <pre className="overflow-x-auto rounded-lg border border-border py-3 pe-[calc(var(--height-control)+var(--spacing)*3)] ps-4 font-mono text-[0.8125rem] leading-[1.7] text-foreground">
        <code>{prompt}</code>
      </pre>
    </CodeSurface>
  );
}
