import { Disclosure as DisclosureHeadless, DisclosureGroup as DisclosureGroupHeadless } from "../components/disclosure";
import type { DisclosureGroupProps, DisclosureProps } from "../components/disclosure";
import { buttonDisabledTextFaceClasses, buttonTextFaceClasses } from "./button";
import {
  collapseBorderlessRootClasses,
  collapseDisabledItemClasses,
  collapseFrameClasses,
  collapseItemClasses,
  collapseRootClasses,
  collapseRootDisabledClasses,
} from "./collapse";
import type { CollapseDirection } from "./collapse";
import { cn, mergeSlots } from "../utils/cn";

export type DisclosureVariant = "bordered" | "borderless";

/* bordered 触发行：卡片框内的行头，两端对齐、文案左对齐，去除原生 marker */
const summaryBaseClasses =
  "flex min-h-control list-none items-center justify-between gap-x-2 px-3 py-3 text-left " +
  "text-sm font-label leading-label tracking-label case-label [&::-webkit-details-marker]:hidden";

const iconMotionClasses =
  "size-4 flex-none transition-transform ease-frame duration-md";

const bodyBaseClasses = "text-sm leading-body font-medium";

/* 条目外框（bordered 档）：cn 不可嵌套，拍平成两个常量供条目分支直取 */
const itemFrameClasses = /* @__PURE__ */ cn(collapseFrameClasses, collapseItemClasses);
const itemFrameDisabledClasses = /* @__PURE__ */ cn(collapseFrameClasses, collapseItemClasses, collapseDisabledItemClasses);

const iconClasses = (direction: CollapseDirection) =>
  direction === "up"
    ? /* @__PURE__ */ cn(iconMotionClasses, "rotate-180 group-open:rotate-0")
    : /* @__PURE__ */ cn(iconMotionClasses, "group-open:-rotate-180");

const bodyClasses = (direction: CollapseDirection, borderless: boolean) => {
  if (borderless) {
    return direction === "up"
      ? /* @__PURE__ */ cn(bodyBaseClasses, "px-2 pt-2")
      : /* @__PURE__ */ cn(bodyBaseClasses, "px-2 pb-2");
  }
  return direction === "up"
    ? /* @__PURE__ */ cn(bodyBaseClasses, "border-b-hair border-border p-4")
    : /* @__PURE__ */ cn(bodyBaseClasses, "border-t-hair border-border p-4");
};

function disclosurePartClasses(direction: CollapseDirection, borderless: boolean, disabled?: boolean) {
  const borderlessLayout =
    "flex min-h-control w-full list-none items-center justify-between gap-x-2 rounded-sm " +
    "text-left text-sm [&::-webkit-details-marker]:hidden";
  const trigger = borderless
    ? /* @__PURE__ */ cn(disabled ? buttonDisabledTextFaceClasses : buttonTextFaceClasses, borderlessLayout)
    : disabled
      ? /* @__PURE__ */ cn(summaryBaseClasses, "cursor-not-allowed text-disabled-foreground")
      : /* @__PURE__ */ cn(
          summaryBaseClasses,
          "cursor-pointer group-not-open:hover:bg-accent group-not-open:hover:text-accent-foreground focus-visible:focus-ring",
        );
  return {
    trigger,
    icon: iconClasses(direction),
    panel: undefined,
    body: disabled ? /* @__PURE__ */ cn(bodyClasses(direction, borderless), "text-disabled-foreground") : bodyClasses(direction, borderless),
  };
}

export function Disclosure({
  variant = "bordered",
  direction,
  className,
  classNames,
  disabled,
  ...props
}: DisclosureProps & { variant?: DisclosureVariant }) {
  const borderless = variant === "borderless";
  const direction$ = direction ?? "down";
  return (
    <DisclosureHeadless
      {...props}
      direction={direction$}
      disabled={disabled}
      className={/* @__PURE__ */ cn(
        borderless ? collapseBorderlessRootClasses : disabled ? collapseRootDisabledClasses : collapseRootClasses,
        direction$ === "up" ? "flex-col-reverse" : undefined,
        className,
      )}
      classNames={mergeSlots(disclosurePartClasses(direction$, borderless, disabled), classNames)}
    />
  );
}

export function DisclosureGroup({
  variant = "bordered",
  direction,
  className,
  items,
  common,
  disabled,
  ...props
}: DisclosureGroupProps & { variant?: DisclosureVariant }) {
  const borderless = variant === "borderless";
  const direction$ = direction ?? "down";
  return (
    <DisclosureGroupHeadless
      {...props}
      direction={direction$}
      disabled={disabled}
      className={/* @__PURE__ */ cn(borderless ? collapseBorderlessRootClasses : collapseRootClasses, className)}
      items={items.map((item) => {
        const itemDisabled = Boolean(disabled || item.disabled);
        const itemDirection = item.direction ?? direction$;
        const overrides = mergeSlots(common?.classNames ?? {}, item.classNames);
        return {
          ...item,
          disabled: itemDisabled,
          className: /* @__PURE__ */ cn(
            borderless ? undefined : itemDisabled ? itemFrameDisabledClasses : itemFrameClasses,
            itemDirection === "up" ? "flex-col-reverse" : undefined,
            common?.className,
            item.className,
          ),
          classNames: mergeSlots(disclosurePartClasses(itemDirection, borderless, itemDisabled), overrides),
          styles: { ...common?.styles, ...item.styles },
          icon: item.icon ?? common?.icon,
        };
      })}
    />
  );
}
