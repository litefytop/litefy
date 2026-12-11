"use client";

import * as React from "react";
import { ArrowLeft } from "./icon-arrow-left";
import { ArrowRight } from "./icon-arrow-right";

export interface PageNavItem {
  label: React.ReactNode;
  href: string;
  ariaLabel?: string;
}

export interface PageNavProps extends Omit<React.ComponentProps<"nav">, "className" | "children"> {
  previous?: PageNavItem;
  next?: PageNavItem;
  onNavigate?: (href: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
  previousIcon?: React.ReactNode;
  nextIcon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  classNames?: {
    previous?: string;
    next?: string;
    label?: string;
    previousIcon?: string;
    nextIcon?: string;
  };
  styles?: {
    previous?: React.CSSProperties;
    next?: React.CSSProperties;
  };
}

export function PageNav({
  previous,
  next,
  onNavigate,
  previousIcon,
  nextIcon,
  className,
  style,
  classNames,
  styles,
  ...props
}: PageNavProps) {
  const navigateTo = (item: PageNavItem) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onNavigate(item.href, event);
  };

  return (
    <nav {...props} className={className} style={style}>
      {previous ? (
        <a
          href={previous.href}
          aria-label={previous.ariaLabel}
          className={classNames?.previous}
          style={styles?.previous}
          onClick={navigateTo(previous)}
        >
          {previousIcon ?? <ArrowLeft aria-hidden className={classNames?.previousIcon} />}
          <span className={classNames?.label}>{previous.label}</span>
        </a>
      ) : null}
      {next ? (
        <a
          href={next.href}
          aria-label={next.ariaLabel}
          className={classNames?.next}
          style={styles?.next}
          onClick={navigateTo(next)}
        >
          <span className={classNames?.label}>{next.label}</span>
          {nextIcon ?? <ArrowRight aria-hidden className={classNames?.nextIcon} />}
        </a>
      ) : null}
    </nav>
  );
}
