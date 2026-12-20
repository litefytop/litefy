# Litefy CLI changelog

The command-line tool itself. The version number matches `packages/cli/package.json` and the npm package; components, skins and schemes are a separate track (`changelog/ui.md`). Both tracks shared version numbers up to 0.2.1 and are independent since.

## 0.3.3

## 0.3.3

- The default style preset's mono font stack now carries CJK fallbacks (`"PingFang SC"`, `"Microsoft YaHei"`, `"Noto Sans SC"` before the `monospace` generic), matching the schemes' updated `--font-mono`: custom styles emitted for projects keep proper Chinese UI faces in mono-spoken controls instead of the browser's default fixed-width face; Latin mono rendering is unchanged.

## 0.3.2

- Composition rule relaxed from a mandate to a preference (user decision 2026-12-19): the shipped skill (`usage.md` clause 1, `SKILL.md` core defaults, `references/appearance.md` Do) and `litefy prompt` (Chinese and English, rule 7) now say to check the installed inventory and the registry first and use a packaged component when it fits the shape and the container, while a local component is explicitly allowed — not a violation — when nothing fits or a local one is clearly better, as long as it still uses the scheme semantic tokens, keeps the accessibility floor, never hard-codes colors and never re-skins a library component with override classes.
- The shipped AI skill's `references/actions.md` Segment section now describes the three item tiers (text-only, icon plus text, pure icon with `aria-label`), states pure-text options always share one equal column width and drops the `auto-cols-max` content-width advice entirely, and forbids faking a smaller tier with hand-shrunk padding.
- The shipped AI skill names the `density-regular` container class (and `data-density="regular"`) as the way to restore the standard control tier inside a compact container: `usage.md`, `SKILL.md`, `references/appearance.md` (with a Do example) and `references/forms.md` state density is declared on containers only, nearest ancestor wins, and portals do not inherit it.
- The shipped AI skill's `references/actions.md` now notes the semantic graphic-fill tier `--<status>-fill` (400 day / 500 night) for meter and progress bars beside `-border` (200 / 900).
- `litefy prompt` instructions (Chinese and English) now point at the skill's `Design plan` pass in `usage.md` and the new `references/appearance.md` appearance contract; the registry gains `ai/skill/references/appearance.md` so `init` / `install` copy it with the rest of the skill.

## 0.3.1

- Custom preset `styles/design.md` now carries the `minimal` design language grammar after the derived token table: `litefy style --preset <code>` (and semantic overrides) fetch `style/minimal/design` and append its prose body, with the generated token values taking precedence over prose values; if the minimal design entry is unreachable the file falls back to the token reference alone.
- `litefy prompt` instructions (Chinese and English) now list the `design.md` section index (`Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Motion`, `Shapes`, `Decoration`, `Components`, `Do / Don't`) and point to the section that owns a decision; the shipped AI skill states the same index.
- `litefy init` no longer offers a headless / skeleton-only path or `-s none`: a style scheme is always required (default `minimal`), `init -y` defaults to lucide + `./src` + minimal, and invalid scheme errors list only the four real schemes. Unconfigured projects adding components or checking style are pointed to `litefy style <scheme>`; `litefy prompt` drops the headless wording and documents skins-only imports.
- Ship `scripts/check-style-usage.mjs` with the AI skill (skins-only import check plus scheme stylesheet wiring check) and add it to the `litefy prompt` check list alongside the two color checks.
- Add `litefy style --preset <code>`: import a `litefy1.<base64url>` style preset from the site's theme editor ("Copy preset code" copies the raw code; "Export prompt" embeds the same command in a ready-to-run AI prompt). The CLI decodes the snapshot, writes `minimal`'s full stylesheet plus the derived override block into `styles/index.css`, generates a custom `styles/design.md` token reference, and stores `scheme: "custom"` + `stylePreset` in `litefy.json`; `add` / `update` / `repair` regenerate those two files from the stored preset code, switching back to a built-in scheme clears `stylePreset`, and malformed or unsafe preset codes are rejected before anything is written. The derived override block matches the site's `exportCss` output byte for byte (`tests/style-preset.test.ts`).
- Add semantic style overrides alongside `--preset <code>`: `litefy style --primary slate-900 --radius 6px --shadow glow` (light colour flags `--primary` / `--muted` / `--accent` / `--background` / `--chart` / `--shadow-color`, dark variants with a `--dark-` prefix, plus `--radius` and `--shadow`). Colours accept Tailwind palette tokens (242 colours mirrored from the site palette), `oklch(...)` literals or `#rrggbb` hex. Overrides layer on `--preset` when both are passed, otherwise on the current custom preset in `litefy.json`, otherwise on the `minimal` factory snapshot; the merged snapshot is encoded back into `stylePreset` and only `styles/index.css` + `styles/design.md` are rewritten. A positional scheme name cannot be combined with custom flags; invalid colours, radius values and shadow series are rejected before writing anything (`tests/style-preset.test.ts`).
- Add `litefy style [scheme]`: switch the style scheme in place by force-overwriting `styles/index.css` and `styles/design.md` with the chosen scheme's files and updating `litefy.json` (`scheme` + `styles.installed`), leaving components, skins, barrels, npm dependencies and the Tailwind entry import path untouched; with no argument it lists the current scheme and the available ones. `init` / `add` hints now point to `litefy style <scheme>` instead of deleting `litefy.json` and re-running init (the icon library still requires re-init to change).
- Install each scheme's `design.md` alongside `index.css`: `init`, `add`, `update` and `repair` write `styles/design.md` with the same forced-overwrite sync as the stylesheet, so the design language always travels with the scheme.
- `litefy install` skips scheme-managed assets instead of trying to add them, and the `litefy add <asset>` error now reads that the entry syncs with the scheme on `init` / `add` / `update`.
- `litefy update` now upgrades existing projects in place and can be re-run even on the latest version: it prunes entries removed from the registry and deletes their stale files (including the old `icons` bucket and `icon-*` component files), moves entries that changed between the components and skins lanes, installs the selected `iconLibrary`'s full 35-glyph lane, resolves dependency closures for installed entries (new dependencies, icons and skins), restores missing installed files plus `styles/index.css` / `design.md` and the AI skill, and rewrites all lane barrels and the root `ui/litefy/index.ts` barrel. Failed downloads keep the previous `version`. Changelog fetches now also honor `LITEFY_CONTENT_BASE`.
- `litefy repair` restores missing component skins, skin-only entries, the full icon glyph lane and the skins / root barrels in addition to component, hook / util, template and scheme files; `litefy init` now points existing projects to `update` / `repair` instead of asking them to delete `litefy.json`.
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
