---
name: litefy
description: Litefy UI v0.1.5 — React component library distributed as source files. Read this skill before creating or editing Litefy components, and whenever the user asks to update Litefy.
---

# Litefy UI

Litefy copies component skeletons, skins, hooks, utils, and a stylesheet into the project (see `litefy.json`; default root `src/ui/litefy/`). Installed files belong to the project and may be edited by hand — structural changes should go through the CLI.

## Consume what is installed

- `litefy.json` lanes are the inventory: `components.installed`, `utils.installed`, `skins.installed`, `styles.installed`, plus the project-wide `scheme` and `iconLibrary` picks.
- Reuse installed parts before suggesting new code. Add missing parts with `npx litefy add <name>` — it installs the skeleton together with its skin and resolves dependencies. Never copy files manually from GitHub; installs must run through the CLI so barrels and records stay consistent.
- Available entries: https://cdn.jsdelivr.net/gh/litefytop/litefy@main/packages/cli/registry.json

## Documentation

- Structure docs (headless API, slots, a11y): index at https://litefy.top/en/llms.txt, full text at https://litefy.top/en/llms-full.txt, single pages at https://litefy.top/en/docs/<slug>.md (use /zh/ for Chinese).
- Look reference per style scheme: https://cdn.jsdelivr.net/gh/litefytop/litefy@main/app/ui/schemes/<scheme>/design.md
- Headless project (no `scheme` in litefy.json): structure docs only — ignore design.md; pure-style components (callout / card / badge) are unavailable.
- Project with a scheme: structure docs plus that scheme's design.md.

## Updating

When the user asks to update Litefy ("update litefy ui", "升级 litefy"):

1. Run `npx litefy update`. It re-pulls every installed file at the latest version, rewrites this skill, and prints the changelog sections between the old and new versions.
2. Check the printed migration notes against the project code — imports, usages, class names — apply what applies, and report what changed and what needs manual attention.

If `litefy.json` is missing, run `npx litefy init` first (interactive: icon library and style scheme are one-time project picks).
