import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <Disclosure direction="up" label="Expand" defaultOpen>
      Toggling the summary expands or collapses the panel natively; the body stays in the DOM.
    </Disclosure>
  );
}
