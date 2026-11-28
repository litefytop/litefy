"use client";
import { Breadcrumb } from "@/ui/skins";

export default function BreadcrumbDataDemo() {
  return (
    <Breadcrumb
      items={[
        { label: "Home", href: "#" },
        { label: "Project", href: "#" },
        { label: "Current Page" },
      ]}
    />
  );
}
