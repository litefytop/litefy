"use client";

import { useContextMenuTrigger, ContextMenuHost, type MenuConfig } from "@/ui/skins";

const items: MenuConfig[] = [
  {
    group: "Canvas",
    items: [{ label: "Copy" }, { label: "Paste" }, { label: "Duplicate" }],
  },
  {
    group: "View",
    items: [{ label: "Zoom In" }, { label: "Zoom Out" }, { label: "Reset View" }],
  },
];

export default function Demo() {
  const trigger = useContextMenuTrigger({ items });
  return (
    <>
      <ContextMenuHost />
      <div
        {...trigger}
        className="card bg-card text-card-foreground flex h-40 flex-col items-center justify-center p-6 text-center text-foreground"
        style={trigger.style}
      >
        Right-click or long-press anywhere in this area
      </div>
    </>
  );
}
