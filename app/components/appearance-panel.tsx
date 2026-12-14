"use client";

import * as React from "react";
import { Link, useLocation, useNavigate, useNavigation } from "react-router";
import { PenLine, SwatchBook } from "@/components/icons";
import { getSchemeDurationMs } from "@/ui/utils/scheme-duration";
import { useMotionPreference } from "../ui/utils/use-motion-preference";
import { useTheme } from "../ui/utils/use-theme";
import type { MotionMode } from "../ui/utils/use-motion-preference";
import type { ThemeMode } from "../ui/utils/use-theme";
import { StyleSwitchOverlay } from "./style-switch-overlay";
import { StyleSwatch } from "./style-swatch";
import { useSiteSkin } from "./site-skin";
import {
  STYLE_TEMPLATES,
  editorHref,
  findStyleTemplateByPath,
  toStylePath,
} from "../lib/style-templates";

const LABELS = {
  en: {
    trigger: "Style & appearance",
    styles: "Styles",
    theme: "Theme",
    motion: "Motion",
    editor: "Edit custom style",
    themes: { system: "Auto", light: "Light", dark: "Dark" } satisfies Record<ThemeMode, string>,
    motions: { system: "Auto", full: "On", reduce: "Off" } satisfies Record<MotionMode, string>,
  },
  zh: {
    trigger: "风格与外观",
    styles: "风格",
    theme: "主题",
    motion: "动效",
    editor: "编辑自定义风格",
    themes: { system: "自动", light: "浅色", dark: "深色" } satisfies Record<ThemeMode, string>,
    motions: { system: "自动", full: "开启", reduce: "关闭" } satisfies Record<MotionMode, string>,
  },
} as const;

/* 编辑入口长在可编辑行的行尾动作位（用户定 2026-12-14）：原先压在四个风格下方的整宽按钮
   会被读成风格区的通用操作，暗示预设也能编辑；就近挂回「自定义」行、贴 trailing edge 后
   歧义自消，也符合行内动作的惯例。只有可编辑行带图标，色板随之左移一格，正是“这行不一样”
   的信号。按模板的 editable 渲染，不硬编码 slug，将来新增可编辑风格时入口逻辑现成。
   行是 role="option" 的可点项，入口必须挡住 click 与 Enter/Space 的冒泡，
   否则点编辑会顺手触发一次切换风格的导航；方向键不挡，焦点在入口上时 ↑↓ 仍可移高亮。 */
const styleEditEntryClasses =
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm opacity-60 hover:opacity-100 focus-visible:focus-ring";

function StyleEditEntry({
  lang,
  label,
  onDismiss,
}: {
  lang: Lang;
  label: string;
  onDismiss: () => void;
}) {
  return (
    <Link
      to={editorHref(lang)}
      title={label}
      aria-label={label}
      className={styleEditEntryClasses}
      onClick={(event) => {
        event.stopPropagation();
        onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
      }}
    >
      <PenLine className="size-3.5" aria-hidden />
    </Link>
  );
}

/* The custom slot's showcase is the theme editor itself, so the custom row is
   selectable everywhere — on a preset showcase it lands on `/{lang}/showcase/custom`. */
type Lang = keyof typeof LABELS;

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

/* Switch feedback moved in with the panel: a route swap re-links a new scheme
   stylesheet, so the overlay holds until the sheet is parsed (and at least one
   medium duration), then lifts. */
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

export function AppearancePanel({
  lang = "en",
  className,
}: {
  lang?: Lang;
  className?: string;
}) {
  const { ListBox, Popover, SegmentGroup, cn } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const t = LABELS[lang] ?? LABELS.en;
  const { theme, setTheme } = useTheme();
  const motion = useMotionPreference();
  const current = findStyleTemplateByPath(pathname);
  const currentIndex = Math.max(
    0,
    STYLE_TEMPLATES.findIndex((template) => template.slug === current.slug),
  );
  const { visible, begin } = useStyleSwitchFeedback();
  const [open, setOpen] = React.useState(false);
  const [highlight, setHighlight] = React.useState<number | null>(null);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    setHighlight(next ? currentIndex : null);
  };

  const themeOptions = React.useMemo(
    () => (["system", "light", "dark"] as const).map((value) => ({ value, label: t.themes[value] })),
    [t],
  );
  const motionOptions = React.useMemo(
    () => (["system", "full", "reduce"] as const).map((value) => ({ value, label: t.motions[value] })),
    [t],
  );

  const switchStyle = (template: (typeof STYLE_TEMPLATES)[number]) => {
    setOpen(false);
    if (template.slug === current.slug) return;
    const to = toStylePath(pathname, template);
    begin(to);
    const scrollY = window.scrollY;
    navigate(to, { preventScrollReset: true, state: { scrollY } });
  };

  return (
    <>
      <Popover
        alignX="end"
        open={open}
        onOpenChange={handleOpenChange}
        aria-label={t.trigger}
        title={t.trigger}
        data-pure-icon
        classNames={{
          trigger: cn(className, "size-control justify-center"),
          content: "w-64 max-h-[32rem] max-w-[calc(100vw_-_2rem)]",
        }}
        trigger={<SwatchBook className="size-4" aria-hidden />}
      >
        <div className="flex flex-col gap-4 p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="shrink-0 text-label control-label text-foreground">{t.theme}</span>
            <SegmentGroup
              aria-label={t.theme}
              className="min-w-0"
              value={theme}
              options={themeOptions}
              onValueChange={(next) => setTheme(next as ThemeMode)}
            />
          </div>

          <div className="flex items-center justify-between gap-1">
            <span className="shrink-0 text-label control-label text-foreground">{t.motion}</span>
            <SegmentGroup
              aria-label={t.motion}
              className="min-w-0"
              value={motion.mode}
              options={motionOptions}
              onValueChange={(next) => motion.setMode(next as MotionMode)}
            />
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="m-0 text-label control-label text-foreground">{t.styles}</h2>
            <ListBox
              bare
              width="xl"
              items={STYLE_TEMPLATES}
              getKey={(template) => template.slug}
              highlightIndex={highlight}
              onHighlightChange={setHighlight}
              onSelect={(template) => switchStyle(template)}
              className="max-h-56"
              renderItem={(template) => {
                const isCurrent = template.slug === current.slug;
                return (
                  <span className="flex w-full min-w-0 items-center gap-2">
                    <span className={cn("min-w-0 flex-1 truncate", isCurrent && "font-strong")}>
                      {template.name[lang]}
                    </span>
                    <StyleSwatch template={template} />
                    {template.editable && (
                      <StyleEditEntry lang={lang} label={t.editor} onDismiss={() => setOpen(false)} />
                    )}
                  </span>
                );
              }}
            />
          </section>
        </div>
      </Popover>
      <StyleSwitchOverlay lang={lang} visible={visible} />
    </>
  );
}
