---
name: litefy
description: Litefy UI — React component library distributed as source files. Read this skill before creating or editing Litefy components, and whenever the user asks to update Litefy.
---

# Litefy UI

Litefy copies component skeletons, skins, hooks, utils, and a stylesheet into the project (see `litefy.json`; default root `src/ui/litefy/`). Installed files belong to the project and may be edited by hand — structural changes should go through the CLI. The installed Litefy version is the root `version` field in `litefy.json`.

## Consume what is installed

- `litefy.json` lanes are the inventory: `components.installed`, `utils.installed`, `skins.installed`, `styles.installed`, plus the project-wide `iconLibrary` pick (chosen at init) and `scheme` (the active style scheme; switch it in place with `npx litefy style <scheme>`).
- Reuse installed parts before suggesting new code. Add missing parts with `npx litefy add <name>` — it installs the skeleton together with its skin and resolves dependencies. Never copy files manually from GitHub; installs must run through the CLI so barrels and records stay consistent.
- "Missing" means missing from the installed inventory AND the registry: before hand-writing any interactive element, check the registry (https://litefy.top/r/registry.json) and run `npx litefy add <name>` when the shape exists. Common misread: Input's `type` whitelist (`text | email | url | tel | search`) is deliberate — password fields are their own component (`password`, with the visibility toggle) and one-time codes are `input-otp`. Never hand-write them.
- Available entries: https://litefy.top/r/registry.json

## Usage references

This skill is the home of Litefy usage. Read the file that covers the task before generating UI; the site pages are demo and API reference, they do not carry the usage rules.

- `usage.md` — cross-component defaults: composition, container selection, placement, variants and states, choice controls, field label layouts, tokens, accessibility floor.
- `references/actions.md` — button, toggle, segment, chip group, menu, nav bar, swipe actions.
- `references/forms.md` — form and field mechanics, every input and picker, choice controls, upload, transfer, tree, list box.
- `references/navigation.md` — tabs, breadcrumb, page nav, pagination, pager, steps, toc, sidebar, separator, collapse and disclosure.
- `references/data.md` — list, table, data table and its filter panel, timeline, chat and AI task rows.
- `references/feedback.md` — callout, toast, banner, progress and meters, count up, content transition, badge, avatar, image, masonry, watermark.
- `references/overlays.md` — dialog, drawer, popover, tooltip, dropdown menu, context menu, command palette, and the placement rule.
- `references/charts.md` — the SVG chart family: line, bar, donut, radar, heatmap, treemap, funnel, gauge, sparkline, diverging bar, dual axes, waterfall, legend.
- `references/utilities.md` — pure class names: `typo-*` / `typography`, `card` / `card-button`, `chip`, `kbd`, `paper-*`, `texture-*`, `capsules`.
- `references/templates.md` — whole-page compositions pulled with `npx litefy add templates/<slug>`.

Each reference states when to use a part, its variants and states, and the traps. The developer's own decisions always win; these notes apply when the developer has not specified how to build the UI.

## Checks

After writing or editing TSX or CSS that uses Litefy tokens, run both checks from the project root (Node 18+, no install needed):

- `node .agents/skills/litefy/scripts/check-color-pairing.mjs` — same-state role clash, background and text role pairing, state backgrounds requiring their paired foreground, and `@utility` definitions hiding color values.
- `node .agents/skills/litefy/scripts/check-text-background.mjs` — `text-<role>-fg` only beside its same-role `bg-<role>`, bare `text-<role>` rejected (use `text-<role>-independent` or `foreground`).

Each accepts `--root <dir>` (default: cwd, walking up to `litefy.json`), scans the project source root derived from `litefy.json`, and exits non-zero on findings. Fix findings instead of hiding them; where a rule targets a non-text visual, add an inline `color-pairing-ignore` comment on that line.

## Core defaults

- Compose installed components instead of hand-written HTML + Tailwind; pick either finished components or low-level parts, never both, and never put a component's own parts inside it.
- Document flow is the default. A modal only interrupts a task the user must finish or abandon; a popover only holds controls in persistent compact chrome (topbar, sidebar) that apply immediately and globally.
- Import finished components from `@/ui/litefy/skins` (`data-variant` only works there), skeletons from `@/ui/litefy/components`.
- Button variants: primary carries priority, destructive marks high-risk actions only; outline is standalone (topbar, sidebar); text is used inline wherever the same row contains text (table row actions, pagination).
- Field labels: vertical (default) for form-only pages; horizontal in height-constrained layouts (query form above a table); cell for single-line narrow list rows.
- Static content never gets hover; a clickable card is a native button or link on `card` + `card-button`.
- Semantic tokens only (`bg-background`, `text-primary-independent`); never hard-code color values; visual values come from the scheme's design.md.
- Keep the scheme focus ring (`focus-visible:focus-ring`) and the 44px hit area (`min-h-control`); give icon-only controls an `aria-label`.
- Start from the template that matches the scenario (`references/templates.md`) instead of inventing a layout.

## Documentation

- Structure docs (headless API, slots, a11y): index at https://litefy.top/en/llms.txt, full text at https://litefy.top/en/llms-full.txt, single pages at https://litefy.top/en/docs/<slug>.md (use /zh/ for Chinese).
- Design language (skin projects only): read the scheme's `design.md` installed in the project — styles lane, default `src/ui/litefy/styles/design.md`, path from `litefy.json` `styles.path`. Visual values and class names follow it.
- Headless project (no `scheme` in litefy.json): there is no design.md; structure docs only — pure-style components (callout / card / badge) are unavailable.
- Project with a scheme: structure docs plus that project's design.md.

## Switching the style scheme

When the user wants a different look ("switch the style", "换风格", "换个方案"), run `npx litefy style <scheme>` (omit the scheme to list the current and available schemes: minimal, neo-brutalist, neon-gradient, flat-minimal).

- Switching is a one-shot whole-scheme replacement: the CLI force-overwrites the two fixed files `styles/index.css` and `styles/design.md` and updates `litefy.json` (`scheme` and `styles.installed`). All installed components change look together.
- Components, skins, barrels and npm dependencies stay untouched, and the Tailwind entry import path stays `styles/index.css`.
- There is no per-component or mixed-scheme selection: never hand-edit `scheme` or swap individual scheme files; re-run the command to switch again (the previous scheme files are replaced).
- After switching, read the new `styles/design.md` before writing or editing UI.

## Updating

When the user asks to update Litefy ("update litefy ui", "升级 litefy"):

1. Run `npx litefy update`. It upgrades an existing project in place — never delete `litefy.json` or re-run `init` to upgrade. Whether or not the installed version is behind, it reconciles the project with the registry: prunes entries removed from the registry and deletes their stale files, moves entries that changed lanes, installs missing icon glyphs and dependency closures, restores missing installed files plus `styles/index.css` / `styles/design.md` and this skill, and rewrites the barrels. When outdated it re-pulls every installed file at the latest version, prints the changelog sections between the old and new versions, and updates `version` in `litefy.json`; a failed download keeps the previous `version` so the command can be re-run. It is safe to re-run when already on the latest version.
2. Check the printed migration notes against the project code — imports, usages, class names — apply what applies, re-read `styles/design.md` if the update touched it, and report what changed and what needs manual attention.
3. Use `npx litefy repair` to restore missing files without upgrading, and `npx litefy style <scheme>` to switch the style scheme; neither requires deleting `litefy.json`.

If `litefy.json` is missing, run `npx litefy init` first (interactive: icon library and style scheme; the icon library is a fixed pick, while the style scheme can be switched later with `npx litefy style <scheme>`).
