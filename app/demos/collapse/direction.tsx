import { Collapse } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="grid w-full grid-cols-2 items-center gap-4 *:min-w-0">
      <Collapse label="Expand" defaultOpen>
        Toggling the trigger expands or collapses the panel; the body stays mounted and animates
        on open. The two cells share the same content — only the direction prop differs.
      </Collapse>
      <Collapse direction="up" label="Expand" defaultOpen>
        Toggling the trigger expands or collapses the panel; the body stays mounted and animates
        on open. The two cells share the same content — only the direction prop differs.
      </Collapse>
    </div>
  );
}
