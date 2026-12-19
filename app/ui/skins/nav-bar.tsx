import { NavBar as NavBarHeadless } from "../components/nav-bar";
import type { NavBarProps } from "../components/nav-bar";
import { cn, mergeSlots } from "../utils/cn";
import { popoverClasses } from "./popover";
import { buttonVariants } from "./button";


const itemClasses =
  "flex h-control min-w-0 items-center whitespace-nowrap " +
  "[&>*]:flex [&>*]:h-full [&>*]:min-w-0 [&>*]:items-center [&>*]:whitespace-nowrap";

const moreClasses = /* @__PURE__ */ cn(
  buttonVariants.text,
  "flex h-control min-w-0 items-center px-3 text-inherit",
  "group/more",
);
const chevronClasses =
  "shrink-0 transition-transform duration-sm group-data-[open]/more:rotate-180";

const panelItemClasses =
  "not-last:border-b-hair not-last:border-border hover:bg-accent hover:text-accent-fg active:crush cursor-pointer select-none [&>*]:w-full [&>*]:justify-start [&>*]:hover:no-underline";

const panelClasses =
  /* @__PURE__ */ cn(popoverClasses.content, "w-48 p-[calc(var(--radius-md)/2)]");

export function NavBar<T>({ className, classNames, ...props }: NavBarProps<T>) {
  return (
    <NavBarHeadless<T>
      {...props}
      classNames={mergeSlots(
        { root: /* @__PURE__ */ cn("w-full min-w-0", className), item: itemClasses, panelItem: panelItemClasses, more: moreClasses, chevron: chevronClasses, panel: panelClasses },
        classNames,
      )}
    />
  );
}
