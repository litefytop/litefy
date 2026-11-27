"use client";

import * as React from "react";
import { useLocation, useNavigate, useNavigation } from "react-router";
import { DropdownMenu, Select } from "@/ui/skins";
import { getSchemeDurationMs } from "@/ui/utils/scheme-duration";
import { Check, SwatchBook } from "@/components/icons";
import { StyleSwitchOverlay } from "./style-switch-overlay";
import { STYLE_TEMPLATES, findStyleTemplateByPath, toStylePath } from "../lib/style-templates";

const LABELS = {
  en: { label: "Style", trigger: "Switch style" },
  zh: { label: "风格", trigger: "切换风格" },
} as const;

const STYLESHEET_TIMEOUT = 2000;
const HARD_TIMEOUT = 5000;

function captureStylesheets() {
  return new Map(
    Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).map((link) => [
      link,
      link.href,
    ]),
  );
}

function waitForStylesheets(before: Map<HTMLLinkElement, string>) {
  const pending = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).filter(
    (link) => before.get(link) !== link.href,
  );
  if (pending.length === 0) return Promise.resolve();
  return Promise.race([
    Promise.all(
      pending.map(
        (link) =>
          new Promise<void>((resolve) => {
            if (link.sheet) {
              resolve();
              return;
            }
            link.addEventListener("load", () => resolve(), { once: true });
            link.addEventListener("error", () => resolve(), { once: true });
          }),
      ),
    ),
    new Promise<void>((resolve) => {
      window.setTimeout(() => resolve(), STYLESHEET_TIMEOUT);
    }),
  ]);
}

function useStyleSwitchFeedback() {
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const [pendingPath, setPendingPath] = React.useState<string | null>(null);
  const startedAt = React.useRef(0);
  const stylesheets = React.useRef<Map<HTMLLinkElement, string>>(new Map());

  const begin = React.useCallback((target: string) => {
    stylesheets.current = captureStylesheets();
    startedAt.current = performance.now();
    setPendingPath(target);
  }, []);

  React.useEffect(() => {
    if (!pendingPath) return;
    const hard = window.setTimeout(() => setPendingPath(null), HARD_TIMEOUT);
    return () => window.clearTimeout(hard);
  }, [pendingPath]);

  React.useEffect(() => {
    if (!pendingPath || pathname !== pendingPath || navigation.state !== "idle") return;
    let cancelled = false;
    const minMs = getSchemeDurationMs(document.documentElement, "--duration-md");
    const wait = Math.max(0, minMs - (performance.now() - startedAt.current));
    const timer = window.setTimeout(() => {
      void (async () => {
        await waitForStylesheets(stylesheets.current);
        if (!cancelled) setPendingPath(null);
      })();
    }, wait);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pendingPath, pathname, navigation.state]);

  return { visible: pendingPath !== null, begin };
}

export function StyleSelect({ lang, className }: { lang: "zh" | "en"; className?: string }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { visible, begin } = useStyleSwitchFeedback();
  const current = findStyleTemplateByPath(pathname);
  const options = React.useMemo(
    () => STYLE_TEMPLATES.map((template) => ({ value: template.slug, label: template.name[lang] })),
    [lang],
  );

  return (
    <>
      <Select
        options={options}
        value={current.slug}
        aria-label={LABELS[lang].trigger}
        title={LABELS[lang].trigger}
        className={className}
        onValueChange={(slug) => {
          if (slug === current.slug) return;
          const target = STYLE_TEMPLATES.find((template) => template.slug === slug);
          if (!target) return;
          navigateToStyle(pathname, target, navigate, begin);
        }}
      />
      <StyleSwitchOverlay lang={lang} visible={visible} />
    </>
  );
}

function navigateToStyle(
  pathname: string,
  target: (typeof STYLE_TEMPLATES)[number],
  navigate: ReturnType<typeof useNavigate>,
  onBegin: (path: string) => void,
) {
  const to = toStylePath(pathname, target);
  onBegin(to);
  const scrollY = window.scrollY;
  navigate(to, {
    preventScrollReset: true,
    state: { scrollY },
  });
}

export function StyleMenu({ lang }: { lang: "zh" | "en" }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { visible, begin } = useStyleSwitchFeedback();
  const current = findStyleTemplateByPath(pathname);
  const items = React.useMemo(
    () =>
      STYLE_TEMPLATES.map((template) => ({
        label: (
          <span className="flex items-center gap-2">
            {template.name[lang]}
            {template.slug === current.slug && <Check className="size-4" aria-hidden />}
          </span>
        ),
        className: template.slug === current.slug ? "font-strong" : undefined,
        onClick: () => {
          if (template.slug === current.slug) return;
          navigateToStyle(pathname, template, navigate, begin);
        },
      })),
    [lang, pathname, current, navigate, begin],
  );

  return (
    <>
      <DropdownMenu
        alignX="end"
        aria-label={LABELS[lang].trigger}
        title={LABELS[lang].trigger}
        data-pure-icon
        className="size-control justify-center"
        trigger={<SwatchBook className="size-4" aria-hidden />}
        items={items}
      />
      <StyleSwitchOverlay lang={lang} visible={visible} />
    </>
  );
}
