import { Tabs as TabsHeadless } from "../components/tabs";
import type { TabsOrientation, TabsProps } from "../components/tabs";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

const rootHorizontalClasses = "flex w-full min-w-0 flex-col";
const rootVerticalClasses = "flex w-full min-w-0 flex-row";

const listLayoutHorizontalClasses = "group flex min-w-0 items-center";
const listLayoutVerticalClasses = "group flex min-w-0 flex-col items-stretch";

const listLineHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-2 border-b border-border",
);
const listLineVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-y-2 border-e border-border",
);

const listButtonHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-2",
);
const listButtonVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-y-2",
);

const listCardHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "relative gap-x-2 items-stretch",
  "before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border before:content-['']",
);
const listCardVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "relative gap-y-2",
  "before:absolute before:inset-y-0 before:end-0 before:w-px before:bg-border before:content-['']",
);

const scrollerClasses =
  "flex min-w-0 flex-1 items-center gap-x-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const scrollerCardHorizontalClasses =
  "flex min-w-0 flex-1 items-stretch gap-x-2 overflow-x-auto pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const scrollLayoutClasses =
  "hidden min-h-control min-w-control shrink-0 items-center justify-center rounded-md " +
  "group-data-[overflow=true]:flex [&>svg]:shrink-0";
const scrollClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-pointer text-foreground",
);
const scrollDisabledClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-not-allowed text-disabled-fg",
);
const scrollClassesByState = ({ disabled }: SlotState) =>
  disabled ? scrollDisabledClasses : scrollClasses;

const triggerLineLayoutHorizontalClasses =
  "relative flex min-h-control items-center border-b-2 border-b-transparent px-4 py-2";
const triggerLineLayoutVerticalClasses =
  "relative flex min-h-control items-center border-s-2 border-s-transparent px-4 py-2";
const triggerLineHorizontalClasses = /* @__PURE__ */ cn(
  triggerLineLayoutHorizontalClasses,
  "cursor-pointer",
  "text-sm font-label tracking-label case-label text-nowrap typo-secondary",
  "data-[state=inactive]:hover:border-border data-[state=inactive]:hover:text-foreground",
  "data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:font-strong",
);
const triggerLineVerticalClasses = /* @__PURE__ */ cn(
  triggerLineLayoutVerticalClasses,
  "cursor-pointer",
  "text-sm font-label tracking-label case-label text-nowrap typo-secondary",
  "data-[state=inactive]:hover:border-border data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-fg",
  "data-[state=active]:border-s-primary data-[state=active]:bg-primary data-[state=active]:text-primary-fg data-[state=active]:font-strong",
);

const triggerButtonLayoutClasses =
  "relative flex min-h-control items-center rounded-md px-4 py-2";
const triggerButtonClasses = /* @__PURE__ */ cn(
  triggerButtonLayoutClasses,
  "cursor-pointer",
  "text-sm font-label tracking-label case-label text-nowrap typo-secondary",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-fg",
  "data-[state=active]:bg-primary data-[state=active]:text-primary-fg data-[state=active]:font-strong",
);

const triggerCardLayoutHorizontalClasses =
  "relative flex min-h-control items-center -mb-px rounded-t-md border-x border-t border-transparent px-4 py-2";
const triggerCardLayoutVerticalClasses =
  "relative flex min-h-control items-center -me-px rounded-l-md border-y border-s border-transparent px-4 py-2";
const triggerCardHorizontalClasses = /* @__PURE__ */ cn(
  triggerCardLayoutHorizontalClasses,
  "cursor-pointer",
  "text-sm font-label tracking-label case-label text-nowrap typo-secondary",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-fg",
  "data-[state=active]:border-border data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:font-strong",
);
const triggerCardVerticalClasses = /* @__PURE__ */ cn(
  triggerCardLayoutVerticalClasses,
  "cursor-pointer",
  "text-sm font-label tracking-label case-label text-nowrap typo-secondary",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-fg",
  "data-[state=active]:border-border data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:font-strong",
);

const triggerLineDisabledClasses = /* @__PURE__ */ cn(
  triggerLineLayoutHorizontalClasses,
  "cursor-not-allowed text-disabled-fg",
);
const triggerLineVerticalDisabledClasses = /* @__PURE__ */ cn(
  triggerLineLayoutVerticalClasses,
  "cursor-not-allowed text-disabled-fg",
);
const triggerBlockDisabledClasses = /* @__PURE__ */ cn(
  triggerButtonLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);
const triggerCardHorizontalDisabledClasses = /* @__PURE__ */ cn(
  triggerCardLayoutHorizontalClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);
const triggerCardVerticalDisabledClasses = /* @__PURE__ */ cn(
  triggerCardLayoutVerticalClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);
const contentClasses = "w-full p-4 text-base leading-body";

type TabsVariant = "line" | "button" | "card";
type TabsAxis = "horizontal" | "vertical";

const triggerClassesByVariant: Record<TabsVariant, Record<TabsAxis, string>> = {
  line: { horizontal: triggerLineHorizontalClasses, vertical: triggerLineVerticalClasses },
  card: { horizontal: triggerCardHorizontalClasses, vertical: triggerCardVerticalClasses },
  button: { horizontal: triggerButtonClasses, vertical: triggerButtonClasses },
};
const triggerDisabledClassesByVariant: Record<TabsVariant, Record<TabsAxis, string>> = {
  line: { horizontal: triggerLineDisabledClasses, vertical: triggerLineVerticalDisabledClasses },
  card: { horizontal: triggerCardHorizontalDisabledClasses, vertical: triggerCardVerticalDisabledClasses },
  button: { horizontal: triggerBlockDisabledClasses, vertical: triggerBlockDisabledClasses },
};
const listClassesByVariant: Record<TabsVariant, Record<TabsAxis, string>> = {
  line: { horizontal: listLineHorizontalClasses, vertical: listLineVerticalClasses },
  card: { horizontal: listCardHorizontalClasses, vertical: listCardVerticalClasses },
  button: { horizontal: listButtonHorizontalClasses, vertical: listButtonVerticalClasses },
};
const scrollerClassesByVariant: Record<TabsVariant, Record<TabsAxis, string>> = {
  line: { horizontal: scrollerClasses, vertical: scrollerClasses },
  card: { horizontal: scrollerCardHorizontalClasses, vertical: scrollerClasses },
  button: { horizontal: scrollerClasses, vertical: scrollerClasses },
};
const rootClassesByAxis: Record<TabsAxis, string> = {
  horizontal: rootHorizontalClasses,
  vertical: rootVerticalClasses,
};

const axisOf = (orientation: TabsOrientation): TabsAxis =>
  orientation === "vertical" ? "vertical" : "horizontal";

const tabsClassesByState = (variant: TabsVariant, orientation: TabsOrientation, { disabled }: SlotState) =>
  (disabled ? triggerDisabledClassesByVariant : triggerClassesByVariant)[variant][axisOf(orientation)];

export interface TabsSkinProps extends TabsProps {
  variant?: TabsVariant;
}

const tabsSlots = (variant: TabsVariant, orientation: TabsOrientation) => {
  const axis = axisOf(orientation);
  return {
    root: rootClassesByAxis[axis],
    list: listClassesByVariant[variant][axis],
    scroller: scrollerClassesByVariant[variant][axis],
    scroll: scrollClassesByState,
    trigger: (state: SlotState) => tabsClassesByState(variant, orientation, state),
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
