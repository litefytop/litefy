"use client";

import * as React from "react";
import { FileCode, FolderOpen, Hash } from "@/components/icons";
import { type TreeListConfig } from "@/ui";
import { TreeList } from "@/ui/skins";

const items: TreeListConfig[] = [
  { type: "separator", label: "Sources" },
  {
    label: "src",
    value: "src",
    icon: <FolderOpen />,
    children: [
      {
        label: "components",
        value: "src/components",
        icon: <FolderOpen />,
        children: [
          { label: "Button.tsx", value: "src/components/button", icon: <FileCode />, href: "#src/components/button" },
          { label: "Input.tsx", value: "src/components/input", icon: <FileCode />, href: "#src/components/input" },
          { label: "Select.tsx", value: "src/components/select", icon: <FileCode />, href: "#src/components/select" },
        ],
      },
      {
        label: "hooks",
        value: "src/hooks",
        icon: <FolderOpen />,
        children: [{ label: "use-theme.ts", value: "src/hooks/use-theme", icon: <FileCode />, href: "#src/hooks/use-theme" }],
      },
      { label: "index.ts", value: "src/index", icon: <FileCode /> },
    ],
  },
  { type: "separator", label: "Assets" },
  {
    label: "public",
    value: "public",
    icon: <FolderOpen />,
    children: [{ label: "favicon.svg", value: "public/favicon", icon: <Hash />, href: "#public/favicon" }],
  },
  { label: "package.json", value: "package", icon: <Hash />, href: "#package" },
];

export default function TreeListBasicDemo() {
  const [current, setCurrent] = React.useState("src/components/button");
  return (
    <div className="w-full items-center p-2">
      <TreeList
        items={items}
        value={current}
        onValueChange={setCurrent}
        navigate={(href) => setCurrent(href.replace(/^#/u, ""))}
      />
    </div>
  );
}