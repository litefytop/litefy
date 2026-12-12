"use client";

import * as React from "react";
import { useMotionPreference } from "@/ui/utils";
import { ChevronUp } from "./icons";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: "Back to top",
  zh: "回到顶部",
} as const;

export function ShowcaseBackToTop({ lang }: { lang: "zh" | "en" }) {
  const { Button } = useSiteSkin();
  const { reduced } = useMotionPreference();
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!shown) return null;
  const label = LABELS[lang];

  return (
    <Button
      type="button"
      data-variant="outline"
      aria-label={label}
      title={label}
      icon={<ChevronUp className="size-4" aria-hidden />}
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
      className="fixed end-4 bottom-4 z-40 shadow-elevated md:end-6 md:bottom-6"
    />
  );
}
