"use client";

import { Link, type LinkProps } from "react-router";
import { useSiteSkin } from "./site-skin";

/* 可点卡链接：card 卡框 + card-button 交互态 + 配色两件（ui/schemes/card.md） */
export function CardLink({ className, children, ...props }: LinkProps) {
  const { cn } = useSiteSkin();
  return (
    <Link {...props} className={cn("card card-button bg-card text-card-foreground p-6", className)}>
      {children}
    </Link>
  );
}
