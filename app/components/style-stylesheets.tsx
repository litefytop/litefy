import { useLocation } from "react-router";
import { CodeSource, UI_ROOT } from "./source";
import { findStyleTemplateByPath, schemeDir } from "@/lib/style-templates";

interface StyleStylesheetsProps {
  className?: string;
}

/* 共享基底 + 当前车道瘦方案文件两块直出代码（blueprint: site/widgets/source.md） */
export function StyleStylesheets({ className }: StyleStylesheetsProps) {
  const tpl = findStyleTemplateByPath(useLocation().pathname);
  return (
    <div className={className}>
      <CodeSource path={`${UI_ROOT}schemes/base.css`} className="mb-4" />
      <CodeSource path={`${UI_ROOT}schemes/${schemeDir(tpl)}/index.css`} />
    </div>
  );
}
