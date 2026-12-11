import { PageNav as PageNavHeadless } from "../components/page-nav";
import type { PageNavProps } from "../components/page-nav";
import { cn, mergeSlots } from "../utils/cn";
import { chipClasses } from "./chip-group";

const rootClasses = "flex flex-wrap items-center justify-between gap-2";

const itemClasses = /* @__PURE__ */ cn(
  chipClasses,
  "motion-frame hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring",
);

const nextItemClasses = /* @__PURE__ */ cn(itemClasses, "ms-auto");

const labelClasses = "max-w-40 truncate";

const iconClasses = "size-3.5 shrink-0";

const partClasses = {
  previous: itemClasses,
  next: nextItemClasses,
  label: labelClasses,
  previousIcon: iconClasses,
  nextIcon: iconClasses,
};

export function PageNav({ className, classNames, ...props }: PageNavProps) {
  return (
    <PageNavHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(partClasses, classNames)}
    />
  );
}
