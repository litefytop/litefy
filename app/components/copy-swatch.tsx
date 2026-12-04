"use client";
import * as React from "react";
import { Check } from "@/components/icons";
import { useSiteSkin } from "./site-skin";
import { copyText } from "@/lib/clipboard";

export function useTokenRaw(tokens: readonly { token: string }[]) {
  const [raws, setRaws] = React.useState<Record<string, string>>({});
  React.useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setRaws(
        Object.fromEntries(tokens.map(({ token }) => [token, cs.getPropertyValue(token).trim()])),
      );
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-brand", "data-muted"],
    });
    return () => mo.disconnect();
  }, [tokens]);
  return raws;
}

export function CopySwatch({
  value,
  copiedLabel,
  children,
  className,
  style,
}: {
  value: string;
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
      disabled={!value}
      title={value || undefined}
      onClick={() => {
        if (!value) return;
        void copyText(value).then((ok) => {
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
