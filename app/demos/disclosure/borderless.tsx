import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure variant="borderless" label="Borderless" defaultOpen>
      The borderless variant is a plain left-aligned text trigger — no frame, no background,
      hover underline only.
    </Disclosure>
  );
}
