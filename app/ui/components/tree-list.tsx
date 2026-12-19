import * as React from "react";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";

export interface TreeListItemConfig {
  label: React.ReactNode;
  value?: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  children?: TreeListItemConfig[];
}
export interface TreeListSeparatorConfig {
  type: "separator";
  label: React.ReactNode;
}
export type TreeListConfig = TreeListItemConfig | TreeListSeparatorConfig;
export function isTreeListSeparator(node: TreeListConfig): node is TreeListSeparatorConfig {
  return (node as TreeListSeparatorConfig).type === "separator";
}
export interface TreeListProps extends Omit<React.ComponentProps<"ul">, "className" | "children"> {
  items: TreeListConfig[];
  value?: string | null;
  onValueChange?: (value: string) => void;
  navigate?: (href: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  classNames?: {
    heading?: SlotClassName;
    item?: SlotClassName;
    label?: string;
    group?: string;
    node?: string;
    labelText?: string;
    icon?: string;
  };
  styles?: {
    heading?: React.CSSProperties;
    item?: React.CSSProperties;
    label?: React.CSSProperties;
  };
}
const depthStyle = (depth: number): React.CSSProperties => ({
  ["--litefy-depth" as string]: depth,
});
function nodeValue(node: TreeListItemConfig, parentKey: string, index: number): string {
  return node.value ?? `${parentKey}#${index}`;
}
export function TreeList({ items, value, onValueChange, navigate, className, classNames, styles, ...props }: TreeListProps) {
  const renderNodes = (nodes: TreeListConfig[], depth: number, parentKey: string): React.ReactNode => nodes.map((node, i) => {
      if (isTreeListSeparator(node)) {
        return (<li key={String(node.label)}>
        <div className={classNames?.label} style={{ ...depthStyle(depth), ...styles?.label }}>
          {node.label}
        </div>
      </li>);
      }
      const itemValue = nodeValue(node, parentKey, i);
      if (node.children?.length) {
        return (<li key={itemValue} className={classNames?.node}>
        <div
          data-value={itemValue}
          aria-disabled={node.disabled || undefined}
          style={{ ...depthStyle(depth), ...styles?.heading }}
          className={resolveSlotClassName(classNames?.heading, { disabled: Boolean(node.disabled) })}
        >
          {node.icon ? <span className={classNames?.icon} aria-hidden>{node.icon}</span> : null}
          <span className={classNames?.labelText}>{node.label}</span>
          {node.badge}
        </div>
        <ul className={classNames?.group}>
          {renderNodes(node.children, depth + 1, itemValue)}
        </ul>
      </li>);
      }
      const href = node.href;
      const active = value !== undefined && value !== null && value === itemValue;
      const rowProps = {
          "data-value": itemValue,
          "data-active": active,
          "aria-disabled": node.disabled || undefined,
          tabIndex: node.disabled ? -1 : undefined,
          style: { ...depthStyle(depth), ...styles?.item },
          className: resolveSlotClassName(classNames?.item, { disabled: Boolean(node.disabled) }),
      };
      return (<li key={itemValue}>
      {href !== undefined ? (<a href={node.disabled ? undefined : href} aria-current={active ? "page" : undefined} {...rowProps} onClick={navigate
              ? (event) => {
                  if (node.disabled) {
                      event.preventDefault();
                      return;
                  }
                  if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                      event.preventDefault();
                      navigate(href, event);
                  }
              }
              : undefined}>
          {node.icon ? <span className={classNames?.icon} aria-hidden>{node.icon}</span> : null}
          <span className={classNames?.labelText}>{node.label}</span>
          {node.badge}
        </a>) : (<button type="button" disabled={node.disabled} onClick={() => onValueChange?.(itemValue)} {...rowProps}>
          {node.icon ? <span className={classNames?.icon} aria-hidden>{node.icon}</span> : null}
          <span className={classNames?.labelText}>{node.label}</span>
          {node.badge}
        </button>)}
    </li>);
  });
  return (<ul {...props} className={className}>
    {renderNodes(items, 0, "")}
  </ul>);
}