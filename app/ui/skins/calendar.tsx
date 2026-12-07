import { Calendar as CalendarHeadless } from "../components/calendar";
import type { CalendarProps } from "../components/calendar";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import { buttonVariants } from "./button";


const rootClasses =
  "flex w-full min-w-0 max-w-[calc(7*var(--width-control)+6*var(--spacing))] flex-col rounded-lg border-frame p-3 text-foreground shadow-surface";


const rootInPanelClasses = "flex flex-col";

const headerClasses = "flex items-center justify-between gap-x-2";


const navClasses = /* @__PURE__ */ cn(buttonVariants.text, "pure-icon", "size-control");
const navDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabledText, "pure-icon", "size-control");

const navIconClasses = "size-4 flex-none";

const titleClasses = /* @__PURE__ */ cn(buttonVariants.text, "text-sm font-strong");
const titleDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabledText, "text-sm font-strong");

const titleRowClasses = "flex flex-1 items-center justify-center gap-x-2";


/* The panel body height is pinned to the days grid (weekday row + six 44px
   week rows). Month/year grids carry data-view, so they stretch to exactly
   that height — rows share it via flex-1 and cells fill the taller rows via
   the grid default stretch (day cells only set min-height). All three views
   therefore render the same panel height: switching views never resizes the
   popover or triggers a reposition. */
const gridClasses =
  "grid grid-cols-1 [&[data-view]]:flex [&[data-view]]:h-[calc(6*var(--width-control)+2rem)] [&[data-view]]:flex-col [&[data-view]_[role=row]]:flex-1";

const weekClasses = "grid grid-cols-7 data-[cols=3]:grid-cols-3";

const weekdayClasses = ({ disabled }: SlotState) =>
  "flex h-8 items-center justify-center text-xs control-label " +
  (disabled ? "text-disabled-foreground" : "text-foreground");

const dayBaseClasses =
  "flex min-h-control cursor-pointer items-center justify-center rounded-none text-sm font-field tabular-nums select-none focus-visible:focus-ring-inset";

const dayDisabledClasses =
  "flex min-h-control cursor-not-allowed items-center justify-center rounded-none bg-disabled text-sm font-field tabular-nums select-none text-disabled-foreground";


export const calendarRootClasses = rootClasses;

export const calendarDayBaseClasses = dayBaseClasses;


export const calendarInPanelClasses = rootInPanelClasses;

/* A top-layer popover has its own sizing: it must never be squeezed down to the
   width of a narrow trigger (e.g. a date filter inside a table header cell).
   The panel is pinned to the seven-cell grid width so day cells stay 44×44 in
   every view; the popover hugs that width, and only a very narrow viewport
   caps it (horizontal scrolling is preferred over compressing the grid). */
export const calendarPopoverWidthClasses =
  "w-max max-w-[calc(100vw_-_1rem)] overflow-x-auto";

export const calendarPanelWidthClasses =
  "w-[calc(7*var(--width-control))]";

export const calendarClasses = {
  header: headerClasses,
  nav: ({ disabled }: SlotState) => disabled ? navDisabledClasses : navClasses,
  navIcon: navIconClasses,
  title: ({ disabled }: SlotState) => disabled ? titleDisabledClasses : titleClasses,
  titleRow: titleRowClasses,
  grid: gridClasses,
  week: weekClasses,
  weekday: weekdayClasses,
  day: ({ disabled, active, outsideMonth }: SlotState) =>
    disabled
      ? dayDisabledClasses
      : active
        ? /* @__PURE__ */ cn(dayBaseClasses, "bg-primary text-primary-foreground")
        : outsideMonth
          ? /* @__PURE__ */ cn(dayBaseClasses, "bg-muted text-muted-foreground")
          : /* @__PURE__ */ cn(dayBaseClasses, "hover:bg-accent hover:text-accent-foreground"),
};

export const calendarPartClasses = calendarClasses;

const rootDisabledClasses =
  "flex w-full min-w-0 max-w-[calc(7*var(--width-control)+6*var(--spacing))] flex-col rounded-lg border-frame bg-disabled p-3 text-disabled-foreground shadow-surface";

const rootClassesByState = (disabled: boolean | undefined) =>
  disabled ? rootDisabledClasses : rootClasses;

export function Calendar({ className, classNames, disabled, ...props }: CalendarProps) {
  return (
    <CalendarHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClassesByState(disabled), className)}
      classNames={mergeStateSlots(calendarClasses, classNames)}
    />
  );
}
