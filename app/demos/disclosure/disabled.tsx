"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure label="Disabled" disabled>
      The trigger no longer toggles and the content keeps its current state.
    </Disclosure>
  );
}
