"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure label="What is a disclosure?" className="mx-auto w-full">
      The root is a native details element — expanding, collapsing and the toggle event all come
      from the browser itself, with no JavaScript state involved.
    </Disclosure>
  );
}
