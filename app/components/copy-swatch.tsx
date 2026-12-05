"use client";
import * as React from "react";
import { Check } from "@/components/icons";
import { useSiteSkin } from "./site-skin";
import { copyText } from "@/lib/clipboard";

/* Reads a semantic token's raw value off the root element at call time — never
   converted to HEX, so a copy always matches the token definition verbatim. */
function readTokenRaw(token: string) {
  if (typeof window === "undefined") return "";
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

export function CopySwatch({
  token,
  copiedLabel,
  children,
  className,
  style,
}: {
  token: string;
  copiedLabel: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const { Button, cn } = useSiteSkin();
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <Button
      data-variant="text"
      title={token}
      aria-label={`${token} — ${copiedLabel}`}
      onClick={() => {
        void copyText(readTokenRaw(token)).then((ok) => {
          if (!ok) return;
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 3000);
          return undefined;
        });
      }}
      className={cn("relative px-0 text-start hover:no-underline", className)}
      style={style}
    >
      {children}
      {copied && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-success text-success-foreground">
            <Check />
          </span>
        </span>
      )}
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </Button>
  );
}