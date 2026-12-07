import { Group as GroupHeadless } from "../components/group";
import type { GroupProps } from "../components/group";
import { cn } from "../utils/cn";


const rootClasses =
  "grid w-fit grid-flow-col auto-cols-fr *:min-w-0 rounded-pill shadow-frame " +
  "[&>*]:shadow-none! [&>*:hover]:translate-none! [&>*+*]:-ms-px " +
  "[&>*:not(:first-child):not(:last-child)]:rounded-none " +
  "[&>*:first-child:not(:last-child)]:rounded-e-none " +
  "[&>*:last-child:not(:first-child)]:rounded-s-none";

export function Group({ className, children, ...props }: GroupProps) {
  return (
    <GroupHeadless {...props} className={/* @__PURE__ */ cn(rootClasses, className)}>
      {children}
    </GroupHeadless>
  );
}
