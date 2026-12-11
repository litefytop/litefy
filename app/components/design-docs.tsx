"use client";

import { useLocation } from "react-router";
import { CodeSource, UI_ROOT } from "./source";
import { findStyleTemplateByPath, schemeDir } from "@/lib/style-templates";

interface DesignDocsProps {
  className?: string;
}

/* 当前车道只展示自己那份 design.md，代码块直出（blueprint: site/widgets/design-docs.md） */
export function DesignDocs({ className }: DesignDocsProps) {
  const tpl = findStyleTemplateByPath(useLocation().pathname);
  return <CodeSource path={`${UI_ROOT}schemes/${schemeDir(tpl)}/design.md`} className={className} />;
}
