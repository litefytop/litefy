"use client";

import { useState } from "react";
import { CollapseGroup } from "@/ui/skins";

const items = [
  {
    itemKey: "item-1",
    label: "Accordion mode",
    panel: (
      <p>
        With <code>accordion</code>, opening a panel closes the previously opened one. Clicking an
        expanded panel collapses it, so the group may end up with everything closed.
      </p>
    ),
  },
  {
    itemKey: "item-2",
    label: "Controlled key",
    panel: (
      <p>
        In accordion mode <code>activeKeys</code> is a single <code>string</code> and the change
        callback receives <code>undefined</code> when every panel is closed.
      </p>
    ),
  },
  {
    itemKey: "item-3",
    label: "Shared styling still applies",
    panel: (
      <p>
        <code>common</code>, <code>direction</code> and <code>disabled</code> work the same as in
        the multiple mode.
      </p>
    ),
  },
];

export default function Demo() {
  const [value, setValue] = useState<string | undefined>("item-1");

  return (
    <CollapseGroup
      accordion
      activeKeys={value}
      onKeyChange={setValue}
      items={items}
      className="mx-auto w-full"
    />
  );
}
