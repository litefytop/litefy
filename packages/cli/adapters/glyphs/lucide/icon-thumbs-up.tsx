/* 字形文件：icon-thumbs-up（lucide 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   lucide 面：内联 SVG（零 npm 依赖），数据与站点自用字形同源。 */
import type { ComponentProps } from "react";

export function ThumbsUpIcon({ className, children, ...rest }: ComponentProps<"svg">) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={!children && !a11y ? "true" : undefined}
      className={className}
      {...rest}
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      {children}
    </svg>
  );
}
