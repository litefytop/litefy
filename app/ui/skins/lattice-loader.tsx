import { LatticeLoader as LatticeLoaderHeadless } from "../components/lattice-loader";
import type { LatticeLoaderProps } from "../components/lattice-loader";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses =
  "group/lattice inline-flex items-center gap-x-3 text-sm leading-5 font-field text-foreground";

const latticeClasses = "relative inline-grid gap-1";

export const latticeLoaderRootClasses = rootClasses;

const cellClasses = /* @__PURE__ */ cn(
  "size-1.5 rounded-pill bg-muted transition-colors duration-sm",
  "group-data-[shape=square]/lattice:rounded-none",
  "motion-safe:group-data-[status=working]/lattice:animate-lattice",
  "group-data-[status=done]/lattice:bg-background group-data-[status=error]/lattice:bg-background",
  "data-[hole=true]:invisible",
);

const markBaseClasses =
  "pointer-events-none absolute inset-0 m-auto size-5 text-success-independent opacity-0 " +
  "transition-[opacity,filter] duration-sm";
const markStatusShowClasses =
  "data-[status=done]:opacity-100 data-[status=error]:opacity-100 " +
  "data-[status=working]:blur-xs";

const markClasses = /* @__PURE__ */ cn(
  markBaseClasses,
  "data-[status=error]:text-destructive-independent",
  markStatusShowClasses,
);

const timerClasses = "shrink-0 font-mono text-xs leading-4 text-foreground tabular-nums";

const skinClassNames = {
  lattice: latticeClasses,
  cell: cellClasses,
  mark: markClasses,
  timer: timerClasses,
};

export const latticeLoaderClasses = skinClassNames;

const labelClasses = "min-w-0 whitespace-nowrap";

type VerbNode = LatticeLoaderProps["label"];

const wrapVerb = (text: VerbNode, fallback: string): VerbNode =>
  text === undefined
    ? <span className={labelClasses}>{fallback}</span>
    : typeof text === "string"
      ? text
        ? <span className={labelClasses}>{text}</span>
        : text
      : text;

export function LatticeLoader({ className, classNames, label, doneLabel, errorLabel, ...props }: LatticeLoaderProps) {
  return (
    <LatticeLoaderHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      label={wrapVerb(label, "Thinking")}
      doneLabel={wrapVerb(doneLabel, "Done in")}
      errorLabel={wrapVerb(errorLabel, "Failed after")}
      classNames={mergeSlots(skinClassNames, classNames)}
    />
  );
}
