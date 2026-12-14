# icons 字形面（app/ui/components/icons.tsx）

做什么：icons 字形面——职责（用户定 2026-12-11 拆成一字形一文件）：本文件只是**全量面**——把 35 个字形文件再导出，并持有 `IconName`、`icons`（名字 → 组件，供 icon adapter 与演示台遍历）、`sourceNames`（名字 → 上游图标名，adapter 同步校验用）。

## 步骤

1. 职责（用户定 2026-12-11 拆成一字形一文件）：本文件只是**全量面**——把 35 个字形文件再导出，并持有 `IconName`、`icons`（名字 → 组件，供 icon adapter 与演示台遍历）、`sourceNames`（名字 → 上游图标名，adapter 同步校验用）。创建器与类型本体在 `icon-base.tsx`（见 icon-base.md）。
2. 依赖纪律：**组件不得从本文件取字形**。本文件一旦进闭包就是整库 35 个字形（约 11KB）；组件要哪个字形就直引 `icon-<kebab>.tsx`。registry 的分发是按文件闭包算的，桶导入等于把 11KB 摊给每个组件。
3. 字形文件清单（文件名 = `icon-` + 上游字形的 kebab；导出名一律 `<Name>Icon`——消费方 components 桶逐个 `export *`，裸名会与真实组件撞车（Calendar），后缀是本条不变式；文件名前缀随图标迁独立目录再议）：
   ArrowDownIcon（icon-arrow-down）、ArrowLeftIcon（icon-arrow-left）、ArrowRightIcon（icon-arrow-right）、ArrowUpIcon（icon-arrow-up）、ArrowUpDownIcon（icon-arrow-up-down）、CalendarIcon（icon-calendar）、CheckIcon（icon-check）、ChevronDownIcon（icon-chevron-down）、ChevronLeftIcon（icon-chevron-left）、ChevronRightIcon（icon-chevron-right）、ChevronUpIcon（icon-chevron-up）、ChevronsLeftIcon（icon-chevrons-left）、ChevronsRightIcon（icon-chevrons-right）、CircleAlertIcon（icon-circle-alert）、CircleCheckIcon（icon-circle-check）、CircleHelpIcon（icon-circle-help）、CircleInfoIcon（icon-circle-info）、CircleXIcon（icon-circle-x）、CopyIcon（icon-copy）、EyeIcon（icon-eye）、EyeOffIcon（icon-eye-off）、GripVerticalIcon（icon-grip-vertical）、ListFilterIcon（icon-list-filter）、Loader2Icon（icon-loader2）、MinusIcon（icon-minus）、MoreHorizontalIcon（icon-more-horizontal）、MoveHorizontalIcon（icon-move-horizontal）、PlusIcon（icon-plus）、RotateCcwIcon（icon-rotate-ccw）、SearchIcon（icon-search）、SparkleIcon（icon-sparkle，填充字形）、ThumbsDownIcon（icon-thumbs-down）、ThumbsUpIcon（icon-thumbs-up）、TriangleAlertIcon（icon-triangle-alert）、XIcon（icon-x）。
4. `icons` 与 `sourceNames` 的**键顺序必须完全一致**，且键数等于字形数——`scripts/check-icon-adapters.mjs` 以此判 adapter 同步：`packages/cli/adapters/icons-*.tsx` 每个都必须有同键同序的 `icons` / `sourceNames`。
5. 名字表口径：键名是公开的 `IconName`（如 `chevronDown` / `close` / `loader`），`sourceNames` 存上游原名（如 `ChevronDown` / `X` / `Loader2`）；新增字形要同时进 `IconName`、两个表、以及每个 adapter。
6. registry 口径：每个字形条目都置 `barrel: false`（`scripts/copy-registry.js` 统一置，`packages/cli/src/utils/barrel.ts` 按名字兜底）——消费方桶永不导出字形，字形只经 `icons` 表或自己的文件路径取；`scripts/check-distribution-shape.mjs` 守这条与 `Icon` 后缀。
7. 专属令牌：无。
