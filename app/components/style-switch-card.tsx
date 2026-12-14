"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Palette } from "@/components/icons";
import { Pager } from "@/ui/components";
import { useMotionPreference } from "../ui/utils/use-motion-preference";
import { STYLE_THUMBS } from "../lib/style-thumbs";
import { editorHref, STYLE_TEMPLATES } from "../lib/style-templates";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: {
    title: "Preset styles",
    open: "Open this style's home",
    customize: "Customize the default style",
    prev: "Previous style",
    next: "Next style",
  },
  zh: {
    title: "预设风格",
    open: "打开该风格首页",
    customize: "定制默认风格",
    prev: "上一套风格",
    next: "下一套风格",
  },
} as const;

const AUTOPLAY_MS = 6000;

/* The default lane has no showcase of its own, so discovery lands here as a
   gallery of the preset lanes' own home shots — not a list (the set is meant to
   grow) and not a prompt (user-set 2026-12-06). It advances on its own, and any
   pointer or focus holds it. */
export function StyleSwitchCard({ lang = "en" }: { lang?: "zh" | "en" }) {
  const { Button, Image, buttonVariants, cn } = useSiteSkin();
  const motion = useMotionPreference();
  const t = LABELS[lang] ?? LABELS.en;
  const presets = STYLE_TEMPLATES.filter((template) => !template.editable);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const step = (delta: number) => setIndex((prev) => (prev + delta + presets.length) % presets.length);

  useEffect(() => {
    if (held || motion.reduced || presets.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % presets.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [held, motion.reduced, presets.length]);

  return (
    <div className="card bg-card text-card-fg max-w-none"><div className="flex flex-col gap-3 p-6">
      <h2 className="m-0 text-base font-medium">{t.title}</h2>

      <div
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocusCapture={() => setHeld(true)}
        onBlurCapture={() => setHeld(false)}
      >
        <Pager
          index={index}
          onChange={setIndex}
          loop
          aria-roledescription="carousel"
          style={{ aspectRatio: "2 / 1" }}
        >
          {presets.map((template) => (
            <Link
              key={template.slug}
              to={`${template.pathPrefix}/${lang}`}
              aria-label={`${template.name[lang]} — ${t.open}`}
              title={t.open}
              className="group relative block h-full"
            >
              <Image
                src={STYLE_THUMBS[template.slug]}
                alt={`${template.name[lang]} ${t.title}`}
                className="h-full w-full rounded-md"
              />
              <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2">
                <span className="border-hair border-border bg-background px-2 py-0.5 text-xs font-medium text-foreground">
                  {template.name[lang]}
                </span>
                <ArrowUpRight className="size-5 bg-background p-0.5 text-foreground group-hover:text-primary-independent" aria-hidden />
              </span>
            </Link>
          ))}
        </Pager>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          data-variant="text"
          aria-label={t.prev}
          onClick={() => step(-1)}
          className={cn(buttonVariants.text, "pure-icon", "size-control")}
        >
          <ArrowLeft aria-hidden />
        </Button>
        <span className="text-xs tabular-nums typo-secondary" aria-live="polite">
          {index + 1} / {presets.length}
        </span>
        <Button
          type="button"
          data-variant="text"
          aria-label={t.next}
          onClick={() => step(1)}
          className={cn(buttonVariants.text, "pure-icon", "size-control")}
        >
          <ArrowRight aria-hidden />
        </Button>
      </div>

      <Link
        to={editorHref(lang)}
        className="flex items-center gap-2 text-sm font-medium text-primary-independent hover:underline underline-offset-4"
      >
        <Palette className="size-4" aria-hidden />
        {t.customize}
      </Link>
    </div></div>
  );
}
