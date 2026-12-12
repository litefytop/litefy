import { PageNav as PageNavHeadless } from "../components/page-nav";
import type { PageNavProps } from "../components/page-nav";
import { cn, mergeSlots } from "../utils/cn";

const buttonRootClasses = "flex flex-wrap items-center justify-between gap-x-2 gap-y-1";

const buttonItemClasses = /* @__PURE__ */ cn(
  "inline-flex min-w-0 items-center gap-1 rounded-md px-2 py-1 text-sm text-foreground",
  "motion-frame hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring",
);

const nextItemClasses = /* @__PURE__ */ cn(buttonItemClasses, "ms-auto");

const labelClasses = "min-w-0 max-w-40 truncate";

const iconClasses = "size-3.5 shrink-0";

const buttonPartClasses = {
  previous: buttonItemClasses,
  next: nextItemClasses,
  label: labelClasses,
  previousIcon: iconClasses,
  nextIcon: iconClasses,
};

const textRootClasses = "flex flex-wrap items-center gap-x-4 gap-y-1";

const textLinkClasses = /* @__PURE__ */ cn(
  "typo-inline-link focus-visible:focus-ring",
  "text-foreground hover:text-primary-hover",
  "hover:[text-underline-offset:calc(var(--spacing)*1)]",
  "[&::after]:bg-current",
);

const textPartClasses = { link: textLinkClasses };

export function PageNav({ className, classNames, variant = "button", ...props }: PageNavProps) {
  const text = variant === "text";
  return (
    <PageNavHeadless
      {...props}
      variant={variant}
      className={/* @__PURE__ */ cn(text ? textRootClasses : buttonRootClasses, className)}
      classNames={mergeSlots(text ? textPartClasses : buttonPartClasses, classNames)}
    />
  );
}
