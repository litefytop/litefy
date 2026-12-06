"use client";

import * as React from "react";
import { useLocation, useNavigate } from "react-router";
import { Check, Settings } from "@/components/icons";
import { useMotionPreference, useTheme } from "@/ui/utils";
import type { MotionMode, ThemeMode } from "@/ui/utils";
import { useSiteSkin } from "./site-skin";
import { toSchemeHref } from "../lib/style-templates";
import type { MenuConfig, MenuItemConfig } from "@/ui";

const LABELS = {
  en: {
    trigger: "Appearance and motion",
    appearance: "Appearance",
    theme: "Theme",
    motion: "Motion",
    builder: "Theme editor",
    themes: { system: "System", light: "Light mode", dark: "Dark mode" } satisfies Record<ThemeMode, string>,
    motions: { system: "System", reduce: "Off", full: "On" } satisfies Record<MotionMode, string>,
  },
  zh: {
    trigger: "外观与动效",
    appearance: "外观",
    theme: "主题",
    motion: "动效",
    builder: "主题编辑器",
    themes: { system: "跟随系统", light: "浅色模式", dark: "深色模式" } satisfies Record<ThemeMode, string>,
    motions: { system: "跟随系统", reduce: "关闭", full: "开启" } satisfies Record<MotionMode, string>,
  },
} as const;

type Lang = keyof typeof LABELS;

function choiceItems<T extends string>(
  value: T,
  options: { value: T; label: string }[],
  onPick: (value: T) => void,
): MenuItemConfig[] {
  return options.map((option) => {
    const current = option.value === value;
    return {
      label: (
        <span className="flex items-center gap-2">
          {option.label}
          {current && <Check className="size-4" aria-hidden />}
        </span>
      ),
      className: current ? "font-strong" : undefined,
      onClick: current ? undefined : () => onPick(option.value),
    };
  });
}

export function AppearancePanel({
  lang = "en",
  className,
}: {
  lang?: Lang;
  className?: string;
}) {
  const { DropdownMenu } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const t = LABELS[lang] ?? LABELS.en;
  const { theme, setTheme } = useTheme();
  const motion = useMotionPreference();

  const themeOptions = React.useMemo(
    () => (["system", "light", "dark"] as const).map((value) => ({ value, label: t.themes[value] })),
    [t],
  );
  const motionOptions = React.useMemo(
    () => (["system", "full", "reduce"] as const).map((value) => ({ value, label: t.motions[value] })),
    [t],
  );

  const items = React.useMemo<MenuConfig[]>(
    () => [
      { group: t.theme, items: choiceItems(theme, themeOptions, setTheme) },
      { group: t.motion, items: choiceItems(motion.mode, motionOptions, motion.setMode) },
      {
        group: t.appearance,
        items: [
          {
            label: t.builder,
            onClick: () => navigate(toSchemeHref(pathname, `/${lang}/tools/appearance`)),
          },
        ],
      },
    ],
    [t, theme, themeOptions, setTheme, motion.mode, motionOptions, motion.setMode, navigate, pathname, lang],
  );

  return (
    <DropdownMenu
      alignX="end"
      aria-label={t.trigger}
      title={t.trigger}
      data-pure-icon
      className={`${className} size-control justify-center`}
      trigger={<Settings className="size-4" aria-hidden />}
      items={items}
    />
  );
}
