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
- 项目使用皮肤（minimal / neo-brutalist / neon-gradient / flat-minimal）：附加读取 https://litefy.top/r/app/ui/schemes/<方案名>/design.md，视觉 token 与类名以它为准。
- UI 用法以随 CLI 装进工程的技能为准：跨组件默认用法读 .agents/skills/litefy/usage.md（在线 https://litefy.top/r/packages/cli/skill/usage.md），逐组件用法读 .agents/skills/litefy/references/ 下对应族的文件（actions / forms / navigation / data / feedback / overlays / charts，另有 utilities 与 templates）；开发者明确指定时以开发者为准。
- 默认生成：组合 Litefy 组件而非手写 HTML + Tailwind；只用语义 Token（bg-background、text-primary-independent…）；复合成品与低层零件二选一，不得混用。
- 容器选型：静态多项目标（文章列表、发布资产/下载列表、通知流、设置项等）用 List（data + fields，富条目可填 media / meta / heading / description / footer / time；orientation 默认 horizontal，可 vertical/auto；card 开启每条独立成卡，默认全部装在一个白色容器内；heading 避开原生 title 属性）；GitHub Releases 式发布资产页是 List（可折叠 Assets 面板内一行一个文件：下划线链接 + sha256 + 大小 + 时间，行间发丝线）；应用商店、插件目录这类「图片瓦片 + 主色背景 + 短名 + 独立下载动作」的目录对象用响应式卡片网格（Card 格 + outline chip 包 text 下载按钮），不要塞进 List；ListBox 是可独立使用的选择列表（Tab 落焦默认高亮首项、↑↓ 环绕、Enter 选中，「isSelected」/「onToggleCheck」进入勾选模式），也是 Select / Combobox / Command / Cascader 候选列表的骨架，行式勾选清单用 CheckListBox；Card 单独用于独立内容块或本身可点的卡。
- 承载位置：默认文档流——设置页是平面分组页面，不套模态也不套装饰卡片；模态（Dialog / Drawer）只在打断当前任务、必须完成或放弃才能返回时用（危险确认、登录/结算、命令面板），选项多不是理由；Popover 只用于常驻紧凑位置（顶栏/侧栏/工具条）且即时全局生效的控件（主题、动效、色板），不放导航、不做多步、不嵌浮层；主题与动效面板就是这种浮层的内容，不是设置页。
- 范例：npx litefy@latest add templates/article-list 照抄 List 富槽位用法；npx litefy@latest add templates/download-list 照抄 GitHub Releases 式下载页（折叠 Assets 面板 + 发丝线分隔的 List 行 + 表情反应）；npx litefy@latest add templates/app-gallery 照抄微软商店式卡片网格目录。`
    : `You will work with Litefy UI through its machine-readable docs. Consumption rules:
- Read https://litefy.top/en/llms.txt for the doc map and https://litefy.top/en/llms-full.txt for component props, behavior and examples.
- New-project prerequisites: React 19+, TypeScript and Tailwind CSS 4. Litefy installs UI source only; create pages and routes with your host framework.
- Install: run npx litefy@latest init -y, then npx litefy@latest add button input card -s minimal. Pick one scheme per project; do not mix schemes.
- In your stylesheet entry, write @import "tailwindcss"; before @import "@/ui/litefy/styles/index.css";. Import skinned components from @/ui/litefy/skins, for example import { Button, Input, Card } from "@/ui/litefy/skins";.
- Headless project (no skin installed): ignore every design.md, import skeletons from @/ui/litefy/components and write your own styles; style-only components are unavailable.
- Skinned project (minimal / neo-brutalist / neon-gradient / flat-minimal): additionally read https://litefy.top/r/app/ui/schemes/<scheme>/design.md; visual tokens and class names follow it.
- UI usage lives in the skill installed into the project: read .agents/skills/litefy/usage.md for the cross-component defaults (composition, container selection, variants, choice controls and space, field label layouts, tokens and accessibility; online at https://litefy.top/r/packages/cli/skill/usage.md) and the matching family file under .agents/skills/litefy/references/ for per-component usage (actions, forms, navigation, data, feedback, overlays, charts, plus utilities and templates); when the developer has specified, follow the developer.
- Generation defaults: compose Litefy components instead of hand-written HTML + Tailwind; use semantic tokens only; pick either composite components or low-level parts, never both.
- Container selection: use List for static multi-record content (article lists, release/download asset lists, notification feeds, setting rows; data + fields, optional media / meta / heading / description / footer / time, orientation defaults to horizontal, card = one card per entry, otherwise one white container, heading avoids the native title attribute); a GitHub Releases style assets page is a List inside a collapsible Assets panel (one row per file: underlined link + sha256 + size + time, separated by hairlines); a catalog of objects with an image tile on a dominant-color backdrop, short name and own download action (app store, plugin directory) uses a responsive card grid of Card cells with outline-chip text actions, not List; ListBox is a standalone selectable list (Tab focuses it and highlights the first item, arrows wrap, Enter selects, 'isSelected' / 'onToggleCheck' turn on the check mode) and also the skeleton of the candidate lists inside Select / Combobox / Command / Cascader; row check lists use CheckListBox; Card on its own is for standalone blocks or clickable cards.
- Placement: document flow is the default — a settings page is a flat page of grouped sections, with no modal and no decorative card wrapper; use a modal (Dialog / Drawer) only to interrupt the current task and finish or abandon it before returning (destructive confirmation, login/checkout, command palette), never just because there are many options; use a Popover only for controls in persistent compact chrome (topbar/sidebar/toolbar) that apply immediately and globally (theme, motion, palette), with no navigation, no multi-step flow and no nested layer. The theme and motion panel is the body of such a popover, not a settings page.
- Examples: npx litefy@latest add templates/article-list copies the rich-slot List usage; npx litefy@latest add templates/download-list copies the GitHub Releases page (collapsible Assets panel + divider-separated List rows + reactions); npx litefy@latest add templates/app-gallery copies the Microsoft Store style catalog grid.`;
}

const LABELS = {
  en: { copyPrompt: "Copy prompt" },
  zh: { copyPrompt: "复制 prompt" },
} as const;

export function AgentPrompt() {
  const zh = stripSchemePrefix(useLocation().pathname).startsWith("/zh");
  const prompt = promptOf(zh);

  return (
    <CodeSurface code={prompt} label={LABELS[zh ? "zh" : "en"].copyPrompt}>
      <pre className="overflow-x-auto rounded-lg border border-border py-3 pe-[calc(var(--height-control)+var(--spacing)*3)] ps-4 font-mono text-[0.8125rem] leading-[1.7] text-foreground">
        <code>{prompt}</code>
      </pre>
    </CodeSurface>
  );
}
