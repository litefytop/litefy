"use client";

import { useLocation } from "react-router";
import { findStyleTemplateByPath, schemeDir } from "@/lib/style-templates";

const ORIGIN = "https://litefy.top";

interface DesignDocsProps {
  className?: string;
}

export function DesignDocs({ className }: DesignDocsProps) {
  const { pathname } = useLocation();
  const scheme = schemeDir(findStyleTemplateByPath(pathname));
  const href = `${ORIGIN}/r/app/ui/schemes/${scheme}/design.md`;
  return (
    <p className={className}>
      <a href={href} target="_blank" rel="noreferrer">
        {href}
      </a>
    </p>
  );
}