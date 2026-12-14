# Litefy Theme Tint changelog

The optional runtime tinting package — `litefy-theme-tint`, source in `packages/theme-tint/`. Its version is its own `package.json`; components and schemes live in `ui.md`, the CLI in `cli.md`, the docs site in `site.md`. Newest first.

## 0.2.0

- Breaking: the derived foreground custom properties follow the component track's `-foreground` → `-fg` rename — `--primary-foreground` → `--primary-fg`, `--muted-foreground` → `--muted-fg` and `--accent-foreground` → `--accent-fg` in both the snapshot derivation (`engine.ts`) and the anti-flash boot CSS (`boot.ts`); the canvas ink `--foreground` keeps its name. Migration: rename the three variables in any custom CSS that reads them.

## 0.1.0

- Baseline: OKLCH colour engine, snapshot derivation and layer CSS, the headless `useThemeTint` hook, the anti-flash provider, and a factory snapshot generated from the minimal scheme CSS.
