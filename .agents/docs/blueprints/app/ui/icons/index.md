# icons 图标目录（app/ui/icons/）

做什么：站点自用的字形目录——`icon-base.tsx`（工厂与类型正本）+ 35 个 `icon-<kebab>.tsx`。**没有桶**：不存在 `index.tsx`，也没有任何模块再导出整套字形。图标整体住这里，不进 `components/`。

## 组合

- [icon-base](./icon-base.md) — 35 个字形文件都用它的 `createIcon` / `createFilledIcon`

## 步骤

1. 位置：图标自成一目录 `app/ui/icons/`；`components/` 只放骨架与皮肤，一个图标文件都不许放；骨架要字形就 `from "../icons/icon-<kebab>"`。分发侧同样落在消费方 `ui/icons/`，`installAs` 用 `../icons/...` 表达。
2. 无桶：目录里不许出现 `index.tsx`（全量再导出会拖入整套字形）；`scripts/check-icon-adapters.mjs` 断言本目录无 `index.tsx`。站点短名面 `app/components/icons.tsx` 同样逐文件导入再改名导出。
3. 字形清单（文件名 = `icon-` + 上游 kebab；导出名一律 `<Name>Icon`，避免与真实组件 `Calendar` 撞车）：ArrowDownIcon（icon-arrow-down）、ArrowLeftIcon（icon-arrow-left）、ArrowRightIcon（icon-arrow-right）、ArrowUpIcon（icon-arrow-up）、ArrowUpDownIcon（icon-arrow-up-down）、CalendarIcon（icon-calendar）、CheckIcon（icon-check）、ChevronDownIcon（icon-chevron-down）、ChevronLeftIcon（icon-chevron-left）、ChevronRightIcon（icon-chevron-right）、ChevronUpIcon（icon-chevron-up）、ChevronsLeftIcon（icon-chevrons-left）、ChevronsRightIcon（icon-chevrons-right）、CircleAlertIcon（icon-circle-alert）、CircleCheckIcon（icon-circle-check）、CircleHelpIcon（icon-circle-help）、CircleInfoIcon（icon-circle-info）、CircleXIcon（icon-circle-x）、CopyIcon（icon-copy）、EyeIcon（icon-eye）、EyeOffIcon（icon-eye-off）、GripVerticalIcon（icon-grip-vertical）、ListFilterIcon（icon-list-filter）、Loader2Icon（icon-loader2）、MinusIcon（icon-minus）、MoreHorizontalIcon（icon-more-horizontal）、MoveHorizontalIcon（icon-move-horizontal）、PlusIcon（icon-plus）、RotateCcwIcon（icon-rotate-ccw）、SearchIcon（icon-search）、SparkleIcon（icon-sparkle，填充字形）、ThumbsDownIcon（icon-thumbs-down）、ThumbsUpIcon（icon-thumbs-up）、TriangleAlertIcon（icon-triangle-alert）、XIcon（icon-x）。
4. 消费侧名字表只存在于三库演示桶（`packages/cli/adapters/glyphs/<lib>/index.tsx` 的 `icons` 键序，不分发）：`exportNames`（三库同名）供预览标签与复制，`sourceNames` 只作同步校验；键序与 `icons` 一致，由 `scripts/check-icon-adapters.mjs` 对 `scripts/icon-map.json` 逐项核对。
5. 新增字形：`scripts/icon-map.json` 加一项（`name` / `file` / `export` / 各库 `sources` / 缺项进 `fallback`）→ 补 `app/ui/icons/icon-<kebab>.tsx` → `pnpm icons:gen` → `types:check`。手写各库字形文件作废，门禁逐字节比生成结果。
6. registry：每个字形条目 `barrel: false`，`installAs` 落 `../icons/icon-<kebab>.tsx`；`scripts/check-distribution-shape.mjs` 守这条、`Icon` 后缀与「不许出现 `icons/<lib>` 桶条目」。
7. 三库对等：lucide / tabler / phosphor 各 35 个成品文件，住 `packages/cli/adapters/glyphs/<lib>/`，由 `scripts/gen-icon-glyphs.mjs` 依 `scripts/icon-map.json` 生成（`pnpm icons:gen`，`--check` 进 `types:check` 与 `prebuild`）。lucide 成品为内联 SVG（零 npm 依赖），另两库薄包装各自 npm 包（默认 16px、`size` 可覆盖、props 全透传）；库缺项（当前仅 phosphor `listFilter`）生成自包含回退。registry 只出 `icons/<lib>/icon-<kebab>`；默认库 lucide，`init` 落 35 个文件到 `ui/icons/`，`add` 的 `icon-*` 依赖经 `src/utils/registry.ts` 的 `resolveIconDependency` 换成所选库文件。
8. 专属令牌：无。
9. 性能约束：字形文件零顶层副作用——顶层只允许 import、类型、函数声明（或带 `/* @__PURE__ */` 的工厂调用）；禁 `X.displayName = "X"`、禁顶层裸调用（顶层赋值破坏摇树）；`scripts/check-icon-adapters.mjs` 静态守这条。