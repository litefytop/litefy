import { Watermark as WatermarkHeadless } from "../components/watermark";
import type { WatermarkProps } from "../components/watermark";
import { cn } from "../utils/cn";


const rootClasses = "relative overflow-hidden";

export function Watermark({ className, ...props }: WatermarkProps) {
  return <WatermarkHeadless {...props} className={/* @__PURE__ */ cn(rootClasses, className)} />;
}
