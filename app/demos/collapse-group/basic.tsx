"use client";

import { CollapseGroup } from "@/ui/skins";

const items = [
  {
    itemKey: "item-1",
    label: "Multiple by default",
    panel: (
      <p>
        Every item expands independently by default. Add the <code>accordion</code> prop to switch
        to exclusive mode where at most one panel stays open at a time.
      </p>
    ),
  },
  {
    itemKey: "item-2",
    label: "Global Quick Styling",
    panel: (
      <p>
        Use <code>common.classNames</code> to set shared styles for all items. You can customize
        the root wrapper, trigger button and content panel in one place, instead of configuring
        className for every single item separately.
      </p>
    ),
  },
  {
    itemKey: "item-3",
    label: "Global Custom Icon",
    panel: (
      <p>
        The <code>common.icon</code> prop provides a global icon configuration. It accepts static
        ReactNode or a render function receiving the <code>open</code> state.
      </p>
    ),
  },
  {
    itemKey: "item-4",
    label: "Data-driven API",
    panel: (
      <p>
        This component adopts a pure data-driven pattern. All items are configured via the items
        array, keeping a single consistent paradigm across the group.
      </p>
    ),
  },
];

export default function Demo() {
  return (
    <CollapseGroup defaultActiveKeys={["item-1"]} items={items} className="mx-auto w-full" />
  );
}
