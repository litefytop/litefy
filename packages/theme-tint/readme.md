# litefy-theme-tint

Runtime tinting for Litefy's custom style: a snapshot of four base colours plus
radius, shadow and font parameters, derived into the whole `--*` token set on
demand. No Tailwind rebuild, no stylesheet swap.

```bash
pnpm add litefy-theme-tint
```

## What it does

1. `FACTORY_SNAPSHOT` — the default custom style (the soft minimal face).
2. `derive(snapshot, mode)` — pure function turning the snapshot into
   `--primary`, `--foreground`, `--radius-*`, `--elevation-*`, `--font-*`, …
   for `"light"` or `"dark"`.
3. `layerCss(snapshot)` — the same law as one stylesheet: `:root` carries the
   light shelf, `.dark` the dark one, so mode flips stay pure CSS.
4. `apply(snapshot)` / `clear()` — mount or remove the `<style
   id="custom-style-layer">` override layer. No inline attributes, so the
   pre-hydration script never trips React's hydration check.
5. `useThemeTint()` — headless React hook: state, debounced persistence to
   `localStorage["custom-style"]`, live application, cross-tab sync.
6. `getSnapshotCached()` / `subscribeSnapshot()` — stable snapshot plus
   subscription for `useSyncExternalStore`, so components can read the snapshot
   with the server rendering the factory face.
7. `ThemeTintProvider` — paints the stored snapshot before the first frame so a
   customised style never flashes the factory face.

```tsx
import { ThemeTintProvider, useThemeTint } from "litefy-theme-tint";

function BrandField() {
  const tint = useThemeTint();
  return (
    <input
      value={tint.snapshot?.colors.primary ?? ""}
      onChange={(event) => tint.setColor("primary", event.target.value)}
    />
  );
}

<ThemeTintProvider>
  <BrandField />
</ThemeTintProvider>;
```

## Contract

- The snapshot stores only base values and shape parameters; every other token
  is derived, so one law serves the editor, the first paint and the export.
- `exportCss(snapshot)` returns a self-contained `:root` + `.dark` override
  block, for projects that would rather ship a static file.
- Colours are `oklch()` literals. `srgbToOklch` is exported for colour pickers
  that start from hex.
- The package has one peer: React 19. It does not depend on Litefy's site.
