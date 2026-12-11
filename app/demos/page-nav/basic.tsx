"use client";
import { PageNav } from "@/ui/skins";

export default function Demo() {
  return (
    <PageNav
      aria-label="Page navigation"
      previous={{ label: "Button", href: "#button", ariaLabel: "Previous: Button" }}
      next={{ label: "Pagination", href: "#pagination", ariaLabel: "Next: Pagination" }}
    />
  );
}
