import { ListBox as ListBoxHeadless, OrderedListBox as OrderedListBoxHeadless } from "@/ui";
import type { ListBoxProps, OrderedListBoxProps } from "@/ui";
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
   selection is the fill scheme (user-set 2026-12-05): the light variant
   --primary-light wraps the row (light wash by day, dark chip by night).
   The text keeps the shared highlight ink by day and turns brand-bright
   text-primary by night (the dark variant emits after the shared attr/hover
   variants, so the brand answer wins without extra pins). Plain hover stays
   accent. */
const listBoxItemSelectedClasses =
  "data-[highlighted=true]:bg-primary-light " +
  "data-[highlighted=true]:hover:bg-primary-light " +
  "dark:data-[highlighted=true]:text-primary dark:data-[highlighted=true]:hover:text-primary";

const itemClasses = cn(itemBaseClasses, listBoxOptionHoverClasses, listBoxItemSelectedClasses);

const itemDisabledClasses = cn(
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
  viewport: cn(listBoxViewportClasses, listBoxFrameClasses, listBoxSizeClasses.lg),
  root: rootClasses,
  item: itemClasses,
  empty: emptyClasses,
  groups: groupsClasses,
  groupHeader: groupHeaderClasses,
};

export function ListBox<T>({ size = "lg", className, classNames, ...props }: ListBoxProps<T>) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  return (
    <ListBoxHeadless
      {...props}
      size={size}
      className={cn(listBoxClasses.viewport, listBoxSizeClasses[size], viewportOverride, className)}
      classNames={mergeStateSlots(
        { root: rootClasses, item: listBoxItemClasses, empty: emptyClasses, groups: groupsClasses, groupHeader: groupHeaderClasses },
        slots,
      )}
    />
  );
}

export function OrderedListBox<T>({ size = "lg", className, classNames, ...props }: OrderedListBoxProps<T>) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  return (
    <OrderedListBoxHeadless
      {...props}
      size={size}
      className={cn(listBoxClasses.viewport, listBoxSizeClasses[size], viewportOverride, className)}
      classNames={mergeStateSlots(
        { root: rootClasses, item: listBoxItemClasses, empty: emptyClasses, groupHeader: groupHeaderClasses },
        slots,
      )}
    />
  );
}
