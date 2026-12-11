"use client";

import * as React from "react";
import { useLocation } from "react-router";
import { type TabsOptionConfig } from "@/ui";
import { stripSchemePrefix } from "@/lib/style-templates";
import { labelsOf } from "@/lib/shared";
import { useSiteSkin } from "./site-skin";
import { PackageManagerTabs } from "./package-manager-tabs";
import { Source } from "./source";

export interface InstallationProps {
  name: string;
}

const LABELS = {
  en: { preview: "Preview" },
  zh: { preview: "预览" },
} as const;

export function Installation({ name }: InstallationProps) {
  const { Tabs } = useSiteSkin();
  const { pathname } = useLocation();
  const zh = stripSchemePrefix(pathname).startsWith("/zh");

  // Scheme and icon library are picked at `litefy init` and live in the user's
  // litefy.json — the install command carries no flags (distribution/cli.md).
  const addCommand = `litefy@latest add ${name}`;

  const items: TabsOptionConfig[] = [
    {
      value: "cli",
      label: "CLI",
      content: <PackageManagerTabs command={addCommand} />,
    },
    {
      value: "preview",
      // Manual installation no longer exists: this tab is source preview only.
      label: LABELS[zh ? "zh" : "en"].preview,
      content: <Source name={name} className="min-h-0 flex-1 h-auto max-h-none" />,
    },
  ];

  return (
    <Tabs
      {...labelsOf("tabsScroll", zh ? "zh" : "en")}
      options={items}
      className="flex flex-col aspect-square md:aspect-video overflow-hidden rounded-xl border"
      panelClassName="flex min-h-0 flex-1 flex-col overflow-hidden"
      classNames={{ scroller: "justify-center", content: "p-0 rounded-none" }}
    />
  );
}
