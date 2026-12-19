"use client";

import { useState } from "react";
import { Button, ConversationItem } from "@/ui/skins";
import { MoreHorizontalIcon } from "@/ui/icons/icon-more-horizontal";

const ITEMS = [
  {
    id: "untitled",
    title: "Untitled conversation",
    time: "Jul 15",
    description: "Sure — I can open a PR that switches the landing page to the new grid.",
  },
  {
    id: "onboarding",
    title: "Onboarding checklist",
    time: "Jul 12",
    description: "Draft the welcome email and the first-run tour copy for the workspace.",
  },
  {
    id: "release-notes",
    title: "Release notes for 0.18",
    time: "Jul 9",
    description: "Summarize the prompt bar, waveform and the new date time picker.",
  },
];

export default function Demo() {
  const [current, setCurrent] = useState("untitled");
  return (
    <ul className="mx-auto flex w-full max-w-sm flex-col gap-y-1">
      {ITEMS.map((item) => (
        <ConversationItem
          key={item.id}
          title={item.title}
          time={item.time}
          description={item.description}
          current={current === item.id}
          onSelect={() => setCurrent(item.id)}
          action={
            <Button
              data-variant="text"
              aria-label={`More actions for ${item.title}`}
              icon={<MoreHorizontalIcon aria-hidden />}
            />
          }
        />
      ))}
    </ul>
  );
}