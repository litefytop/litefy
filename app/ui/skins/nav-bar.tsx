import { NavBar as NavBarHeadless } from "@/ui";
import type { NavBarProps } from "@/ui";
import { cn, mergeSlots } from "../utils/cn";
import { popoverClasses } from "./popover";
import { buttonVariants } from "./button";


const itemClasses = "whitespace-nowrap";

const moreClasses = cn(buttonVariants.text, "px-3 text-inherit", "group/more");
const chevronClasses =
  "shrink-0 transition-transform duration-sm group-data-[open]/more:rotate-180";

const panelItemClasses =
  "not-last:border-b-hair not-last:border-border hover:bg-accent hover:text-accent-foreground active:crush cursor-pointer select-none [&>*]:w-full [&>*]:justify-start [&>*]:hover:no-underline";

const panelClasses =
  cn(popoverClasses.content, "w-48 p-[var(--radius-md)]");

export function NavBar<T>({ className, classNames, ...props }: NavBarProps<T>) {
  return (
    <NavBarHeadless<T>
      {...props}
      classNames={mergeSlots(
        { root: cn("w-full min-w-0", className), item: itemClasses, panelItem: panelItemClasses, more: moreClasses, chevron: chevronClasses, panel: panelClasses },
        classNames,
      )}
    />
  );
}
