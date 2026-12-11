/* 字形面：每个字形各自一个文件（icon-*.tsx），此处只做再导出与名字表。
   消费者应直接从 icon-<字形>.tsx 引字形，别从这里取——这个文件是"全量面"，
   一旦被导入，整个字形库都会进按需闭包（蓝图 ui/components/icons.md）。 */
import { ArrowDown } from "./icon-arrow-down";
import { ArrowLeft } from "./icon-arrow-left";
import { ArrowRight } from "./icon-arrow-right";
import { ArrowUp } from "./icon-arrow-up";
import { ArrowUpDown } from "./icon-arrow-up-down";
import { Calendar } from "./icon-calendar";
import { Check } from "./icon-check";
import { Copy } from "./icon-copy";
import { GripVertical } from "./icon-grip-vertical";
import { ChevronDown } from "./icon-chevron-down";
import { ChevronLeft } from "./icon-chevron-left";
import { ChevronRight } from "./icon-chevron-right";
import { ChevronUp } from "./icon-chevron-up";
import { ChevronsLeft } from "./icon-chevrons-left";
import { ChevronsRight } from "./icon-chevrons-right";
import { CircleAlert } from "./icon-circle-alert";
import { CircleCheck } from "./icon-circle-check";
import { CircleX } from "./icon-circle-x";
import { CircleInfo } from "./icon-circle-info";
import { CircleHelp } from "./icon-circle-help";
import { Eye } from "./icon-eye";
import { EyeOff } from "./icon-eye-off";
import { ListFilter } from "./icon-list-filter";
import { Loader2 } from "./icon-loader2";
import { Minus } from "./icon-minus";
import { RotateCcw } from "./icon-rotate-ccw";
import { ThumbsUp } from "./icon-thumbs-up";
import { ThumbsDown } from "./icon-thumbs-down";
import { MoreHorizontal } from "./icon-more-horizontal";
import { MoveHorizontal } from "./icon-move-horizontal";
import { Plus } from "./icon-plus";
import { Search } from "./icon-search";
import { Sparkle } from "./icon-sparkle";
import { TriangleAlert } from "./icon-triangle-alert";
import { X } from "./icon-x";

export {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Calendar,
  Check,
  Copy,
  GripVertical,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  CircleInfo,
  CircleHelp,
  Eye,
  EyeOff,
  ListFilter,
  Loader2,
  Minus,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  MoveHorizontal,
  Plus,
  Search,
  Sparkle,
  TriangleAlert,
  X,
};

export type IconName =
  | "arrowDown" | "arrowLeft" | "arrowRight" | "arrowUp" | "arrowUpDown"
  | "calendar" | "check" | "chevronDown" | "chevronLeft" | "chevronRight" | "chevronUp"
  | "chevronsLeft" | "chevronsRight" | "circleAlert" | "circleCheck" | "circleHelp" | "circleInfo" | "circleX" | "eye" | "eyeOff"
  | "gripVertical" | "listFilter" | "loader" | "minus" | "moreHorizontal" | "moveHorizontal" | "plus"
  | "search" | "sparkle" | "triangleAlert" | "close"
  | "copy" | "rotateCcw" | "thumbsDown" | "thumbsUp";
export const icons = {
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  arrowUpDown: ArrowUpDown,
  calendar: Calendar,
  check: Check,
  chevronDown: ChevronDown,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronUp: ChevronUp,
  chevronsLeft: ChevronsLeft,
  chevronsRight: ChevronsRight,
  circleAlert: CircleAlert,
  circleCheck: CircleCheck,
  circleInfo: CircleInfo,
  circleHelp: CircleHelp,
  circleX: CircleX,
  eye: Eye,
  eyeOff: EyeOff,
  gripVertical: GripVertical,
  listFilter: ListFilter,
  loader: Loader2,
  minus: Minus,
  moreHorizontal: MoreHorizontal,
  moveHorizontal: MoveHorizontal,
  plus: Plus,
  search: Search,
  sparkle: Sparkle,
  triangleAlert: TriangleAlert,
  close: X,
  copy: Copy,
  rotateCcw: RotateCcw,
  thumbsDown: ThumbsDown,
  thumbsUp: ThumbsUp,
} satisfies Record<IconName, typeof ArrowDown>;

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

