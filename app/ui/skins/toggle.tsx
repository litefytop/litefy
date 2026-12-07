import { Toggle as ToggleHeadless, ToggleGroup as ToggleGroupHeadless } from "../components/toggle";
import type { ToggleProps, ToggleGroupProps } from "../components/toggle";
import { cn } from "../utils/cn";

const toggleLayoutClasses =
  "inline-flex min-h-control min-w-0 select-none items-center justify-center gap-x-2 " +
  "text-nowrap rounded-sm px-3";
const toggleClasses = /* @__PURE__ */ cn(
  toggleLayoutClasses,
  "cursor-pointer",
  "text-sm control-label text-foreground motion-frame",
  "aria-pressed:bg-primary aria-pressed:text-primary-foreground",
);

const toggleDisabledClasses = /* @__PURE__ */ cn(
  toggleLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);

const toggleClassesByState = (disabled: boolean | undefined) =>
  disabled ? toggleDisabledClasses : toggleClasses;

const groupClasses =
  "grid w-full grid-flow-col auto-cols-fr overflow-hidden rounded-pill border-hair border-border bg-background text-foreground select-none text-nowrap";

const itemLayoutClasses =
  "flex min-h-control min-w-control items-center justify-center gap-x-2 " +
  "rounded-none px-3 motion-frame " +
  "not-first:border-l-hair";

const groupItemClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-pointer text-foreground not-aria-pressed:hover:bg-accent not-aria-pressed:hover:text-accent-foreground " +
    "active:crush aria-pressed:bg-primary aria-pressed:text-primary-foreground",
);
const groupItemDisabledClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const groupItemClassesByState = (disabled: boolean) =>
  disabled ? groupItemDisabledClasses : groupItemClasses;

function withDisabledOptions(
  options: ToggleGroupProps["options"],
  disabled: boolean | undefined,
  itemClassName: string | undefined,
) {
  return options.map((option) => ({
    ...option,
    className: /* @__PURE__ */ cn(
      groupItemClassesByState(Boolean(disabled || option.disabled)),
      itemClassName,
      option.className,
    ),
  }));
}

export function Toggle({ className, disabled, ...props }: ToggleProps) {
  return <ToggleHeadless {...props} disabled={disabled} className={/* @__PURE__ */ cn(toggleClassesByState(disabled), className)} />;
}

export function ToggleGroup({ className, itemClassName, options, disabled, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupHeadless
      {...props}
      className={/* @__PURE__ */ cn(groupClasses, className)}
      options={withDisabledOptions(options, disabled, itemClassName)}
    />
  );
}
