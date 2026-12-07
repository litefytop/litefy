"use client";
import { useState } from "react";
import { Button, Drawer } from "@/ui/skins";

export default function DrawerResizableDemo() {
  const [open, setOpen] = useState(false);
  const handleBackdropClick = () => {
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-3 items-center">
      <Button data-variant="outline" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        onBackdropClick={handleBackdropClick}
        placement="bottom"
        drag
      >
        <div className="flex flex-col gap-3 p-4">
          <h3>Bottom placement</h3>
          <p>Drag upward: expand, capped by max-height</p>
          <p>Drag downward: shrink, min 80px</p>
          <Button data-variant="outline" onClick={() => setOpen(false)}>Close</Button>
        </div>
      </Drawer>
    </div>
  );
}
