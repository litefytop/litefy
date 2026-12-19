"use client";

import * as React from "react";
import { FileCode, FolderOpen, Hash } from "@/components/icons";
import { type TreeListConfig } from "@/ui";
import { TreeList } from "@/ui/skins";

const items: TreeListConfig[] = [
  { label: "Overview", value: "overview", icon: <Hash /> },
  {
    label: "Workspace",
    value: "workspace",
    icon: <FolderOpen />,
    children: [
      { label: "Projects", value: "projects", icon: <FolderOpen />, badge: <span className="chip bg-background text-foreground">6</span> },
      { label: "Members", value: "members", icon: <FileCode /> },
      { label: "Billing", value: "billing", icon: <FileCode /> },
    ],
  },
  {
    label: "Settings",
    value: "settings",
    icon: <FolderOpen />,
    children: [
      { label: "Profile", value: "profile", icon: <FileCode /> },
      { label: "Notifications", value: "notifications", icon: <FileCode /> },
    ],
  },
];

export default function Demo() {
  const [current, setCurrent] = React.useState("overview");
  return (
    <div className="w-full items-center p-2">
      <div className="w-64 rounded-lg border-frame border-border bg-muted p-2 text-muted-fg">
        <TreeList
          items={items}
          value={current}
          onValueChange={setCurrent}
          aria-label="Workspace navigation"
        />
      </div>
    </div>
  );
}