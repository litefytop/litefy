# IconAdapterPlayground（app/components/icon-adapter-playground.tsx）

做什么：IconAdapterPlayground——图标库指南页「预览」节的动态演示件（原 headless 指南「适配器验证」，用户定 2026-12-16 骨架页删除后随图标库单独成篇迁入）。

## 组合

- [icons](../ui/icons/index.md) — 使用其 `icons` 键序作为契约清单

## 步骤

- 层：界面域·部件——图标库指南页「预览」节的动态演示件。
- 机制：三套分发成品（`packages/cli/adapters/glyphs/<lib>`，lucide / tabler / phosphor 各一套）同时进站点包并逐一静态登记，开关切换后网格逐格换字形——lucide 走的是自己的成品文件，不再借用站点自用面；数据源 = 当前适配器的 `icons` 映射（普通对象，键即契约名；ES 模块命名空间属性不可枚举，禁止 `Object.entries(命名空间)`）。
- 标签 = 组件里用的导出名（各库桶的 `exportNames`，三库同名，如 `ArrowDownIcon`）；排序 = 契约顺序（契约桶 `@/ui/icons` 的 `icons` 键序锚定），所有适配器同序；源库名 `sourceNames` 仍保留作同步校验，不展示（用户在组件里用不到源库原名，用户定 2026-12-16）。
- 展示的就是分发物本身：三套目录里的 35 个成品字形文件就是 `litefy init` 拉到 `ui/icons/` 的同一批文件（`pnpm icons:gen` 生成）——演示页看到的字形差异即消费方拿到的差异。名字表（`icons` / `sourceNames` / `exportNames`）只存在于这三份演示桶里，不分发。
- 瓦片形态（用户定 2026-12-16）：app 图标网格——每格为纵向按钮（定宽 `w-36`、无横向内边距，网格 `grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] justify-items-center gap-x-1 gap-y-2` 居中排列），正方形图标框 `span` 保持 `size-14` 不变（`rounded-lg`、1px 边框、底色 `bg-background`、`shadow-frame`、悬停边框转 `primary`）包图标；名称在下方等宽小字居中、完整显示不截断（名称块 `block w-36 shrink-0` 固定 144px，最长 18 字符导出名单行放下，`HumpLabel` 驼峰 `<wbr />` 仅作未来超长名兜底，`break-words` 兜底）；禁横向 chip 布局。
- 点击图标复制导出名（`copyText` 契约）：复制成功后该格名称临时切换为「已复制 / Copied!」，2 秒后恢复导出名；列宽由网格轨道锁定，文字切换不位移布局。
- 数量一致性即验证信号：每个适配器必须导出**完全相同**的字形集合（契约面 = 骨架消费面，零预留件）——切到任一适配器网格数量与默认一致即通过，不一致即适配器面错误；一致性由 `scripts/check-icon-adapters.mjs` 门禁自动核对。
- 网格与文案零死值：网格项与顺序读 lucide 面演示桶的 `icons` 键序锚定的契约清单（`icon-map.json` 同序），说明文案的项数动态读同一来源的键数——新增字形后网格与数字全自动同步，无手写死值。
- 双语（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：界面文案住文件开头 `labels` 字典（每语种一份同键对象，说明文案是 `desc(n)` 模板函数，项数动态入参），语言键由路由归一后索引 `labels[lang]` 取整组，不写 `labels.zh : labels.en` 三元。
- 依赖：各官方适配器的图标库 npm 包进根 dependencies（站点演示与适配器类型检查共用）；适配器文件经根 tsconfig 类型检查。
