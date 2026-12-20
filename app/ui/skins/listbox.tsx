import { ListBox as ListBoxHeadless, OrderedListBox as OrderedListBoxHeadless } from "../components/listbox";
import type { ListBoxProps, OrderedListBoxProps } from "../components/listbox";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const listBoxSizeClasses = {
  sm: "max-w-[20rem]",
  md: "max-w-[24rem]",
  lg: "max-w-[28rem]",
  xl: "max-w-[32rem]",
};

export const listBoxWidthClasses = listBoxSizeClasses;

export const listBoxViewportClasses =
  "max-h-64 w-full min-w-0 overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
  "[&_ol]:m-0 [&_ol]:list-none [&_ol]:p-0 [&_ul]:m-0 [&_ul]:list-none [&_ul]:p-0 [&>div]:block";

export const listBoxFrameClasses = "border-frame border-border shadow-frame";

const rootClasses =
  "m-0 p-0 list-none data-[ordered]:list-decimal data-[ordered]:ps-6";

export const listBoxRowClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 font-field text-foreground " +
  "cursor-pointer last:border-b-0";

export const listBoxOptionActiveClasses =
  "data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-fg";

export const listBoxPanelRowClasses = /* @__PURE__ */ cn(listBoxRowClasses, listBoxOptionActiveClasses);

const itemClassesFor = (pointerFallback: boolean) =>
  pointerFallback
    ? /* @__PURE__ */ cn(listBoxRowClasses, "hover:bg-accent hover:text-accent-fg", listBoxOptionActiveClasses)
    : /* @__PURE__ */ cn(listBoxRowClasses, listBoxOptionActiveClasses);

const itemDisabledClasses = /* @__PURE__ */ cn(
  listBoxRowClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

export const listBoxItemDisabledClasses = itemDisabledClasses;

const listBoxItemClassesFor = (pointerFallback: boolean) => ({ disabled }: SlotState) =>
  disabled ? itemDisabledClasses : itemClassesFor(pointerFallback);

export const listBoxItemClasses = /* @__PURE__ */ listBoxItemClassesFor(false);

const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";

const groupsClasses = "outline-none";

const groupHeaderClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 font-label tracking-label case-label ";

export const listBoxPartClasses = {
  item: (state: SlotState) => listBoxItemClasses(state),
  groupHeader: groupHeaderClasses,
};

export const listBoxClasses = {
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, listBoxFrameClasses, listBoxSizeClasses.lg),
  root: rootClasses,
  item: listBoxPanelRowClasses,
  empty: emptyClasses,
  groups: groupsClasses,
  groupHeader: groupHeaderClasses,
};

function listSlots(pointerFallback: boolean) {
  return {
    root: rootClasses,
    item: listBoxItemClassesFor(pointerFallback),
    empty: emptyClasses,
    groups: groupsClasses,
    groupHeader: groupHeaderClasses,
  };
}

type ListBoxWidth = "sm" | "md" | "lg" | "xl";

export function ListBox<T>({
  width = "lg",
  className,
  classNames,
  bare = false,
  pointerHighlight,
  ...props
}: Omit<ListBoxProps<T>, "size"> & { bare?: boolean; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  return (
    <ListBoxHeadless
      {...props}
      size={width}
      pointerHighlight={pointerHighlight}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[width], viewportOverride, className)}
      classNames={mergeStateSlots(listSlots(pointerHighlight === false), slots)}
    />
  );
}

export function OrderedListBox<T>({
  width = "lg",
  className,
  classNames,
  bare = false,
  pointerHighlight,
  ...props
}: Omit<OrderedListBoxProps<T>, "size"> & { bare?: boolean; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  const { groups: _groups, ...slotsWithoutGroups } = listSlots(pointerHighlight === false);
  return (
    <OrderedListBoxHeadless
      {...props}
      size={width}
      pointerHighlight={pointerHighlight}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[width], viewportOverride, className)}
      classNames={mergeStateSlots(slotsWithoutGroups, slots)}
    />
  );
}
