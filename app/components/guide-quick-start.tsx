"use client";

import { useState } from "react";
import { Steps } from "@/ui/skins";
import { PackageManagerCard } from "./package-manager-card";

export interface GuideQuickStartStep {
  title: string;
  body?: string;
}

export interface GuideQuickStartProps {
  command: string;
  eyebrow?: string;
  snippet?: string;
  note?: string;
  steps: GuideQuickStartStep[];
}

export function GuideQuickStart({
  command,
  eyebrow = "QUICK START",
  snippet,
  note,
  steps,
}: GuideQuickStartProps) {
  const [index, setIndex] = useState(0);

  return (
    <div className="not-typography my-6 flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <p className="m-0 typo-overline text-primary-independent">{eyebrow}</p>
        <PackageManagerCard command={command} className="my-0" />
        {snippet ? (
          <code className="block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground">
            {snippet}
          </code>
        ) : null}
        {note ? <p className="m-0 text-sm leading-6 typo-secondary">{note}</p> : null}
      </div>
      <Steps
        orientation="vertical"
        index={index}
        onChange={setIndex}
        classNames={{
          description: "block text-sm leading-6",
          marker: "data-[state=current]:bg-primary data-[state=current]:text-primary-fg",
        }}
        items={steps.map((item) => ({ title: item.title, description: item.body }))}
      />
    </div>
  );
}