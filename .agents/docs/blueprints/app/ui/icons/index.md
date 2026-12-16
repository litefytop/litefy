# icons 图标目录（app/ui/icons/）

做什么：站点自用的字形目录——`icon-base.tsx`（工厂与类型正本）+ 35 个 `icon-<kebab>.tsx`。**没有桶**：不存在 `index.tsx`，也没有任何模块再导出整套字形。图标整体住这里，不进 `components/`。

## 组合

- [icon-base](./icon-base.md) — 35 个字形文件都用它的 `createIcon` / `createFilledIcon`

## 步骤

1. 位置（用户定 2026-12-15）：图标自成一个目录 `app/ui/icons/`——`icon-base.tsx`（工厂）、35 个 `icon-<kebab>.tsx`。`components/` 里只放骨架与皮肤，一个图标文件都不许放；骨架要哪个字形就 `from "../icons/icon-<kebab>"`。分发侧同样落在消费方 `ui/icons/`（`ui/components/` 的同级目录），`installAs` 用 `../icons/...` 表达。
2. 无桶（用户定 2026-12-15 末）：目录里不许出现 `index.tsx`。理由：一个再导出全部 35 个的模块就是"全量面"，谁 import 谁把整套拖进闭包（esbuild 实测桶 6.6KB vs 单字形 0.73KB）；`scripts/check-icon-adapters.mjs` 断言本目录没有 `index.tsx`，出现即红。站点自己的短名面（`app/components/icons.tsx`）同样是逐文件导入后再改名导出。
3. 字形文件清单（文件名 = `icon-` + 上游字形的 kebab；导出名一律 `<Name>Icon`——消费方 components 桶逐个 `export *`，裸名会与真实组件撞车（Calendar），后缀是本条不变式）：
   ArrowDownIcon（icon-arrow-down）、ArrowLeftIcon（icon-arrow-left）、ArrowRightIcon（icon-arrow-right）、ArrowUpIcon（icon-arrow-up）、ArrowUpDownIcon（icon-arrow-up-down）、CalendarIcon（icon-calendar）、CheckIcon（icon-check）、ChevronDownIcon（icon-chevron-down）、ChevronLeftIcon（icon-chevron-left）、ChevronRightIcon（icon-chevron-right）、ChevronUpIcon（icon-chevron-up）、ChevronsLeftIcon（icon-chevrons-left）、ChevronsRightIcon（icon-chevrons-right）、CircleAlertIcon（icon-circle-alert）、CircleCheckIcon（icon-circle-check）、CircleHelpIcon（icon-circle-help）、CircleInfoIcon（icon-circle-info）、CircleXIcon（icon-circle-x）、CopyIcon（icon-copy）、EyeIcon（icon-eye）、EyeOffIcon（icon-eye-off）、GripVerticalIcon（icon-grip-vertical）、ListFilterIcon（icon-list-filter）、Loader2Icon（icon-loader2）、MinusIcon（icon-minus）、MoreHorizontalIcon（icon-more-horizontal）、MoveHorizontalIcon（icon-move-horizontal）、PlusIcon（icon-plus）、RotateCcwIcon（icon-rotate-ccw）、SearchIcon（icon-search）、SparkleIcon（icon-sparkle，填充字形）、ThumbsDownIcon（icon-thumbs-down）、ThumbsUpIcon（icon-thumbs-up）、TriangleAlertIcon（icon-triangle-alert）、XIcon（icon-x）。
4. 消费侧的名字表只存在于**三库的演示桶**（`packages/cli/adapters/glyphs/<lib>/index.tsx` 的 `icons` 键序）——那是站点图标库预览页的遍历源，不分发；`exportNames`（组件导出名，如 `ArrowDownIcon`，三库同名）供预览标签显示与点击复制，`sourceNames`（源库导出名）只作同步校验与对照，键序必须与 `icons` 一致，并由 `scripts/check-icon-adapters.mjs` 对 `scripts/icon-map.json` 逐项核对。
5. 新增字形：`scripts/icon-map.json` 加一项（`name` / `file` / `export` / 各库 `sources` / 缺项进 `fallback`）→ 本目录补 `app/ui/icons/icon-<kebab>.tsx` → `pnpm icons:gen` → `types:check`。手写各库字形文件一律作废，门禁逐字节比生成结果。
6. registry 口径：每个字形条目都置 `barrel: false`，`installAs` 落在 `../icons/icon-<kebab>.tsx`；`scripts/check-distribution-shape.mjs` 守这条、`Icon` 后缀、以及"不许出现 `icons/<lib>` 这种桶条目"。
7. 三库对等（用户定 2026-12-15）：lucide / tabler / phosphor 各是一套 **35 个成品文件**，都在 `packages/cli/adapters/glyphs/<lib>/`，由 `scripts/gen-icon-glyphs.mjs` 依 `scripts/icon-map.json` 生成（`pnpm icons:gen`，`--check` 进 `types:check` 与 `prebuild` 卡漂移）。lucide 不是特例：它的成品是内联 SVG（零 npm 依赖），另两库是薄包装各自 npm 包（默认 16px、`size` 可覆盖、props 全透传）；库缺项（当前仅 phosphor `listFilter`）生成自包含回退。registry 只出字形条目 `icons/<lib>/icon-<kebab>`；默认库是 lucide，`init` 落 35 个文件到 `ui/icons/`，此后 `add` 的 `icon-*` 依赖经 `src/utils/registry.ts` 的 `resolveIconDependency` 换成所选库的那一个文件。
8. 专属令牌：无。
9. 性能约束（用户定 2026-12-15）：字形文件必须**零顶层副作用**——顶层只允许 import、类型、函数声明（或带 `/* @__PURE__ */` 标注的工厂调用）；禁 `X.displayName = "X"`、禁顶层裸调用。理由：顶层赋值让模块不可摇（esbuild 实测：直引单字形 1.46KB，带赋值时从桶取同一字形 16.73KB，去掉后 1.49KB 持平）。函数声明自带名字，DevTools 读 `function.name` 即可显示 `CheckIcon`。`scripts/check-icon-adapters.mjs` 有对应静态规则，回填即红。