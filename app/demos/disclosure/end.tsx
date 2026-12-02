"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure label="More options" triggerPlacement="end" defaultOpen>
      <p>The reverse disclosure renders its content above the trigger.</p>
      <p>Expanding keeps the trigger at the bottom, so newly revealed content is visible right away.</p>
    </Disclosure>
  );
}
