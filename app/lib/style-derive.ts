/* Site-side door to the published engine (`packages/theme-tint`) — one
   implementation, no local copy. The editor, the root sync, the panel swatch
   and the CSS export all read the law from here. */
export {
  apply,
  clear,
  CUSTOM_STYLE_KEY,
  CUSTOM_STYLE_VERSION,
  derive,
  exportCss,
  FACTORY_SNAPSHOT,
  formatOklch,
  getSnapshotCached,
  isCustomStyleSnapshot,
  layerCss,
  parseOklch,
  readSnapshot,
  srgbToOklch,
  subscribeSnapshot,
  writeSnapshot,
} from "litefy-theme-tint";
export type { CustomStyleSnapshot, Oklch, ThemeMode } from "litefy-theme-tint";
export { CUSTOM_STYLE_BOOT_SCRIPT, useThemeTint } from "litefy-theme-tint";
