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

export type ToggleGroupVariant = "capsule" | "borderless";

const capsuleGroupClasses =
  "grid w-fit grid-flow-col auto-cols-fr overflow-hidden rounded-pill border-hair border-border bg-background text-foreground select-none text-nowrap";

const capsuleItemLayoutClasses =
  "flex min-h-control min-w-control items-center justify-center gap-x-2 " +
  "rounded-none px-3 motion-frame " +
  "not-first:border-l-hair";

const borderlessGroupClasses =
  "flex w-fit max-w-full flex-wrap items-center gap-2 select-none text-nowrap text-foreground";

const borderlessItemLayoutClasses =
  "flex min-h-control min-w-control items-center justify-center gap-x-2 " +
  "rounded-sm px-3 motion-frame";

const itemClasses =
  "cursor-pointer not-aria-pressed:hover:bg-accent not-aria-pressed:hover:text-accent-foreground " +
  "active:crush aria-pressed:bg-primary aria-pressed:text-primary-foreground";
const itemDisabledClasses = "cursor-not-allowed bg-disabled text-disabled-foreground";

const capsuleItemClasses = /* @__PURE__ */ cn(capsuleItemLayoutClasses, itemClasses);
const capsuleItemDisabledClasses = /* @__PURE__ */ cn(capsuleItemLayoutClasses, itemDisabledClasses);
const borderlessItemClasses = /* @__PURE__ */ cn(borderlessItemLayoutClasses, itemClasses);
const borderlessItemDisabledClasses = /* @__PURE__ */ cn(borderlessItemLayoutClasses, itemDisabledClasses);

export interface ToggleGroupSkinProps extends ToggleGroupProps {
  variant?: ToggleGroupVariant;
}

export function Toggle({ className, disabled, ...props }: ToggleProps) {
  return <ToggleHeadless {...props} disabled={disabled} className={/* @__PURE__ */ cn(toggleClassesByState(disabled), className)} />;
}

export function ToggleGroup({ variant = "capsule", className, itemClassName, options, disabled, ...props }: ToggleGroupSkinProps) {
  const borderless = variant === "borderless";
  return (
    <ToggleGroupHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(borderless ? borderlessGroupClasses : capsuleGroupClasses, className)}
      options={options.map((option) => ({
        ...option,
        className: /* @__PURE__ */ cn(
          disabled || option.disabled
            ? borderless ? borderlessItemDisabledClasses : capsuleItemDisabledClasses
            : borderless ? borderlessItemClasses : capsuleItemClasses,
          itemClassName,
          option.className,
        ),
      }))}
    />
  );
}
