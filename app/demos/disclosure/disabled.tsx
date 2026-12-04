"use client";

import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure label="Disabled disclosure" disabled defaultOpen className="mx-auto w-full">
      This disclosure stays open while its trigger is disabled; the content area remains
      interactive.
    </Disclosure>
  );
}
