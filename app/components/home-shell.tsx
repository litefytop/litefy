"use client";
import * as React from "react";
import { Link, useLocation } from "react-router";
import { appName } from "../lib/shared";
import { toSchemeHref } from "../lib/style-templates";
import { useSearchHotkey } from "./docs-search";
import { DocsSearchDialog } from "./docs-search";
import { ShellHeader } from "./shell-header";

const LABELS = {
  en: { docs: "Docs", colorTools: "Color Tools" },
  zh: { docs: "文档", colorTools: "颜色工具" },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

export function HomeShell({ locale, children }: { locale: string; children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const toggleSearch = React.useCallback(() => setSearchOpen((prev) => !prev), []);
  useSearchHotkey(toggleSearch);
  return (
    <div className="flex min-h-screen flex-col bg-muted text-muted-foreground">
      <ShellHeader locale={locale} showSearch onOpenSearch={toggleSearch} />
      <DocsSearchDialog open={searchOpen} onOpenChange={setSearchOpen} locale={locale} />
      <main className="flex flex-col flex-1 bg-background text-foreground">{children}</main>
      <footer className="py-6 border-t bg-muted text-muted-foreground">
        <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 mx-auto w-full max-w-320 text-sm">
          <span>
            © {new Date().getFullYear()} {appName}
          </span>
          <div className="flex items-center gap-4">
            <Link
              to={toSchemeHref(pathname, `/${locale}/docs`)}
              className="hover:underline underline-offset-4"
            >
              {labelsOf(locale).docs}
            </Link>
            <Link
              to={toSchemeHref(pathname, `/${locale}/tools/color`)}
              className="hover:underline underline-offset-4"
            >
              {labelsOf(locale).colorTools}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
