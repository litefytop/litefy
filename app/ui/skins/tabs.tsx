import { Tabs as TabsHeadless } from "../components/tabs";
import type { TabsOrientation, TabsProps } from "../components/tabs";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

const rootHorizontalClasses = "flex w-full min-w-0 flex-col";
const rootVerticalClasses = "flex w-full min-w-0 flex-row";

const listLayoutHorizontalClasses = "group flex min-w-0 items-center";
const listLayoutVerticalClasses = "group flex min-w-0 flex-col items-stretch";

const listSurfaceClasses = "bg-background text-foreground shadow-surface";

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
const listBrowserHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "w-full gap-x-1 rounded-t-lg bg-muted",
);
const listBrowserVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-x-1 rounded-s-lg bg-muted",
);

const scrollerClasses =
  "flex min-w-0 flex-1 items-center gap-x-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const scrollerBrowserClasses =
  "flex min-w-0 flex-1 items-stretch gap-x-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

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
const contentBrowserHorizontalClasses = "w-full rounded-b-lg bg-background p-4 text-base leading-body";
const contentBrowserVerticalClasses = "w-full rounded-e-lg bg-background p-4 text-base leading-body";

/* browser 纵向沿用块状 pill（激活铺 primary 对），落在 muted 条上 */
const triggerPillLayoutClasses =
  "flex min-h-control items-center rounded-md px-4 py-2";
const triggerPillClasses = /* @__PURE__ */ cn(
  triggerPillLayoutClasses,
  "cursor-pointer",
  "text-sm leading-5 control-label text-nowrap text-foreground",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
);
const triggerPillDisabledClasses = /* @__PURE__ */ cn(
  triggerPillLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const triggerBrowserLayoutClasses =
  "flex min-h-control items-center rounded-t-lg px-4 py-2";

const triggerBrowserClasses = /* @__PURE__ */ cn(
  triggerBrowserLayoutClasses,
  "cursor-pointer",
  "text-sm leading-5 control-label text-nowrap",
  "data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-accent " +
    "data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:bg-background data-[state=active]:text-foreground",
);

const triggerBrowserDisabledClasses = /* @__PURE__ */ cn(
  triggerBrowserLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

type TabsVariant = "line" | "browser";

const tabsClassesByState = (
  variant: TabsVariant,
  orientation: TabsOrientation,
  { disabled }: SlotState,
) => {
  const vertical = orientation === "vertical";
  if (disabled) {
    return variant === "browser"
      ? vertical ? triggerPillDisabledClasses : triggerBrowserDisabledClasses
      : triggerDisabledClasses;
  }
  if (variant === "browser") {
    return vertical ? triggerPillClasses : triggerBrowserClasses;
  }
  return triggerClasses;
};

export interface TabsSkinProps extends TabsProps {
  variant?: TabsVariant;
}

const tabsSlots = (variant: TabsVariant, orientation: TabsOrientation) => {
  const vertical = orientation === "vertical";
  const browser = variant === "browser";
  const listClasses = vertical ? listLineVerticalClasses : listLineHorizontalClasses;
  const listBrowserClasses = vertical ? listBrowserVerticalClasses : listBrowserHorizontalClasses;
  return {
    root: browser
      ? /* @__PURE__ */ cn(
          vertical ? rootVerticalClasses : rootHorizontalClasses,
          "rounded-lg border-frame border-border bg-background",
        )
      : vertical ? rootVerticalClasses : rootHorizontalClasses,
    list: browser ? listBrowserClasses : listClasses,
    scroller: browser && !vertical ? scrollerBrowserClasses : scrollerClasses,
    scroll: scrollClassesByState,
    trigger: (state: SlotState) => tabsClassesByState(variant, orientation, state),
    content: browser
      ? vertical ? contentBrowserVerticalClasses : contentBrowserHorizontalClasses
      : contentClasses,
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