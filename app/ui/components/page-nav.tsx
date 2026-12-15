"use client";

import * as React from "react";
import { ArrowLeftIcon } from "../icons/icon-arrow-left";
import { ArrowRightIcon } from "../icons/icon-arrow-right";

export type PageNavVariant = "button" | "text";

export interface PageNavItem {
  label: React.ReactNode;
  href: string;
  ariaLabel?: string;
}

export interface PageNavProps extends Omit<React.ComponentProps<"nav">, "className" | "children"> {
  /* 形态：button 页尾按钮（缺省），text 页内文字链接 */
  variant?: PageNavVariant;
  /* 按钮型：两侧相邻页，缺一侧不渲染该侧 */
  previous?: PageNavItem;
  next?: PageNavItem;
  /* 文字型：顺序链接清单，空清单整块不渲染 */
  items?: PageNavItem[];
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
    /* 文字型的链接锚点 */
    link?: string;
  };
  styles?: {
    previous?: React.CSSProperties;
    next?: React.CSSProperties;
    link?: React.CSSProperties;
  };
}

export function PageNav({
  variant = "button",
  previous,
  next,
  items,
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

  if (variant === "text") {
    if (!items || items.length === 0) return null;
    return (
      <nav {...props} className={className} style={style}>
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.ariaLabel}
            className={classNames?.link}
            style={styles?.link}
            onClick={navigateTo(item)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    );
  }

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
          {previousIcon ?? <ArrowLeftIcon aria-hidden className={classNames?.previousIcon} />}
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
          {nextIcon ?? <ArrowRightIcon aria-hidden className={classNames?.nextIcon} />}
        </a>
      ) : null}
    </nav>
  );
}
