# 包管理器命令卡（app/components/package-manager-card.tsx）

- 职责：CLI 安装文档（installation.mdx / installation.zh.mdx）的命令卡，shadcn PackageManagers 复刻件；消费皮肤 Tabs `button` 变体组装。组件文档安装模块（`site/widgets/installation.md`）与纵向命令列表（`site/widgets/package-manager-tabs.md`）不受影响。
- 固定 npm / yarn / pnpm / bun 四页签（文档既有顺序），受控单选默认 npm；`command` prop 为 `litefy@latest` 之后的命令段，前缀映射 npm `npx `、yarn `yarn dlx `、pnpm `pnpm dlx `、bun `bunx --bun `。
- 卡壳：根自带上下外边距 `my-4`（prose 不给裸 div 段距，避免与前后段落相连）；`rounded-xl border bg-background overflow-hidden`；页签条经 classNames.list 铺 `muted` + `rounded-t-xl`，`ps-11` / `pe-12` 给两端浮动件留位——终端字形（`text-muted-foreground`）绝对定位条内左端，复制按钮（纯图标 text 钮）定位右端，二者以 `calc(var(--height-control)/2)` 垂直居中于条行。
- 命令体：页签内容为 `font-mono text-sm break-all text-foreground` 命令 span，随页签切换；复制当前命令，成功 2 秒内换 `text-success-independent` 对勾，可访问名随路由语言；滚动按钮文案随路由语言（`labelsOf("tabsScroll")`）。
