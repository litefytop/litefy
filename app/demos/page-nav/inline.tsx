"use client";
import { PageNav } from "@/ui/skins";

export default function Demo() {
  return (
    <PageNav
      variant="text"
      aria-label="In-page navigation"
      className="justify-center"
      items={[
        { label: "Headless", href: "#headless" },
        { label: "Styles", href: "#styles" },
        { label: "Installation", href: "#installation" },
      ]}
    />
  );
}
