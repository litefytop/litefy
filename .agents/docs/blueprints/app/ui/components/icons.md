# icons 字形面（app/ui/components/icons.tsx）

做什么：icons 字形面——职责（用户定 2026-12-11 拆成一字形一文件）：本文件只是**全量面**——把 35 个字形文件再导出，并持有 `IconName`、`icons`（名字 → 组件，供 icon adapter 与演示台遍历）、`sourceNames`（名字 → 上游图标名，adapter 同步校验用）。

## 步骤

1. 职责（用户定 2026-12-11 拆成一字形一文件）：本文件只是**全量面**——把 35 个字形文件再导出，并持有 `IconName`、`icons`（名字 → 组件，供 icon adapter 与演示台遍历）、`sourceNames`（名字 → 上游图标名，adapter 同步校验用）。创建器与类型本体在 `icon-base.tsx`（见 icon-base.md）。
2. 依赖纪律：**组件不得从本文件取字形**。本文件一旦进闭包就是整库 35 个字形（约 11KB）；组件要哪个字形就直引 `icon-<kebab>.tsx`。registry 的分发是按文件闭包算的，桶导入等于把 11KB 摊给每个组件。
3. 字形文件清单（文件名 = `icon-` + 导出名的 kebab；每个文件只 `import { createIcon } from "./icon-base"` 加一行 `export const`）：
   ArrowDown（icon-arrow-down）、ArrowLeft（icon-arrow-left）、ArrowRight（icon-arrow-right）、ArrowUp（icon-arrow-up）、ArrowUpDown（icon-arrow-up-down）、Calendar（icon-calendar）、Check（icon-check）、ChevronDown（icon-chevron-down）、ChevronLeft（icon-chevron-left）、ChevronRight（icon-chevron-right）、ChevronUp（icon-chevron-up）、ChevronsLeft（icon-chevrons-left）、ChevronsRight（icon-chevrons-right）、CircleAlert（icon-circle-alert）、CircleCheck（icon-circle-check）、CircleHelp（icon-circle-help）、CircleInfo（icon-circle-info）、CircleX（icon-circle-x）、Copy（icon-copy）、Eye（icon-eye）、EyeOff（icon-eye-off）、GripVertical（icon-grip-vertical）、ListFilter（icon-list-filter）、Loader2（icon-loader2）、Minus（icon-minus）、MoreHorizontal（icon-more-horizontal）、MoveHorizontal（icon-move-horizontal）、Plus（icon-plus）、RotateCcw（icon-rotate-ccw）、Search（icon-search）、Sparkle（icon-sparkle，填充字形）、ThumbsDown（icon-thumbs-down）、ThumbsUp（icon-thumbs-up）、TriangleAlert（icon-triangle-alert）、X（icon-x）。
4. `icons` 与 `sourceNames` 的**键顺序必须完全一致**，且键数等于字形数——`scripts/check-icon-adapters.mjs` 以此判 adapter 同步：`packages/cli/adapters/icons-*.tsx` 每个都必须有同键同序的 `icons` / `sourceNames`。
5. 名字表口径：键名是公开的 `IconName`（如 `chevronDown` / `close` / `loader`），`sourceNames` 存上游原名（如 `ChevronDown` / `X` / `Loader2`）；新增字形要同时进 `IconName`、两个表、以及每个 adapter。
6. 专属令牌：无。
