import { useLocation } from "react-router";
import { findStyleTemplateByPath, schemeDir } from "@/lib/style-templates";
import { FileSource, UI_ROOT } from "./source";

interface StyleStylesheetsProps {
  className?: string;
}

/* 共享基底 + 当前车道瘦方案文件一起展示：两文件都读得到，列表态让开发者看清边界（blueprint: ui/schemes/base.md） */
export function StyleStylesheets({ className }: StyleStylesheetsProps) {
  const tpl = findStyleTemplateByPath(useLocation().pathname);
  return (
    <FileSource
      className={className}
      paths={[`${UI_ROOT}schemes/base.css`, `${UI_ROOT}schemes/${schemeDir(tpl)}/index.css`]}
    />
  );
}
