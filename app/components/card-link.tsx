"use client";

import { Link, type LinkProps } from "react-router";
import { useSiteSkin } from "./site-skin";

export function CardLink({ className, children, ...props }: LinkProps) {
  const { cn } = useSiteSkin();
  return (
    <Link {...props} className={cn("card card-button bg-card text-card-fg p-6", className)}>
      {children}
    </Link>
  );
}
