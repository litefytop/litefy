"use client";

import { Command } from "@/ui/skins";
import { House, Settings, UserRound } from "@/components/icons";

const items = [
  { label: "Go home", value: "home", icon: <House /> },
  { label: "Open settings", value: "settings", icon: <Settings />, shortcut: "⌘," },
  { label: "View profile", value: "profile", icon: <UserRound /> },
];

export default function Demo() {
  return (
    <Command
      trigger={<>Commands…<kbd className="kbd pointer-coarse:hidden max-sm:hidden">⌘K</kbd></>}
      items={items}
      placeholder="Type a command or search…"
      disabled
    />
  );
}
