import { Sidebar as SidebarHeadless } from "../components/sidebar";
import type { SidebarProps } from "../components/sidebar";
import { cn } from "../utils/cn";


const rootClasses =
  "flex flex-col h-full overflow-hidden bg-muted data-[open=false]:hidden";

export function Sidebar({ className, ...props }: SidebarProps) {
  return <SidebarHeadless {...props} className={/* @__PURE__ */ cn(rootClasses, className)} />;
}
