"use client";

import { DropdownMenu, type MenuConfig } from "@/ui/skins";
import { LogOut, Settings, UserRound } from "@/components/icons";

const items: MenuConfig[] = [
  {
    group: "Account",
    items: [
      { label: "Profile", icon: <UserRound /> },
      { label: "Preferences", icon: <Settings />, shortcut: "⌘,", children: [{ label: "Theme" }, { label: "Language" }] },
    ],
  },
  {
    group: "System",
    items: [{ label: "Notifications" }, { label: "Settings" }],
  },
  {
    items: [{ label: "Logout", icon: <LogOut />, destructive: true }],
  },
];

export default function Demo() {
  return <DropdownMenu trigger="Open Menu" items={items} />;
}
