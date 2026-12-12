# tailwind-palette Tailwind 色板（app/ui/utils/tailwind-palette.ts）

1. 职责：Tailwind CSS v4 默认色板的**唯一正本**——22 个色相家族 × 11 档明度（50 → 950）oklch 原值，逐档抄自 `tailwindcss/theme.css`。主题编辑器颜色墙与图表码表（chart-codes）同读这一份，不另抄。
2. 数据：`TAILWIND_SHADES`（11 档升序常量）与 `PaletteShade` 字面量类型、`PaletteFamily`（key / label zh+en / shades 十一档真值）与 `TAILWIND_FAMILIES`（按 Tailwind 官方家族顺序）。唯一偏离原值的一格：zinc-50 微调为 `oklch(98.6% 0 none)`——原值与 neutral-50 逐位相同，色墙命中名只能靠平手序猜家族（用户定 2026-12-12：色板 242 格两两唯一）。
3. 分发：纯数据零依赖，registry 条目随 utils 目录扫描自动生成，`add tailwind-palette` 可单独安装。
4. 消费方：主题编辑器色墙（`site/pages/appearance.md`）、chart-codes 码表摊平；安装与 API 正本为 `content/docs/utils/tailwind-palette.zh.mdx`。
