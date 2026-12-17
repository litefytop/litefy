# IconAdapterPlayground（app/components/icon-adapter-playground.tsx）

做什么：IconAdapterPlayground——图标库指南页「预览」节的动态演示件。

## 组合

- [icons](../ui/icons/index.md) — 使用其 `icons` 键序作为契约清单

## 步骤

- 层：界面域·部件。
- 机制：三套分发成品（`packages/cli/adapters/glyphs/<lib>`，lucide / tabler / phosphor）同时进站点包并逐一静态登记，开关切换后网格逐格换字形；数据源 = 当前适配器的 `icons` 映射（普通对象，键即契约名；禁止 `Object.entries(命名空间)`）。
- 标签 = 组件导出名（各库桶 `exportNames`，三库同名，如 `ArrowDownIcon`）；排序 = 契约顺序（`@/ui/icons` 的 `icons` 键序锚定）；`sourceNames` 只作同步校验，不展示。
- 展示的就是分发物本身：三套目录的 35 个成品字形文件即 `litefy init` 拉到 `ui/icons/` 的同一批文件（`pnpm icons:gen` 生成）；名字表只存在于三份演示桶，不分发。
- 瓦片形态：app 图标网格——每格纵向按钮（定宽 `w-36`、无横向内边距，网格 `grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] justify-items-center gap-x-1 gap-y-2` 居中），正方形图标框 `span` `size-14`（`rounded-lg`、1px 边框、`bg-background`、`shadow-frame`、悬停边框转 `primary`）；名称下方等宽小字居中、不截断（名称块 `block w-36 shrink-0`，`HumpLabel` 驼峰 `<wbr />` 仅作兜底，`break-words` 兜底）；禁横向 chip 布局。
- 点击图标复制导出名（`copyText` 契约）：成功后该格名称临时切为「已复制 / Copied!」，2 秒后恢复；列宽由网格轨道锁定，不位移布局。
- 数量一致性即验证信号：每个适配器必须导出完全相同的字形集合；一致性由 `scripts/check-icon-adapters.mjs` 自动核对。
- 网格与文案零死值：网格项与顺序读 lucide 演示桶 `icons` 键序锚定的契约清单（`icon-map.json` 同序），说明文案项数动态读同源键数。
- 双语：界面文案住文件开头 `labels` 字典（每语种同键对象，说明文案是 `desc(n)` 模板函数），按路由归一后的 `labels[lang]` 索引，不写三元。
- 依赖：各图标库 npm 包进根 dependencies；适配器文件经根 tsconfig 类型检查。