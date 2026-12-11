---
name: litefy
description: Litefy UI — React component library distributed as source files. Read this skill before creating or editing Litefy components, and whenever the user asks to update Litefy.
---

# Litefy UI

Litefy copies component skeletons, skins, hooks, utils, and a stylesheet into the project (see `litefy.json`; default root `src/ui/litefy/`). Installed files belong to the project and may be edited by hand — structural changes should go through the CLI. The installed Litefy version is the root `version` field in `litefy.json`.

## Consume what is installed

- `litefy.json` lanes are the inventory: `components.installed`, `utils.installed`, `skins.installed`, `styles.installed`, plus the project-wide `scheme` and `iconLibrary` picks.
- Reuse installed parts before suggesting new code. Add missing parts with `npx litefy add <name>` — it installs the skeleton together with its skin and resolves dependencies. Never copy files manually from GitHub; installs must run through the CLI so barrels and records stay consistent.
- "Missing" means missing from the installed inventory AND the registry: before hand-writing any interactive element, check the registry (https://litefy.top/r/registry.json) and run `npx litefy add <name>` when the shape exists. Common misread: Input's `type` whitelist (`text | email | url | tel | search`) is deliberate — password fields are their own component (`password`, with the visibility toggle) and one-time codes are `input-otp`. Never hand-write them.
- Available entries: https://litefy.top/r/registry.json

## Documentation

- Structure docs (headless API, slots, a11y): index at https://litefy.top/en/llms.txt, full text at https://litefy.top/en/llms-full.txt, single pages at https://litefy.top/en/docs/<slug>.md (use /zh/ for Chinese).
- Look reference per style scheme: https://litefy.top/r/app/ui/schemes/<scheme>/design.md
- Headless project (no `scheme` in litefy.json): structure docs only — ignore design.md; pure-style components (callout / card / badge) are unavailable.
- Project with a scheme: structure docs plus that scheme's design.md.

## Usage defaults

The developer's own decisions always take priority. When the developer has not specified how to build UI, follow the cross-component defaults in `usage.md` next to this file (composition, variants and states, field label layouts, tokens and the accessibility floor). Common scenarios have ready-made compositions — start from the templates at https://litefy.top/en/docs/templates (Chinese: https://litefy.top/zh/docs/templates; theme toggle = icon button + dropdown menu, data table, settings rows, confirm delete, login, article list = `List` with media slots, release assets = `List` with underlined file links, app gallery = card grid) instead of inventing layouts. Core defaults:

- Compose installed components instead of hand-written HTML + Tailwind; pick either finished components or low-level parts, never both, and never put a component's own parts inside it.
- Container selection: static records use `List` (`data` + `fields`, optional `media` / `meta` / `heading` / `description` / `footer` / `time`, `orientation` = horizontal/vertical/auto, `card` = one card per entry) — horizontal by default, all entries in one white container unless `card` is set; a catalog of objects with an image tile on a dominant-color backdrop, short label and own action (app store, plugin directory, download gallery) uses a card grid of `card`-class cells with outline-chip text actions (`templates/app-gallery`), not `List`; `ListBox` is the keyboard selection list inside pickers, never a layout for static content; a `card` surface on its own is for standalone blocks or clickable cards (`card` + `card-button`).
- Placement: document flow is the default — a settings page is flat, with no modal and no decorative card wrapper; use a modal (`Dialog` / `Drawer`) only to interrupt the current task (destructive confirmation, login/checkout, command palette), not because there are many options; use a `Popover` only for controls in persistent compact chrome (topbar/sidebar) that apply immediately and globally (theme, motion, palette). The `appearance-panel` template is such a popover's body, not a settings page.
- Import finished components from `@/ui/litefy/skins` (`data-variant` only works there), skeletons from `@/ui/litefy/components`.
- Button variants: primary carries priority, destructive marks high-risk actions only; outline is standalone (topbar, sidebar); text is used inline wherever the same row contains text (table row actions, pagination).
- Field labels: vertical (default) for form-only pages; horizontal in height-constrained layouts (query form above a table); cell for single-line narrow list rows (label and value together).
- Semantic tokens only (`bg-background`, `text-primary`); never hard-code color values; visual values come from the scheme's design.md.
- Keep the scheme focus ring (`focus-visible:focus-ring`) and the 44px hit area (`min-h-control`); give icon-only controls an `aria-label`.

## Updating

When the user asks to update Litefy ("update litefy ui", "升级 litefy"):

1. Run `npx litefy update`. It re-pulls every installed file at the latest version, rewrites this skill, and prints the changelog sections between the old and new versions.
2. Check the printed migration notes against the project code — imports, usages, class names — apply what applies, and report what changed and what needs manual attention.

If `litefy.json` is missing, run `npx litefy init` first (interactive: icon library and style scheme are one-time project picks).
