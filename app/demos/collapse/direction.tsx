import { Collapse } from "@/ui/skins";

export default function Demo() {
  return (
    <Collapse direction="up" label="Expand" defaultOpen>
      Toggling the trigger expands or collapses the panel; the body stays mounted and animates
      on open.
    </Collapse>
  );
}
