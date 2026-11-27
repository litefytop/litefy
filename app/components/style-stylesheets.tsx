import { useLocation } from "react-router";
import { findStyleTemplateByPath } from "@/lib/style-templates";
import { CodeSource, UI_ROOT } from "./source";

interface StyleStylesheetsProps {
  className?: string;
}

/* 当前车道只展示自己那份 index.css；单文件直接态免选择、无高度抖动（blueprint: content/guide.md §4 · site/widgets/source.md） */
export function StyleStylesheets({ className }: StyleStylesheetsProps) {
  const tpl = findStyleTemplateByPath(useLocation().pathname);
  return (
    <CodeSource
      className={className}
      path={`${UI_ROOT}schemes/${tpl.slug}/index.css`}
    />
  );
}
