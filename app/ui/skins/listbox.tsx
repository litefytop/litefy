import { ListBox as ListBoxHeadless, OrderedListBox as OrderedListBoxHeadless } from "../components/listbox";
import type { ListBoxProps, OrderedListBoxProps } from "../components/listbox";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const listBoxSizeClasses = {
  sm: "max-w-[20rem]",
  md: "max-w-[24rem]",
  lg: "max-w-[28rem]",
  xl: "max-w-[32rem]",
};

export const listBoxViewportClasses =
  "w-full min-w-0 overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
  "[&_ol]:m-0 [&_ol]:list-none [&_ol]:p-0 [&_ul]:m-0 [&_ul]:list-none [&_ul]:p-0 [&>div]:block";

export const listBoxFrameClasses = "rounded-md border-frame border-border shadow-frame";

const rootClasses =
  "m-0 p-0 list-none data-[ordered]:list-decimal data-[ordered]:ps-6";

const itemBaseClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 font-field text-foreground " +
  "cursor-pointer last:border-b-0";
export const listBoxOptionHoverClasses =
  "hover:bg-accent hover:text-accent-foreground data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground";

/* The standalone list reads its selection through data-highlighted, and that
   selection is the brand text reading (user-set 2026-12-05, same as toc/tree):
   no wrap — the row keeps the canvas and the text reads primary in both
   tiers. The transparent bg pins clear the shared highlight fill (cn's
   same-modifier merge drops bg-accent, and the hover pin rides the same
   variant so nothing re-claims the lane). Plain hover stays accent. */
const listBoxItemSelectedClasses =
  "data-[highlighted=true]:bg-transparent data-[highlighted=true]:hover:bg-transparent " +
  "data-[highlighted=true]:text-primary data-[highlighted=true]:hover:text-primary";

const itemClasses = /* @__PURE__ */ cn(itemBaseClasses, listBoxOptionHoverClasses, listBoxItemSelectedClasses);

const itemDisabledClasses = /* @__PURE__ */ cn(
  itemBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

export const listBoxItemClasses = ({ disabled }: SlotState) =>
  disabled ? itemDisabledClasses : itemClasses;

const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";

const groupsClasses = "outline-none";

const groupHeaderClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 control-label ";

export const listBoxPartClasses = {
  item: (state: SlotState) => listBoxItemClasses(state),
  groupHeader: groupHeaderClasses,
};

export const listBoxClasses = {
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, listBoxFrameClasses, listBoxSizeClasses.lg),
  root: rootClasses,
  item: itemClasses,
  empty: emptyClasses,
  groups: groupsClasses,
  groupHeader: groupHeaderClasses,
};

export function ListBox<T>({
  size = "lg",
  className,
  classNames,
  bare = false,
  ...props
}: ListBoxProps<T> & { bare?: boolean }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  return (
    <ListBoxHeadless
      {...props}
      size={size}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[size], viewportOverride, className)}
      classNames={mergeStateSlots(
        { root: rootClasses, item: listBoxItemClasses, empty: emptyClasses, groups: groupsClasses, groupHeader: groupHeaderClasses },
        slots,
      )}
    />
  );
}

export function OrderedListBox<T>({
  size = "lg",
  className,
  classNames,
  bare = false,
  ...props
}: OrderedListBoxProps<T> & { bare?: boolean }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  return (
    <OrderedListBoxHeadless
      {...props}
      size={size}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[size], viewportOverride, className)}
      classNames={mergeStateSlots(
        { root: rootClasses, item: listBoxItemClasses, empty: emptyClasses, groupHeader: groupHeaderClasses },
        slots,
      )}
    />
  );
}
