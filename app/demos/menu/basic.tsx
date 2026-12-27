"use client";

import { type MenuConfig } from "@/ui";
import { Menu } from "@/ui/skins";

const items: MenuConfig[] = [
  {
    group: "Account",
    items: [
      { label: "Profile" },
      { label: "Preferences", children: [{ label: "Theme" }, { label: "Language" }] },
      { label: "Privacy", children: [{ label: "Blocked" }, { label: "Visibility" }] },
    ],
  },
  {
    group: "System",
    items: [{ label: "Notifications" }, { label: "Settings" }, { label: "Logout" }],
  },
];

export default function Demo() {
  return <Menu items={items} />;
}
