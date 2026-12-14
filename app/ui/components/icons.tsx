/* 字形面：每个字形各自一个文件（icon-*.tsx），此处只做再导出与名字表。
   消费者应直接从 icon-<字形>.tsx 引字形，别从这里取——这个文件是"全量面"，
   一旦被导入，整个字形库都会进按需闭包（蓝图 ui/components/icons.md）。 */
import { ArrowDownIcon } from "./icon-arrow-down";
import { ArrowLeftIcon } from "./icon-arrow-left";
import { ArrowRightIcon } from "./icon-arrow-right";
import { ArrowUpIcon } from "./icon-arrow-up";
import { ArrowUpDownIcon } from "./icon-arrow-up-down";
import { CalendarIcon } from "./icon-calendar";
import { CheckIcon } from "./icon-check";
import { CopyIcon } from "./icon-copy";
import { GripVerticalIcon } from "./icon-grip-vertical";
import { ChevronDownIcon } from "./icon-chevron-down";
import { ChevronLeftIcon } from "./icon-chevron-left";
import { ChevronRightIcon } from "./icon-chevron-right";
import { ChevronUpIcon } from "./icon-chevron-up";
import { ChevronsLeftIcon } from "./icon-chevrons-left";
import { ChevronsRightIcon } from "./icon-chevrons-right";
import { CircleAlertIcon } from "./icon-circle-alert";
import { CircleCheckIcon } from "./icon-circle-check";
import { CircleXIcon } from "./icon-circle-x";
import { CircleInfoIcon } from "./icon-circle-info";
import { CircleHelpIcon } from "./icon-circle-help";
import { EyeIcon } from "./icon-eye";
import { EyeOffIcon } from "./icon-eye-off";
import { ListFilterIcon } from "./icon-list-filter";
import { Loader2Icon } from "./icon-loader2";
import { MinusIcon } from "./icon-minus";
import { RotateCcwIcon } from "./icon-rotate-ccw";
import { ThumbsUpIcon } from "./icon-thumbs-up";
import { ThumbsDownIcon } from "./icon-thumbs-down";
import { MoreHorizontalIcon } from "./icon-more-horizontal";
import { MoveHorizontalIcon } from "./icon-move-horizontal";
import { PlusIcon } from "./icon-plus";
import { SearchIcon } from "./icon-search";
import { SparkleIcon } from "./icon-sparkle";
import { TriangleAlertIcon } from "./icon-triangle-alert";
import { XIcon } from "./icon-x";

export {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpDownIcon,
  CalendarIcon,
  CheckIcon,
  CopyIcon,
  GripVerticalIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleXIcon,
  CircleInfoIcon,
  CircleHelpIcon,
  EyeIcon,
  EyeOffIcon,
  ListFilterIcon,
  Loader2Icon,
  MinusIcon,
  RotateCcwIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  MoreHorizontalIcon,
  MoveHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SparkleIcon,
  TriangleAlertIcon,
  XIcon,
};

export type IconName =
  | "arrowDown" | "arrowLeft" | "arrowRight" | "arrowUp" | "arrowUpDown"
  | "calendar" | "check" | "chevronDown" | "chevronLeft" | "chevronRight" | "chevronUp"
  | "chevronsLeft" | "chevronsRight" | "circleAlert" | "circleCheck" | "circleHelp" | "circleInfo" | "circleX" | "eye" | "eyeOff"
  | "gripVertical" | "listFilter" | "loader" | "minus" | "moreHorizontal" | "moveHorizontal" | "plus"
  | "search" | "sparkle" | "triangleAlert" | "close"
  | "copy" | "rotateCcw" | "thumbsDown" | "thumbsUp";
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
} satisfies Record<IconName, typeof ArrowDownIcon>;

export const sourceNames: Record<IconName, string> = {
  arrowDown: "ArrowDown",
  arrowLeft: "ArrowLeft",
  arrowRight: "ArrowRight",
  arrowUp: "ArrowUp",
  arrowUpDown: "ArrowUpDown",
  calendar: "Calendar",
  check: "Check",
  chevronDown: "ChevronDown",
  chevronLeft: "ChevronLeft",
  chevronRight: "ChevronRight",
  chevronUp: "ChevronUp",
  chevronsLeft: "ChevronsLeft",
  chevronsRight: "ChevronsRight",
  circleAlert: "CircleAlert",
  circleCheck: "CircleCheck",
  circleInfo: "CircleInfo",
  circleHelp: "CircleHelp",
  circleX: "CircleX",
  eye: "Eye",
  eyeOff: "EyeOff",
  gripVertical: "GripVertical",
  listFilter: "ListFilter",
  loader: "Loader2",
  minus: "Minus",
  moreHorizontal: "MoreHorizontal",
  moveHorizontal: "MoveHorizontal",
  plus: "Plus",
  search: "Search",
  sparkle: "Sparkle",
  triangleAlert: "TriangleAlert",
  close: "X",
  copy: "Copy",
  rotateCcw: "RotateCcw",
  thumbsDown: "ThumbsDown",
  thumbsUp: "ThumbsUp",
};

