"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure variant="native" label="Disabled native disclosure" disabled open className="mx-auto w-full">
      This panel stays open while its trigger is disabled; the content area remains interactive.
    </Disclosure>
  );
}
