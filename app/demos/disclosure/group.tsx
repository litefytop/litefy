"use client";

import { DisclosureGroup } from "@/ui/skins";

const items = [
  {
    itemKey: "native",
    label: "What does the group render?",
    panel: (
      <p>
        Each item is a native details element sharing one container; expanding, collapsing and the
        toggle event come from the browser itself.
      </p>
    ),
  },
  {
    itemKey: "controlled",
    label: "Does it need controlled state?",
    panel: (
      <p>
        No. The open state lives in the DOM; subscribe through <code>onOpenChange</code> when you
        need to react to changes.
      </p>
    ),
  },
  {
    itemKey: "initial",
    label: "How do I open items initially?",
    panel: (
      <p>
        Pass the item keys through <code>defaultActiveKeys</code>, or set <code>defaultOpen</code>{" "}
        on a single item.
      </p>
    ),
  },
];

export default function Demo() {
  return <DisclosureGroup items={items} defaultActiveKeys={["native"]} className="mx-auto w-full" />;
}
