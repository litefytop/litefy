# Litefy component changelog

Components, skins and schemes — the source consumers pull through the registry (`npx litefy add` / `npx litefy update`). This version is the `version` field in `litefy.json` and what `litefy update` compares against; it is separate from the npm package version, which belongs to the CLI track (`changelog/cli.md`). Newest first: each release adds a `## x.y.z` section at the top, and `litefy update` reads the first heading as the latest version.

## 0.15.0

- Add `paper-mono`, an opt-in add-on class composable with any paper class (`paper-a4 paper-mono`): it grayscales the whole sheet with a single `filter: grayscale(1)`, so token colors, gradient fills and JS-painted chart palettes inside a colorful scheme (neon-gradient and friends) collapse to luminance — on screen and in print alike, the preview shows exactly what a B&W printer lays down. The sheet itself stays the same near-white / near-black mechanism pair it always was; plain paper keeps colored content for color printers.

- Breaking: `Form` and `FormField` now ship as one file (`components/form.tsx`). The `form-field` and `form-context` registry entries are gone — `litefy update` removes them, and anything that deep-imported `components/form-field` or `components/form-context` must point at `components/form` instead. `Form`, `FormSubmit`, `FormContext` and the field types keep their names.
- Form no longer keeps an element/setter registry or a copy of the field values: `setValues` looks the controls up by `name` in `form.elements` and drives them through native setters plus `input`/`change`, or `click()` for radio groups and each checkbox of a multi-value group. Submitting reads `FormData` only. `reset()` still restores native defaults, and uncontrolled `CheckboxGroup` / `RadioGroup` now resync their own state by listening to the form's native `reset` event, so a reset can no longer leave the UI and the group state disagreeing.
- Breaking: `DataTableFilter` is a single panel again — the `date` / `text` slots, `DataTableFilterDateSlot`, `DataTableFilterTextSlot`, `DataTableFilterFull` and `createDataTableFilter` are removed, and the `data-table-filter-date` / `data-table-filter-text` / `data-table-filter-full` registry entries are gone. Enum, numeric, date and text columns are all answered by `classNames.date` / `classNames.text` on the same component, so `litefy add data-table-filter` now pulls the DatePicker and MultiCombobox closures along with it.
- `DatePicker` drops its `picker` dependency: the panel is a `PopoverContent`, so opening, outside-click closing, focus restore and the `data-float-*` positioning protocol come from one place instead of a picker wrapper plus its own `useFloatingPanel`.
- Breaking: validation leaves the controls. `validate` / `validateTrigger` are gone from `Input`, `Textarea`, `Password`, `NumberField`, `Select`, `MultiSelect` and `Cascader`; `label` / `description` stay on the control and are rendered by the shared `FieldShell` in `field.tsx` (label element, description row, error row, `useFieldIds`). Composing a field is now explicit, like react-hook-form: `<FormField name="title" validate={…}>{(field) => <Input name="title" label="Title" {...field} />}</FormField>`, where `field` is just `{ invalid, error }`. `FormField` is a barrel export from here on.
- Consequence: no field control imports `form.tsx` any more — `litefy add input` (and select / textarea / password / number-field / multi-select / cascader) no longer drags the `Form` container, `Button` and the loader icon into the closure; they resolve to `field` + `cn` instead. The controls gain an `error` prop (the error row copy) and keep `invalid` as their own prop.
- Breaking: the `picker` entry is gone — `PickerRoot`, `PickerInput`, `PickerContent`, `Picker` and their types now live in `components/combobox.tsx` (its only consumer), and the Picker skin plus `pickerClasses` live in `skins/combobox.tsx`. Anything importing `components/picker` / `skins/picker` must switch to the combobox modules; `litefy update` removes the stale files. One knock-on rename: `pickerContentLayoutClasses` → `popoverPanelLayoutClasses`, now owned by `skins/popover.tsx` (the DatePicker panel already reads it).
- Breaking: two skin files take their owners' names — `skins/number.tsx` → `skins/number-field.tsx`, `skins/stepper.tsx` → `skins/number-stepper.tsx`. The class constants they export keep their names; only deep imports of the old paths break.
- Fix: `MultiSelect` now actually renders the hidden input its `name` prop promised — before, the ref was created but never mounted, so a multi-select inside a plain `FormData` submit contributed nothing.

## 0.14.0

- Breaking: the compact size tier is removed — `size="compact"` (and the `ButtonSize` / `CheckboxSize` / `RadioSize` / `InputSize` / `SelectSize` / `NativeSelectSize` / `ListBoxDensity` types) are gone from Button, Input, Select, NativeSelect, DropdownSelect, Checkbox, CheckboxGroup, CheckListBox, ListBox, OrderedListBox, Radio and RadioGroup; every control renders the single 44px tier. Dense surfaces (table toolbars, filter panels, popovers) style their own height by overriding the `--height-control` / `--height-field` tokens locally — the data-table-filter panel and Pagination already do this internally. Migration: delete `size="compact"` from call sites; where a 28px row is really needed, re-answer the control tokens on a wrapper (same five-token pattern the panel uses), or use `buttonDenseVariants` / `checkboxDensePartClasses` for hand-assembled dense rows.
- Breaking: skin internals rename — `buttonCompactVariants` → `buttonDenseVariants`, `checkboxCompactPartClasses` → `checkboxDensePartClasses`; `compactHeightClasses` and `fieldSuffixOverlayCompactClasses` leave the field skin. Only affects consumers importing these constants directly.
- Input sets `autoComplete="off"` by default on generic types (text, number, date, …), so browser form autofill no longer pops on query and data-entry fields; `email` / `tel` / `url` / `search` keep their semantic defaults and an explicit `autoComplete` prop always wins.

## 0.13.0

- Breaking: the icon face moves out of `components/` into its own sibling folder `ui/litefy/icons/` — one glyph per file, `icon-<kebab>.tsx`, and **no bucket** (the old `components/icons.tsx` aggregate is gone; there is no `icons/index.tsx`). Skeletons import `../icons/icon-<kebab>`, so a project that hand-edited imports into the old path must re-point them; `litefy add` / `repair` restore the rest.
- All three icon libraries now ship the identical shape: 35 prebuilt glyph files and nothing else, generated from a single map. `lucide` is no longer a special case — it lands as its own 35 inline-SVG files with zero npm dependencies, `tabler` and `phosphor` land as thin wrappers over their own package (installed automatically). `litefy init -i <lib>` drops those 35 files; `add` tops up only the glyphs a skeleton needs, at 0.73 KB per glyph instead of 6.6 KB for the whole set.
- A library that lacks a glyph ships an inlined fallback under the same file name (today: `icon-list-filter` on phosphor), so the named import on every skeleton slot always resolves.
- Templates: the installer now rewrites every site alias to the sibling lane the consumer actually has (`../skins`, `../utils`, `../icons`, `..`), so an installed template compiles as-is — no `@/` alias set-up and no `@/components/icons` stub needed. The three template demos now deep-import their glyphs (`@/ui/icons/icon-<kebab>`) and the installer rewrites that prefix to `../icons/`.

## 0.12.0

- Add the `app-shell` template (layout category): a persistent workspace shell — the `Sidebar` skin as the sidebar container, carrying a brand block, a `Tree` vertical nav and a footer user block (`Avatar` + name/email lines opened through a `DropdownMenu` whose `data-variant="text"` trigger spans the whole cell), with the content pane beside it; on narrow screens the sidebar folds away entirely and a topbar avatar (pure-icon trigger) opens the same menu. `npx litefy add templates/app-shell`.
- Add the `settings-dialog` template (settings category): the desktop-app settings modal in its open state, stacked over a dimmed canvas — a `Tabs` rail (`orientation="vertical"`) as the section sidebar, grouped preference rows mixing segment / select / switch and kbd controls, wired to `useTheme` / `useMotionPreference` for real reads and writes. The demo imports only react / `@/ui*` / `@/components/icons`, so it carries a registry entry again. `npx litefy add templates/settings-dialog`.
- The `appearance-panel` composition leaves the template library: it was a docs-site preview only (never a registry entry), and the preference-modal rule it hinted at is now answered by `settings-dialog` — usage.md's placement section gains the standing exception (desktop-app-style preferences opening in place from compact chrome take the settings-dialog shape), while the compact-chrome Popover rule itself is unchanged. The workspace console (`admin`) template moves to the `settings` category on the site.
- Fix: `Segment` renders `type="button"` — a segment inside a form no longer submits it.
- `references/templates.md` swaps the appearance-panel entry for the settings-dialog reading task.

## 0.11.0

- The `Select` keyboard hint leaves the panel: the hint footer that used to sit inside the scrolling option list is gone — hints now pop in a tooltip above the trigger whenever it takes focus (click focus included) and hide on blur, the same wiring as `password` / `native-select` (zero-size anchor at the shell's top-right corner, `top` side / `end` align / 8px gap). Copy is unchanged (`↑` `↓` Move · `↵` Select · `esc` Close); touch and narrow screens still hide it. `DropdownSelect` follows via the shared skeleton (its bare shell gains `relative` to host the anchor). Breaking: `classNames.footer` is removed — the `hint` slot now styles the tooltip shell and `hintKey` the keycaps, and Select no longer renders `data-hint-footer`.

- Breaking: the paired-foreground suffix is renamed `-foreground` → `-fg` across every role family (`primary`, `muted`, `accent`, `card`, `popover`, `destructive`, `info`, `success`, `warning`, `disabled`) — both the Tailwind color tokens (`--color-*-fg`) and the utilities (`text-primary-fg`, `bg-accent` companions, CSS custom properties in the scheme files). The canvas ink `foreground` and the `*-independent` standalone tiers keep their names. Migration: rewrite `-foreground` to `-fg` in your class strings and scheme CSS overrides; a plain find-and-replace on `-(primary|muted|accent|card|popover|destructive|info|success|warning|disabled)-foreground` is safe since bare `foreground` is untouched.
- Breaking: bare role colors may no longer double as text — `text-primary` / `text-destructive` / `text-info` / `text-success` / `text-warning` without the `-independent` suffix now fail the text-background gate. A new `primary-independent` tier lands in all four schemes (day / night values, AA-checked against the canvas): the 16 bare `text-primary` call sites (toc, tree, listbox, chat, pagination, floating-toc, multi-select check, native-select / select chevron, links) moved to it. Visible change: neon-gradient day brand text deepens from cyan-400 (≈2:1) to cyan-800, and neo-brutalist day from rose-500 (≈3.6:1) to a 52% deepened rose — both now clear AA; minimal and flat-minimal alias `var(--primary)`.
- The button danger text variant and the admin template's status colors move to the independent foreground tier (`text-destructive-independent` / `text-success-independent`) — they were using the light background tones as text.
- `check-text-background` gains the bare-color lane: standalone `text-<role>` without `-fg` / `-independent` reports an error pointing at the independent tier.
- The AI skill copy follows the rename and the independent tier: examples read `text-primary-independent` and the `<role>-fg` pairs, and the tokens section documents the three-tier rule — the base token is the background color, `<role>-fg` is the paired foreground over its own background, `text-<role>-independent` is the standalone text tier, and bare `text-<role>` is gate-blocked.

## 0.10.0

- `Menu` / `DropdownMenu` gain a `header` prop: a non-interactive region rendered above all groups (a user card, for instance) that stays out of keyboard navigation, with an automatic separator between it and the content below — the app-shell user block now composes an avatar name/email card into the same menu primitive instead of a bare item list.
- `MenuItemConfig` gains `icon`, `shortcut` and `destructive`: rows render an icon box, trailing shortcut text and a destructive foreground — destructive rows use `text-destructive-independent` (the standalone foreground tier, for text with no destructive background under it) and keep the accent hover background; the background color `text-destructive` is a light red that fails contrast as text, and no red background tier is invented for rows.
- Untitled groups (`{ items }` without `group`) render a bare separator instead of a group label, so a danger section can be split off with just a hairline; separators are now rendered by the skeleton (header-then-each-group), and the group label no longer carries its own `not-first` border — one source of truth for group boundaries across `Menu`, `DropdownMenu` and `ContextMenu`.
- New `MenuHeader` / `MenuSeparator` composable pieces and `classNames.header` / `separator` / `icon` / `itemText` / `shortcut` slots; label truncation moved from the row button into the `itemText` span (`flex-1 min-w-0 truncate`), and rows are flex-based (`flex items-center gap-2`) to align icon / text / shortcut / chevron.
- `references/actions.md` records the structured Menu build order: group by concern (`{ group, items }`, an untitled group for the danger section), lead rows with `icon` and put hints in `shortcut`, give identity menus a `header` card instead of a fake disabled item, mark exit / delete rows `destructive: true` as the last untitled group — plus the destructive face rule (`destructive` is a light background that fails as text, rows render `text-destructive-independent`), the header padding split (content owns `px-2`, the skin owns the header slot's `p-1`) and the panel height budget (44px rows, `max-h-96` cap).

## 0.9.0

- `DropdownMenu` accepts a `placement` prop, forwarded to the underlying popover: set `side` (`top` / `bottom` / `left` / `right`), `align`, `gap` and `matchWidth` to open the panel sideways or upward — the anchor menu pattern where the panel must leave the trigger cell instead of covering it. When `placement.side` / `align` are given they override the `alignX` preset; omit the prop and behavior is unchanged.
- `references/overlays.md` records the anchor-menu rule: open beside the trigger, not under it (`{ side: "right", align: "end" }` for a sidebar user cell, `{ side: "top", align: "end" }` for a footer cell), keep the trigger the whole cell with a trailing more icon, and compose identity menus through the Menu primitive (`header` + grouped icon rows + a `destructive` exit entry) — the same menu serves the expanded sidebar cell and the collapsed topbar avatar.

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
