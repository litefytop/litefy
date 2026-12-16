# Litefy CLI changelog

The command-line tool itself. The version number matches `packages/cli/package.json` and the npm package; components, skins and schemes are a separate track (`changelog/ui.md`). Both tracks shared version numbers up to 0.2.1 and are independent since.

## 0.3.1

- Install each scheme's `design.md` alongside `index.css`: `init`, `add`, `update` and `repair` write `styles/design.md` with the same forced-overwrite sync as the stylesheet, so the design language always travels with the scheme.
- `litefy install` skips scheme-managed assets instead of trying to add them, and the `litefy add <asset>` error now reads that the entry syncs with the scheme on `init` / `add` / `update`.
- The AI skill and `litefy prompt` now point to the project-local `styles/design.md` (path from `litefy.json` `styles.path`) instead of the site URL.
- Ship two color-rule checks inside the AI skill (`scripts/check-color-pairing.mjs`, `scripts/check-text-background.mjs`): they derive the source root from `litefy.json`, run on plain Node with no dependencies, and are referenced from `SKILL.md` and `litefy prompt`; the repo gates call the same logic.

## 0.3.0

- Add `litefy prompt`: prints the complete AI onboarding instructions for this CLI version (`-l, --lang <zh|en>`, default `en`; unsupported languages exit non-zero with the available list). The instruction text ships inside the CLI package, so `npx litefy@latest prompt` always returns the latest version; the agents page copies a one-line bootstrap telling an AI to run it and falls back to `llms.txt` when commands cannot be executed.

## 0.2.3

- Add a content-channel override for development and intranets: `LITEFY_CONTENT_BASE` rewrites entry URLs from `https://litefy.top/r/` to a given base (e.g. a locally served site mirror), complementing `LITEFY_REGISTRY` — unpublished changes can be installed end-to-end without deploying.

## 0.2.2

- The AI skill installs as a whole set again: every file under `packages/cli/skill/` gets its own registry entry — `ai/skill` for `SKILL.md`, `ai/skill/<relative path>` for the rest (`usage.md`, `references/*.md`) — and `init` / `install` copy all of them into `.agents/skills/litefy/`, so the per-family usage references ride along.
- `repair` checks every file in that set instead of a fixed pair, and restores the whole skill when any one is missing.
- `add` creates a file's parent directory before writing when its `installAs` carries a subdirectory (`references/...`).

## 0.2.1

- The CLI body changed alongside the 0.2.1 component release; those changes predate this track and are recorded only in the commit history.

## 0.2.0

- Add `litefy update`: compares the installed version with the registry and re-pulls every installed asset, then asks your AI to run the migration checklist.
- Install an AI integration skill (`SKILL.md` + `usage.md`) into `.agents/skills/litefy/` on init and install; recorded in `litefy.json`, restored by `repair`, removed by `uninstall`.
- Record the shared component version in a root `version` field of `litefy.json`.
