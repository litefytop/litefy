import { Tabs as TabsHeadless } from "../components/tabs";
import type { TabsOrientation, TabsProps } from "../components/tabs";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

const rootHorizontalClasses = "flex w-full min-w-0 flex-col";
const rootVerticalClasses = "flex w-full min-w-0 flex-row";

const listLayoutHorizontalClasses = "group flex min-w-0 items-center";
const listLayoutVerticalClasses = "group flex min-w-0 flex-col items-stretch";

const listSurfaceClasses = "rounded-lg bg-background text-foreground shadow-surface";

const listLineHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-2 border-b-frame border-b-border",
  listSurfaceClasses,
);
const listLineVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-x-2 border-b-frame border-b-border",
  listSurfaceClasses,
);
const listPrimaryHorizontalClasses = /* @__PURE__ */ cn(listLayoutHorizontalClasses, "gap-x-1", listSurfaceClasses);
const listPrimaryVerticalClasses = /* @__PURE__ */ cn(listLayoutVerticalClasses, "gap-x-1", listSurfaceClasses);

const scrollerClasses =
  "flex min-w-0 flex-1 items-center gap-x-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const scrollLayoutClasses =
  "hidden min-h-control min-w-control shrink-0 items-center justify-center rounded-md " +
  "group-data-[overflow=true]:flex [&>svg]:shrink-0";
const scrollClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-pointer text-foreground",
);
const scrollDisabledClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);
const scrollClassesByState = ({ disabled }: SlotState) =>
  disabled ? scrollDisabledClasses : scrollClasses;

const triggerLayoutClasses =
  "flex min-h-control items-center border-b-hair border-b-transparent px-4 py-2";
const triggerStateClasses =
  "data-[state=inactive]:hover:text-primary-hover data-[state=inactive]:hover:border-current " +
  "data-[state=active]:text-primary data-[state=active]:border-current";

const triggerClasses = /* @__PURE__ */ cn(
  triggerLayoutClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-foreground",
  triggerStateClasses,
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  triggerLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);

const contentClasses = "w-full rounded-lg bg-background p-4 text-base leading-body";

const triggerPrimaryLayoutClasses =
  "flex min-h-control items-center rounded-md px-4 py-2";
const triggerPrimaryInactiveClasses =
  "data-[state=inactive]:text-foreground data-[state=inactive]:hover:bg-accent " +
  "data-[state=inactive]:hover:text-accent-foreground";
const triggerPrimaryClasses = /* @__PURE__ */ cn(
  triggerPrimaryLayoutClasses,
  "cursor-pointer",
  "text-sm leading-5 control-label text-nowrap",
  triggerPrimaryInactiveClasses,
  "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
);

const triggerPrimaryDisabledClasses = /* @__PURE__ */ cn(
  triggerPrimaryLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const tabsClassesByState = (
  variant: "line" | "primary",
  { disabled }: SlotState,
) => disabled
  ? variant === "primary" ? triggerPrimaryDisabledClasses : triggerDisabledClasses
  : variant === "primary" ? triggerPrimaryClasses : triggerClasses;

export interface TabsSkinProps extends TabsProps {
  variant?: "line" | "primary";
}

const tabsSlots = (variant: "line" | "primary", orientation: TabsOrientation) => {
  const vertical = orientation === "vertical";
  const listClasses = vertical ? listLineVerticalClasses : listLineHorizontalClasses;
  const listPrimaryClasses = vertical ? listPrimaryVerticalClasses : listPrimaryHorizontalClasses;
  return {
    root: vertical ? rootVerticalClasses : rootHorizontalClasses,
    list: variant === "primary" ? listPrimaryClasses : listClasses,
    scroller: scrollerClasses,
    scroll: scrollClassesByState,
    trigger: (state: SlotState) => tabsClassesByState(variant, state),
    content: contentClasses,
  };
};

export function Tabs({ variant = "line", orientation = "horizontal", className, classNames, ...props }: TabsSkinProps) {
  return (
    <TabsHeadless
      {...props}
      orientation={orientation}
      data-variant={variant}
      classNames={mergeStateSlots(tabsSlots(variant, orientation), { ...classNames, root: /* @__PURE__ */ cn(className, classNames?.root) })}
    />
  );
}