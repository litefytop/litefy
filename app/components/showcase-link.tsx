"use client";

import { Link, useLocation } from "react-router";
import { findStyleTemplateByPath, stripSchemePrefix } from "@/lib/style-templates";

/* showcase 入口只链接当前车道：按路由取方案拼 showcase 地址（blueprint: content/guide.md §4） */
export function ShowcaseLink() {
  const { pathname } = useLocation();
  const tpl = findStyleTemplateByPath(pathname);
  const zh = stripSchemePrefix(pathname).startsWith("/zh");
  const href = `${tpl.pathPrefix}/${zh ? "zh" : "en"}/showcase/${tpl.slug}`;

  return (
    <Link
      to={href}
      className="text-primary underline underline-offset-[0.1em]"
    >
      {zh ? `${tpl.name.zh} showcase` : `the ${tpl.name.en} showcase`}
    </Link>
  );
}
