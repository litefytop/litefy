"use client";

import * as React from "react";
import { FileCode, FolderOpen } from "@/components/icons";
import { type TreeListConfig } from "@/ui";
import { TreeList } from "@/ui/skins";

const items: TreeListConfig[] = [
  {
    label: "src",
    value: "src",
    disabled: true,
    icon: <FolderOpen />,
    children: [
      { label: "Button.tsx", value: "src/button", icon: <FileCode />, disabled: true },
      { label: "legacy.tsx", value: "src/legacy", icon: <FileCode />, disabled: true },
      { label: "index.ts", value: "src/index", icon: <FileCode />, disabled: true },
    ],
  },
  { label: "package.json", value: "package", icon: <FileCode />, disabled: true },
];

export default function Demo() {
  const [current, setCurrent] = React.useState("src/button");
  return (
    <div className="w-full items-center p-2">
      <TreeList items={items} value={current} onValueChange={setCurrent} />
    </div>
  );
}