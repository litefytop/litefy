import { Collapse } from "@/ui/skins";

export default function Demo() {
  return (
    <Collapse variant="borderless" label="Borderless" defaultOpen>
      The borderless variant drops the frame, background and shadow; the trigger row and body
      stay in place without card chrome.
    </Collapse>
  );
}
