import { Disclosure } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="grid w-full grid-cols-2 items-center gap-4 *:min-w-0">
      <Disclosure label="Expand" defaultOpen>
        Toggling the summary expands or collapses the panel natively; the body stays in the DOM.
        The two cells share the same content — only the direction prop differs.
      </Disclosure>
      <Disclosure direction="up" label="Expand" defaultOpen>
        Toggling the summary expands or collapses the panel natively; the body stays in the DOM.
        The two cells share the same content — only the direction prop differs.
      </Disclosure>
    </div>
  );
}
