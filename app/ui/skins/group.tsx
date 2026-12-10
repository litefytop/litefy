import { Group as GroupHeadless } from "../components/group";
import type { GroupProps } from "../components/group";
import { cn } from "../utils/cn";

// 按钮簇形态（唯一形态：分段 chip 簇，demo 展示按钮簇；字段框形态见 ./field）
const rootClasses =
  "grid w-fit grid-flow-col auto-cols-fr *:min-w-0 rounded-md shadow-frame " +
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
