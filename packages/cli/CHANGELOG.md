# Litefy Changelog

Newest first. Each release adds a `## x.y.z` section at the top; `litefy update` reads the first heading as the latest version and prints every section newer than the installed one. Components ship as source code through the registry (`npx litefy add` / `npx litefy update`) — the npm package carries only the CLI tool and is not republished for component-only changes.

## 0.4.0

- Breaking: `chipBase`, `chipVariants`, `chipClasses` and the `ChipVariant` type are no longer exported from `@/ui/skins`, and the chip group no longer reads a group-level `data-variant`. The chip body now ships as the shared `chip` style class — replace `cn(chipBase, chipVariants.<tier>)` with `chip` plus that tier's color pair (surface `bg-background text-foreground`, outline `bg-transparent text-foreground`, and so on, see the Chip utility doc) and re-color a whole group through `classNames.chip`; run the migration checklist after `npx litefy update`.
- Add the `chip` shared style class: label geometry, hairline border and typography in one class that every scheme ships, with colors paired by the consumer.
- Add the `dual-axes`, `treemap`, `waterfall` and `diverging-bar` chart components.
- Add the `chart-codes` utility — OKLCH colorimetry, the 22-family × 11-shade code table and contrast-checked series building (`buildSeries`, `nearestCode`, `neighborFamilies`) — plus the `tailwind-palette` value table it reads.
- Add scene templates: `npx litefy add templates/admin`, `templates/dashboard-analytics` and `templates/dashboard-finance`.

## 0.3.0

- Breaking: remove the `card-table`, `checkbox-card`, `radio-card`, `date-range-picker`, `details`, `field` components and the `data-table` template — migrate to `card-select`, `disclosure`, the `date-picker` range mode (`mode="range"`), the field API exported from `form`, and the remaining scene templates; run the migration checklist after `npx litefy update`.
- Add the `bar`, `heatmap`, `funnel` and `gauge` chart components.
- Rename `chart` to `line-chart`: the component is now `LineChart`, with `LineChartProps`, `LineChartData`, `LineChartSeriesConfig` and `LineChartClassNames`; `npx litefy add line-chart` replaces `npx litefy add chart`. `type: "bar"` is removed from the series config — use the `bar` component instead; `chart-paint` drops `drawBars` and `BarSeriesPaint` with it. The skin no longer has a `framed` prop — compose the card face with the `card` utility on `className`.
- Add the `card-select`, `disclosure`, `filter`, `listbox` and `number-range-input` components.
- Add the `useDominantColor` hook for extracting a dominant color from an image.
- Add the `app-gallery`, `article-list` and `download-list` scene templates.
- Serve the per-scheme `design.md` files from the site (`https://litefy.top/r/app/ui/schemes/<scheme>/design.md`) instead of jsDelivr — every distributed asset now comes from the same origin.
- Refine styles and behaviors across many components, including calendar, cascader, chart, combobox, command, date-picker, form, input, input-otp, list, metergroup, multi-select, number-field, password, preview-card, select and table.

## 0.2.1

- Add scene templates: `npx litefy add templates/<slug>` installs ready-made compositions (confirm-delete, data-table, login, settings, settings-dialog, settings-panels) into a `templates/` directory.
- Support vertical sliders.

## 0.2.0

- Add `litefy update`: compares the installed version with the registry and re-pulls every installed asset, then asks your AI to run the migration checklist.
- Install an AI integration skill (`SKILL.md` + `usage.md`) into `.agents/skills/litefy/` on init and install; recorded in `litefy.json`, restored by `repair`, removed by `uninstall`.
- Record the shared component version in a root `version` field of `litefy.json`.

## 0.1.5

- Baseline for `litefy update` version tracking; earlier releases predate the update channel.
- Add `radio-card` and `checkbox-card` components; rename the `accent` semantic color to `hover` and add color utility classes.
