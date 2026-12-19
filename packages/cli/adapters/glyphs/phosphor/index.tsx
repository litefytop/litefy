import * as React from "react";

export type IconNode = [tag: string, attrs: Record<string, string | number>];

export type IconProps = React.ComponentProps<"svg">;

export function createIcon(displayName: string, iconNode: IconNode[]) {
  function Icon({ className, children, ...rest }: IconProps) {
    const a11y = "aria-label" in rest || "aria-labelledby" in rest;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={!children && !a11y ? "true" : undefined}
        className={className}
        {...rest}
      >
        {iconNode.map(([tag, attrs], i) => {
          const { key, ...svgAttrs } = attrs;
          return React.createElement(tag, { key: (key as string) ?? i, ...svgAttrs });
        })}
        {children}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

export function createFilledIcon(displayName: string, d: string) {
  function Icon({ className, children, ...rest }: IconProps) {
    const a11y = "aria-label" in rest || "aria-labelledby" in rest;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        stroke="none"
        aria-hidden={!children && !a11y ? "true" : undefined}
        className={className}
        {...rest}
      >
        <path d={d} />
        {children}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

import { ArrowDownIcon } from "./icon-arrow-down";
import { ArrowLeftIcon } from "./icon-arrow-left";
import { ArrowRightIcon } from "./icon-arrow-right";
import { ArrowUpIcon } from "./icon-arrow-up";
import { ArrowUpDownIcon } from "./icon-arrow-up-down";
import { CalendarIcon } from "./icon-calendar";
import { CheckIcon } from "./icon-check";
import { ChevronDownIcon } from "./icon-chevron-down";
import { ChevronLeftIcon } from "./icon-chevron-left";
import { ChevronRightIcon } from "./icon-chevron-right";
import { ChevronUpIcon } from "./icon-chevron-up";
import { ChevronsLeftIcon } from "./icon-chevrons-left";
import { ChevronsRightIcon } from "./icon-chevrons-right";
import { CircleAlertIcon } from "./icon-circle-alert";
import { CircleCheckIcon } from "./icon-circle-check";
import { CircleInfoIcon } from "./icon-circle-info";
import { CircleHelpIcon } from "./icon-circle-help";
import { CircleXIcon } from "./icon-circle-x";
import { EyeIcon } from "./icon-eye";
import { EyeOffIcon } from "./icon-eye-off";
import { GripVerticalIcon } from "./icon-grip-vertical";
import { ListFilterIcon } from "./icon-list-filter";
import { Loader2Icon } from "./icon-loader2";
import { MicIcon } from "./icon-mic";
import { MinusIcon } from "./icon-minus";
import { MoreHorizontalIcon } from "./icon-more-horizontal";
import { MoveHorizontalIcon } from "./icon-move-horizontal";
import { PlusIcon } from "./icon-plus";
import { SearchIcon } from "./icon-search";
import { SparkleIcon } from "./icon-sparkle";
import { TriangleAlertIcon } from "./icon-triangle-alert";
import { XIcon } from "./icon-x";
import { CopyIcon } from "./icon-copy";
import { RotateCcwIcon } from "./icon-rotate-ccw";
import { ThumbsDownIcon } from "./icon-thumbs-down";
import { ThumbsUpIcon } from "./icon-thumbs-up";

export {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpDownIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleInfoIcon,
  CircleHelpIcon,
  CircleXIcon,
  EyeIcon,
  EyeOffIcon,
  GripVerticalIcon,
  ListFilterIcon,
  Loader2Icon,
  MicIcon,
  MinusIcon,
  MoreHorizontalIcon,
  MoveHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SparkleIcon,
  TriangleAlertIcon,
  XIcon,
  CopyIcon,
  RotateCcwIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
};

export type IconName =
  | "arrowDown"
  | "arrowLeft"
  | "arrowRight"
  | "arrowUp"
  | "arrowUpDown"
  | "calendar"
  | "check"
  | "chevronDown"
  | "chevronLeft"
  | "chevronRight"
  | "chevronUp"
  | "chevronsLeft"
  | "chevronsRight"
  | "circleAlert"
  | "circleCheck"
  | "circleInfo"
  | "circleHelp"
  | "circleX"
  | "eye"
  | "eyeOff"
  | "gripVertical"
  | "listFilter"
  | "loader"
  | "mic"
  | "minus"
  | "moreHorizontal"
  | "moveHorizontal"
  | "plus"
  | "search"
  | "sparkle"
  | "triangleAlert"
  | "close"
  | "copy"
  | "rotateCcw"
  | "thumbsDown"
  | "thumbsUp"
  ;

export const icons = {
  arrowDown: ArrowDownIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  arrowUp: ArrowUpIcon,
  arrowUpDown: ArrowUpDownIcon,
  calendar: CalendarIcon,
  check: CheckIcon,
  chevronDown: ChevronDownIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  chevronUp: ChevronUpIcon,
  chevronsLeft: ChevronsLeftIcon,
  chevronsRight: ChevronsRightIcon,
  circleAlert: CircleAlertIcon,
  circleCheck: CircleCheckIcon,
  circleInfo: CircleInfoIcon,
  circleHelp: CircleHelpIcon,
  circleX: CircleXIcon,
  eye: EyeIcon,
  eyeOff: EyeOffIcon,
  gripVertical: GripVerticalIcon,
  listFilter: ListFilterIcon,
  loader: Loader2Icon,
  mic: MicIcon,
  minus: MinusIcon,
  moreHorizontal: MoreHorizontalIcon,
  moveHorizontal: MoveHorizontalIcon,
  plus: PlusIcon,
  search: SearchIcon,
  sparkle: SparkleIcon,
  triangleAlert: TriangleAlertIcon,
  close: XIcon,
  copy: CopyIcon,
  rotateCcw: RotateCcwIcon,
  thumbsDown: ThumbsDownIcon,
  thumbsUp: ThumbsUpIcon,
};

export const sourceNames: Record<IconName, string> = {
  arrowDown: "ArrowDown",
  arrowLeft: "ArrowLeft",
  arrowRight: "ArrowRight",
  arrowUp: "ArrowUp",
  arrowUpDown: "ArrowsDownUp",
  calendar: "Calendar",
  check: "Check",
  chevronDown: "CaretDown",
  chevronLeft: "CaretLeft",
  chevronRight: "CaretRight",
  chevronUp: "CaretUp",
  chevronsLeft: "CaretDoubleLeft",
  chevronsRight: "CaretDoubleRight",
  circleAlert: "WarningCircle",
  circleCheck: "CheckCircle",
  circleInfo: "Info",
  circleHelp: "Question",
  circleX: "XCircle",
  eye: "Eye",
  eyeOff: "EyeSlash",
  gripVertical: "DotsSixVertical",
  listFilter: "ListFilter",
  loader: "CircleNotch",
  mic: "Microphone",
  minus: "Minus",
  moreHorizontal: "DotsThree",
  moveHorizontal: "ArrowsHorizontal",
  plus: "Plus",
  search: "MagnifyingGlass",
  sparkle: "Sparkle",
  triangleAlert: "Warning",
  close: "X",
  copy: "Copy",
  rotateCcw: "ArrowCounterClockwise",
  thumbsDown: "ThumbsDown",
  thumbsUp: "ThumbsUp",
};

export const exportNames: Record<IconName, string> = {
  arrowDown: "ArrowDownIcon",
  arrowLeft: "ArrowLeftIcon",
  arrowRight: "ArrowRightIcon",
  arrowUp: "ArrowUpIcon",
  arrowUpDown: "ArrowUpDownIcon",
  calendar: "CalendarIcon",
  check: "CheckIcon",
  chevronDown: "ChevronDownIcon",
  chevronLeft: "ChevronLeftIcon",
  chevronRight: "ChevronRightIcon",
  chevronUp: "ChevronUpIcon",
  chevronsLeft: "ChevronsLeftIcon",
  chevronsRight: "ChevronsRightIcon",
  circleAlert: "CircleAlertIcon",
  circleCheck: "CircleCheckIcon",
  circleInfo: "CircleInfoIcon",
  circleHelp: "CircleHelpIcon",
  circleX: "CircleXIcon",
  eye: "EyeIcon",
  eyeOff: "EyeOffIcon",
  gripVertical: "GripVerticalIcon",
  listFilter: "ListFilterIcon",
  loader: "Loader2Icon",
  mic: "MicIcon",
  minus: "MinusIcon",
  moreHorizontal: "MoreHorizontalIcon",
  moveHorizontal: "MoveHorizontalIcon",
  plus: "PlusIcon",
  search: "SearchIcon",
  sparkle: "SparkleIcon",
  triangleAlert: "TriangleAlertIcon",
  close: "XIcon",
  copy: "CopyIcon",
  rotateCcw: "RotateCcwIcon",
  thumbsDown: "ThumbsDownIcon",
  thumbsUp: "ThumbsUpIcon",
};
