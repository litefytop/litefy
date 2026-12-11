import { cn } from "../utils/cn";

/* 键盘提示车道共享串（蓝图 skins/hint.md）：面板 footer 车道、浮动键帽车道；
   键帽形体走共享 kbd 工具类（schemes/kbd.md），配色单一正本在本文件。
   文档流组件不设键盘提示（用户定 2026-12-11）。 */

export const hintKeyClasses = "kbd bg-muted text-muted-foreground";

export const hintRowClasses =
  "flex items-center gap-x-2 text-xs text-foreground";

export const hintFooterClasses = /* @__PURE__ */ cn(
  "flex items-center gap-x-3 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);

export const hintFloatClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 hidden pointer-fine:min-sm:flex opacity-0 peer-focus-visible:opacity-100";
