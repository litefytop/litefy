"use client";

import { useState } from "react";
import { Steps } from "@/ui/skins";

export interface GuideStepItem {
  title: string;
  body?: string;
  command?: string;
}

export function GuideSteps({ items }: { items: GuideStepItem[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="not-typography card my-6 bg-card p-5 text-card-fg md:p-6">
      <Steps
        orientation="vertical"
        index={index}
        onChange={setIndex}
        classNames={{
          description: "block text-sm leading-6",
          marker: "data-[state=current]:bg-primary data-[state=current]:text-primary-fg",
        }}
        items={items.map((item) => ({
          title: item.title,
          description: (
            <span className="flex flex-col gap-2">
              {item.body ? <span className="text-sm leading-6 typo-secondary">{item.body}</span> : null}
              {item.command ? (
                <code className="block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground">
                  {item.command}
                </code>
              ) : null}
            </span>
          ),
        }))}
      />
    </div>
  );
}