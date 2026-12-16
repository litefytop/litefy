"use client";

import type { ReactNode } from "react";
import { CUSTOM_STYLE_BOOT_SCRIPT } from "./boot";

export function ThemeTintProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: CUSTOM_STYLE_BOOT_SCRIPT }} />
      {children}
    </>
  );
}
