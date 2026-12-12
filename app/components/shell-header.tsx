"use client";
import { Languages, Letters, PanelLeft, Search } from "@/components/icons";
import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router";
import logoRaw from "../assets/logo.svg?raw";
import { appName } from "../lib/shared";
import { schemePrefixOf, stripSchemePrefix, toSchemeHref } from "../lib/style-templates";
import { useSiteSkin } from "./site-skin";
import { AppearancePanel } from "./appearance-panel";
import { DocsSearchTrigger } from "./docs-search";

const LABELS = {
  en: { docsTools: "Docs tools", menu: "Menu", searchDocs: "Search docs" },
  zh: { docsTools: "文档工具", menu: "菜单", searchDocs: "搜索文档" },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

export function swapLocale(pathname: string, locale: string) {
  return `${schemePrefixOf(pathname)}/${locale}${stripSchemePrefix(pathname).replace(/^\/(en|zh)/u, "")}`;
}

const LANGUAGES = [
  { value: "zh", label: "中文" },
  { value: "en", label: "English" },
] as const;

export function LangSwitch({ locale }: { locale: string }) {
  const { Button } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const zh = locale === "zh";
  const target = zh ? "en" : "zh";
  const Icon = zh ? Letters : Languages;
  const label = LANGUAGES.find((option) => option.value === target)!.label;

  return (
    <Button
      type="button"
      data-variant="outline"
      aria-label={label}
      title={label}
      onClick={() => navigate(swapLocale(pathname, target))}
      icon={<Icon className="size-4" aria-hidden />}
    />
  );
}

export function ShellFloatingBar({
  locale,
  onOpenSidebar,
  onOpenSearch,
  className,
}: {
  locale: string;
  onOpenSidebar: () => void;
  onOpenSearch: () => void;
  className?: string;
}) {
  const { Button } = useSiteSkin();
  return (
    <div
      role="group"
      aria-label={labelsOf(locale).docsTools}
      className={
        "fixed top-4 left-4 z-40 flex w-fit [&>*+*]:-ms-px " +
        (className ?? "")
      }
    >
      <Button
        type="button"
        data-variant="outline"
        className="rounded-s-md rounded-e-none"
        aria-label={labelsOf(locale).menu}
        title={labelsOf(locale).menu}
        onClick={onOpenSidebar}
        icon={<PanelLeft className="size-4" aria-hidden />}
      />
      <Button
        type="button"
        data-variant="outline"
        className="rounded-e-md rounded-s-none"
        aria-label={labelsOf(locale).searchDocs}
        title={labelsOf(locale).searchDocs}
        onClick={onOpenSearch}
        icon={<Search className="size-4" aria-hidden />}
      />
    </div>
  );
}

export function ShellHeader({
  locale,
  showSearch,
  onOpenSearch,
}: {
  locale: string;
  showSearch?: boolean;
  onOpenSearch: () => void;
}) {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 border-b bg-muted">
      <div className="flex h-14 items-center gap-3 px-4 md:px-6 lg:px-8 mx-auto w-full max-w-320">
        <Link
          to={toSchemeHref(pathname, `/${locale}`)}
          className="flex min-w-0 items-center gap-2 font-medium"
        >
          <span dangerouslySetInnerHTML={{ __html: logoRaw }} className="size-8 shrink-0 text-muted-foreground fill-current" />
          <span className="min-w-0 truncate">{appName}</span>
        </Link>
        <div className="flex ms-auto items-center gap-3">
          {showSearch && (
            <DocsSearchTrigger
              locale={locale}
              onOpen={onOpenSearch}
              compactOnMobile
              className="min-w-0 max-sm:aspect-square max-sm:justify-center max-sm:px-0 sm:w-64"
            />
          )}
          <AppearancePanel lang={locale === "zh" ? "zh" : "en"} />
          <LangSwitch locale={locale} />
        </div>
      </div>
    </header>
  );
}
