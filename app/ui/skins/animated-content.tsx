import { AnimatedContent as AnimatedContentHeadless } from "../components/animated-content";
import type { AnimatedContentProps } from "../components/animated-content";
import { cn } from "../utils/cn";

const outBaseClasses =
  "transition-[translate,opacity] ease-frame duration-lg " +
  "data-[duration=sm]:duration-sm data-[duration=md]:duration-md " +
  "data-[state=out]:opacity-0";
const outUpClasses =
  "data-[direction=up]:data-[state=out]:translate-y-(--animated-content-distance)";
const outDownClasses =
  "data-[direction=down]:data-[state=out]:-translate-y-(--animated-content-distance)";
const outLeftClasses =
  "data-[direction=left]:data-[state=out]:translate-x-(--animated-content-distance)";
const outRightClasses =
  "data-[direction=right]:data-[state=out]:-translate-x-(--animated-content-distance)";

const directionClasses: Record<NonNullable<AnimatedContentProps["direction"]>, string> = {
  up: outUpClasses,
  down: outDownClasses,
  left: outLeftClasses,
  right: outRightClasses,
};

export function AnimatedContent({ direction = "up", className, ...props }: AnimatedContentProps) {
  return (
    <AnimatedContentHeadless
      {...props}
      direction={direction}
      className={/* @__PURE__ */ cn(outBaseClasses, directionClasses[direction], className)}
    />
  );
}