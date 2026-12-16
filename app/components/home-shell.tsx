"use client";
import * as React from "react";
import { useLocation } from "react-router";
import { cn } from "@/ui";
import { appName } from "../lib/shared";
import { toSchemeHref } from "../lib/style-templates";
import { useSearchHotkey } from "./docs-search";
import { DocsSearchDialog } from "./docs-search";
import { ShellHeader } from "./shell-header";

const LABELS = {
  en: { docs: "Docs", colorTools: "Color Tools", footerNav: "Footer navigation" },
  zh: { docs: "文档", colorTools: "颜色工具", footerNav: "页脚导航" },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

const navClasses = "flex flex-wrap items-center gap-x-4 gap-y-1";

const linkClasses = /* @__PURE__ */ cn(
  "typo-inline-link focus-visible:focus-ring",
  "text-foreground hover:text-primary-hover",
  "hover:[text-underline-offset:calc(var(--spacing)*1)]",
  "[&::after]:bg-current",
);

export function HomeShell({ locale, children }: { locale: string; children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const toggleSearch = React.useCallback(() => setSearchOpen((prev) => !prev), []);
  useSearchHotkey(toggleSearch);
  const t = labelsOf(locale);
  return (
    <div className="flex min-h-screen flex-col bg-muted text-muted-fg">
      <ShellHeader locale={locale} showSearch onOpenSearch={toggleSearch} />
      <DocsSearchDialog open={searchOpen} onOpenChange={setSearchOpen} locale={locale} />
      <main className="flex flex-col flex-1 bg-background text-foreground">{children}</main>
      <footer className="py-6 border-t bg-muted text-muted-fg">
        <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 mx-auto w-full max-w-320 text-sm">
          <span>
            © {new Date().getFullYear()} {appName}
          </span>
          <nav aria-label={t.footerNav} className={navClasses}>
            <a href={toSchemeHref(pathname, `/${locale}/docs`)} className={linkClasses}>
              {t.docs}
            </a>
            <a href={toSchemeHref(pathname, `/${locale}/tools/color`)} className={linkClasses}>
              {t.colorTools}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}