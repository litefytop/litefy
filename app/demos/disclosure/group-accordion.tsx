"use client";

import { DisclosureGroup } from "@/ui/skins";

const items = [
  {
    itemKey: "exclusive",
    label: "What does accordion mode do?",
    panel: (
      <p>
        The group renders a native <code>name</code> on every item: opening one closes the others,
        handled entirely by the browser (Chrome 126+, Safari 17.2+, Firefox 130+).
      </p>
    ),
  },
  {
    itemKey: "all-closed",
    label: "Can everything be closed?",
    panel: (
      <p>
        Yes. Clicking an expanded item collapses it, so the group may end up with every panel
        closed.
      </p>
    ),
  },
  {
    itemKey: "fallback",
    label: "What about older browsers?",
    panel: <p>They keep the items as independent panels — the group degrades gracefully.</p>,
  },
];

export default function Demo() {
  return (
    <DisclosureGroup
      accordion
      items={items}
      defaultActiveKeys={["exclusive"]}
      className="mx-auto w-full"
    />
  );
}
