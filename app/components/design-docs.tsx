"use client";

import { useLocation } from "react-router";
import { FileText } from "@/components/icons";
import { useSiteSkin } from "./site-skin";
import { findStyleTemplateByPath, stripSchemePrefix } from "@/lib/style-templates";

/* 当前车道只展示自己那份 design.md；车道与语言都取自路由前缀（blueprint: content/guide.md §4） */
export function DesignDocs() {
  const { cn } = useSiteSkin();
  const { pathname } = useLocation();
  const tpl = findStyleTemplateByPath(pathname);
  const zh = stripSchemePrefix(pathname).startsWith("/zh");
  const href = `https://cdn.jsdelivr.net/gh/litefytop/litefy@main/app/ui/schemes/${tpl.slug}/design.md`;

  return (
    <ul className={cn("not-typography flex flex-col gap-2 not-prose")}>
      <li className="flex flex-wrap items-center gap-2 text-sm">
        <FileText className="size-4 shrink-0 text-foreground" aria-hidden />
        <span className="font-medium">{zh ? tpl.name.zh : tpl.name.en}</span>
        <span className="text-foreground">{zh ? tpl.desc.zh : tpl.desc.en}</span>
        <span className="flex items-center gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-[0.1em]"
          >
            {zh ? "预览" : "Preview"}
          </a>
          <a href={href} download className="text-primary underline underline-offset-[0.1em]">
            {zh ? "下载" : "Download"}
          </a>
        </span>
      </li>
    </ul>
  );
}
