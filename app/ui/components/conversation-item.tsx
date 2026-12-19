"use client";
import * as React from "react";

export interface ConversationItemClassNames {
  root?: string;
  trigger?: string;
  header?: string;
  title?: string;
  time?: string;
  description?: string;
  action?: string;
}

export interface ConversationItemStyles {
  root?: React.CSSProperties;
  trigger?: React.CSSProperties;
  header?: React.CSSProperties;
  title?: React.CSSProperties;
  time?: React.CSSProperties;
  description?: React.CSSProperties;
  action?: React.CSSProperties;
}

export interface ConversationItemProps
  extends Omit<React.ComponentProps<"li">, "className" | "title" | "onSelect"> {
  title: React.ReactNode;
  time?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  className?: string;
  classNames?: ConversationItemClassNames;
  styles?: ConversationItemStyles;
}

export function ConversationItem({
  title,
  time,
  description,
  action,
  current = false,
  disabled = false,
  onSelect,
  className,
  classNames,
  styles,
  style,
  ...props
}: ConversationItemProps) {
  const hasTime = time !== null && time !== undefined;
  const hasDescription = description !== null && description !== undefined;
  const hasAction = action !== null && action !== undefined;
  const rootClass = [classNames?.root, className].filter(Boolean).join(" ") || undefined;
  return (
    <li
      {...props}
      data-current={current}
      data-disabled={disabled ? "true" : undefined}
      className={rootClass}
      style={{ ...styles?.root, ...style }}
    >
      <button
        type="button"
        className={classNames?.trigger}
        style={styles?.trigger}
        disabled={disabled}
        data-current={current}
        aria-current={current ? "true" : undefined}
        onClick={onSelect}
      >
        <span className={classNames?.header} style={styles?.header}>
          <span className={classNames?.title} style={styles?.title}>
            {title}
          </span>
          {hasTime && (
            <span className={classNames?.time} style={styles?.time}>
              {time}
            </span>
          )}
        </span>
        {hasDescription && (
          <span className={classNames?.description} style={styles?.description}>
            {description}
          </span>
        )}
      </button>
      {hasAction && (
        <span className={classNames?.action} style={styles?.action}>
          {action}
        </span>
      )}
    </li>
  );
}