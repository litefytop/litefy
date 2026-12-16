"use client";
import * as React from "react";
import { Command } from "@/ui/skins";
import {
  FilePlus,
  FolderPlus,
  House,
  Search,
  Settings,
  UserRound,
} from "@/components/icons";

const items = [
  {
    group: "Create",
    items: [
      {
        label: "Create file",
        description: "New blank file in the workspace",
        value: "new-file",
        icon: <FilePlus />,
        shortcut: "⌘N",
      },
      {
        label: "Create folder",
        description: "Organize files into a new folder",
        value: "new-folder",
        icon: <FolderPlus />,
        shortcut: "⇧⌘N",
      },
    ],
  },
  {
    group: "Navigate",
    items: [
      { label: "Go home", value: "home", icon: <House /> },
      {
        label: "Open settings",
        description: "Theme, language and account",
        value: "settings",
        icon: <Settings />,
        shortcut: "⌘,",
        keywords: ["preferences"],
      },
      { label: "View profile", meta: "2h ago", value: "profile", icon: <UserRound /> },
    ],
  },
];

export default function Demo() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Command
      trigger={
        <>
          <Search />
          Search commands…
          <kbd className="kbd pointer-coarse:hidden max-sm:hidden">⌘K</kbd>
        </>
      }
      items={items}
      open={open}
      onOpenChange={setOpen}
      placeholder="Type a command or search…"
    />
  );
}
