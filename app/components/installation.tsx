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

  const addCommand = `litefy@latest add ${name}`;

  const stageClass = "flex aspect-[4/3] w-full flex-col overflow-hidden";

  const items: TabsOptionConfig[] = [
    {
      value: "cli",
      label: "CLI",
      content: (
        <div className={stageClass}>
          <PackageManagerTabs command={addCommand} />
        </div>
      ),
    },
    {
      value: "preview",
      label: LABELS[zh ? "zh" : "en"].preview,
      content: (
        <div className={stageClass}>
          <Source name={name} className="min-h-0 flex-1 h-auto max-h-none" />
        </div>
      ),
    },
  ];

  return (
    <Tabs
      {...labelsOf("tabsScroll", zh ? "zh" : "en")}
      options={items}
      className="flex w-full flex-col-reverse overflow-hidden rounded-xl border"
      panelClassName="min-h-0 overflow-hidden"
      classNames={{ scroller: "justify-center" }}
    />
  );
}
