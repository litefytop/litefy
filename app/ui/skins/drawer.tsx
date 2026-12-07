import { Drawer as DrawerHeadless } from "../components/drawer";
import type { DrawerProps, DrawerPlacement, DrawerSize, DrawerOrientation } from "../components/drawer";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses =
  "group/drawer h-dvh w-full max-w-none max-h-none m-0 border-0 bg-transparent p-0 text-inherit outline-none " +
  "overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none]";

const stageSlots: Record<DrawerPlacement, string> = {
  left: "items-stretch justify-items-start",
  right: "items-stretch justify-items-end",
  top: "items-start justify-items-stretch",
  bottom: "items-end justify-items-stretch",
};

const panelPlacementSlots: Record<DrawerPlacement, string> = {
  left: "h-full flex-row-reverse",
  right: "h-full flex-row",
  top: "w-full flex-col-reverse",
  bottom: "w-full flex-col",
};

const widthSlots: Record<DrawerSize, string> = {
  sm: "w-[20rem] max-w-[80vw]",
  md: "w-[24rem] max-w-[80vw]",
  lg: "w-[32rem] max-w-[80vw]",
};
const heightSlots: Record<DrawerSize, string> = {
  sm: "h-[20rem] max-h-full",
  md: "h-[24rem] max-h-full",
  lg: "h-[32rem] max-h-full",
};

const dragSlots: Record<DrawerOrientation, string> = {
  horizontal: "h-full w-4 border-x-frame border-x-border before:h-12 before:w-1",
  vertical: "h-4 w-full border-y-frame border-y-border before:h-1 before:w-12",
};

export interface DrawerSurfaceClasses {
  root: string;
  stage: string;
  wrapper: string;
  drag: string;
  content: string;
}

export function drawerSurfaceClasses(placement: DrawerPlacement, size: DrawerSize): DrawerSurfaceClasses {
  const orientation: DrawerOrientation =
    placement === "left" || placement === "right" ? "horizontal" : "vertical";
  return {
    root: rootClasses,
    stage: /* @__PURE__ */ cn("grid h-[calc(100dvh+1px)] w-full", stageSlots[placement]),
    wrapper: /* @__PURE__ */ cn(
      "@container flex min-w-0 min-h-0 overflow-hidden rounded-xl",
      "border-frame border-border bg-popover text-popover-foreground shadow-elevated",
      "data-[static]:duration-md data-[static]:ease-frame " +
      "group-data-[duration=sm]/drawer:data-[static]:duration-sm! " +
      "group-data-[duration=lg]/drawer:data-[static]:duration-lg!",
      panelPlacementSlots[placement],
      orientation === "horizontal" ? widthSlots[size] : heightSlots[size],
    ),
    drag: /* @__PURE__ */ cn(
      "flex shrink-0 items-center justify-center before:content-[''] before:rounded-sm",
      dragSlots[orientation],
    ),
    content: /* @__PURE__ */ cn(
      "flex min-h-0 min-w-0 flex-1 flex-col overflow-auto text-base leading-body",
      orientation === "vertical" && "items-center",
    ),
  };
}

export function Drawer({ classNames, className, placement = "right", size = "md", ...props }: DrawerProps) {
  const surface = drawerSurfaceClasses(placement, size);
  return (
    <DrawerHeadless
      {...props}
      placement={placement}
      size={size}
      className={/* @__PURE__ */ cn(surface.root, className)}
      classNames={mergeSlots({ stage: surface.stage, wrapper: surface.wrapper, drag: surface.drag, content: surface.content }, classNames)}
    />
  );
}