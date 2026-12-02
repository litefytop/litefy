"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure variant="card" label="What is a card disclosure?">
      The root is a native details element — expanding, collapsing and the toggle event all
      come from the browser itself, with no JavaScript state involved.
    </Disclosure>
  );
}
