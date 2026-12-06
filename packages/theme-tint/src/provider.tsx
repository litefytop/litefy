"use client";

import type { ReactNode } from "react";
import { CUSTOM_STYLE_BOOT_SCRIPT } from "./boot";

/* The only non-headless duty: paint the stored snapshot before the first
   frame, so a customised style never flashes the factory face. */
export function ThemeTintProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: CUSTOM_STYLE_BOOT_SCRIPT }} />
      {children}
    </>
  );
}
