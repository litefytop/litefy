/* Type declarations for scripts/sync-factory-snapshot.mjs (imported by
   tests/factory-face-sync.test.ts). The parser is the single-source reader of
   the factory face — see the .mjs header for the law. */
export interface FactoryFace {
  series: string;
  light: { primary: string; muted: string; accent: string; background: string };
  dark: { primary: string; muted: string; accent: string; background: string };
  inkLight: string;
  inkDark: string;
  radiusBase: string;
  fontSans: string;
  fontMono: string;
}

export declare function extractBlock(css: string, selector: string): string;
export declare function parseFactoryFace(css: string): FactoryFace;
