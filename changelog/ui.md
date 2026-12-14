# Litefy component changelog

Components, skins and schemes — the source consumers pull through the registry (`npx litefy add` / `npx litefy update`). This version is the `version` field in `litefy.json` and what `litefy update` compares against; it is separate from the npm package version, which belongs to the CLI track (`changelog/cli.md`). Newest first: each release adds a `## x.y.z` section at the top, and `litefy update` reads the first heading as the latest version.

## 0.8.0

- Breaking: every glyph export carries an `Icon` suffix — `Calendar` → `CalendarIcon`, `X` → `XIcon`, `Check` → `CheckIcon`, and so on for all 35 glyphs; the files stay `components/icon-<glyph>.tsx`. Add the suffix where you imported a glyph from a deep glyph file or from the composite `components/icons` surface; the `icons` map keys (`IconName`, e.g. `icons.calendar`) are unchanged.
- Glyph files no longer enter the generated `components` barrel (registry `barrel: false`): a barrel that star-re-exported both `./calendar` and `./icon-calendar` failed with a duplicate `Calendar` export. Import glyphs from their own file or the `icons` map; `icon-base` (`createIcon`) stays in the barrel.
- Fix `Checkbox`'s `size` prop: the skin typed it as `CheckboxProps & { size?: CheckboxSize }`, but `CheckboxProps` inherits the native `size?: number`, so the intersection collapsed to `never` and `<Checkbox size="compact">` did not compile. It now re-declares `Omit<CheckboxProps, "size"> & { size?: CheckboxSize }`, like `input`.
- Fix the skin type re-exports of input, input-otp, multi-combobox, number, password, segment and stepper: they pointed at `@/ui`, which inside an installed project resolves to your own ui root, so the types failed with "has no exported member". They now re-export from the sibling skeleton (`../components/<name>`).
- A new `distribution shape` gate rides `pnpm types:check` — single-file ui modules may not import `@/ui`, glyph exports must end in `Icon`, and every glyph registry entry must stay out of the barrel.

## 0.7.0

- Breaking: remove the shared skin modules `hint`, `select-shell` and `data-table-chrome` — their class strings now live in the consumer skins (footer/keycap hint strings in command, cascader, select, multi-select, combobox, multi-combobox, filter-combobox, password and native-select; the select shell slots in field; the table chrome strings in data-table and data-table-filter). After `npx litefy update`, delete the vendored `skins/hint.ts` / `skins/select-shell.ts` / `skins/data-table-chrome.ts` files; if you imported these strings directly, inline them — the keycap coloring is `kbd bg-muted text-muted-foreground`.
- Break the select shell into field: the suffix overlay box moves into the field skin as `fieldSuffixOverlayClasses` / `fieldSuffixOverlayCompactClasses`, and select / native-select assemble their own shell from field lanes — native-select keeps its no-floating-position dependency edge without a dedicated shell file.
- The floating keycap hints of `password` and `native-select` now render through the tooltip: the hint pops on keyboard focus and stays open while focus remains, and a pointer leaving no longer closes it; positioning and appearance are unchanged (zero-size anchor at the shell's top-right corner, `top` side / `end` align / 8px gap). `tooltip` is a new dependency of both components.
- `tooltip` holds open while its trigger keeps keyboard focus: `TooltipTrigger` and the new `focus()` / `blur()` wiring no longer hide on pointer leave during focus.
- Remove the unused `fieldHintClasses` from the field skin — the peer-focus-visible float hint lane is gone; field hints run through the tooltip popover.

## 0.6.0

- Add the `dropdown-select` component: the button-triggered form of `Select` — the value stays on the trigger, no suffix chevron and no width reserved for one, and the panel widens with content instead of matching the trigger. Use it for topbars, sidebars and narrow cells (a 4rem table column, for instance) where the field form would leave the value clipped behind its suffix reserve; `npx litefy add dropdown-select`.
- Isolate `select` from the button skin: `skins/select.tsx` no longer imports `button`, and `dropdown-select` declares `select` and `button` as its own dependencies — a project that only installs `select` no longer pulls `button`.

## 0.5.0

- The AI skill now ships the whole UI usage set: `usage.md` keeps the cross-component defaults, and `references/` adds per-component usage by family — `actions.md` (button, toggle, segment, chip group, menu, nav bar, swipe actions), `forms.md` (form and field mechanics, inputs, pickers, choice controls, upload, transfer, tree, list box), `navigation.md`, `data.md`, `feedback.md`, `overlays.md` (with the placement rule), `charts.md` — plus `utilities.md` (`typo-*` / `typography`, `card` / `card-button`, `chip`, `kbd`, `paper-*`, `texture-*`, `capsules`) and `templates.md` for the ready-made compositions.
- UI usage guidance is no longer written into the docs site: `content/docs` keeps install, demos, API, keyboard and data attributes, while the agents page lists the reference files as the usage home.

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

## 0.1.5

- Baseline for `litefy update` version tracking; earlier releases predate the update channel.
- Add `radio-card` and `checkbox-card` components; rename the `accent` semantic color to `hover` and add color utility classes.
