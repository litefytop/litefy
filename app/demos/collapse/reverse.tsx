import { Collapse } from "@/ui/skins";

export default function Demo() {
  return (
    <Collapse reverse label="Reverse" defaultOpen>
      The panel opens above the trigger, so the trigger sits at the bottom while the content is expanded.
    </Collapse>
  );
}