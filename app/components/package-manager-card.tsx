import { Check, Copy, Terminal } from "@/components/icons";
import { useSiteSkin } from "./site-skin";
import { copyText } from "@/lib/clipboard";
import { labelsOf } from "@/lib/shared";
import { siteDefaultLanguage } from "@/lib/i18n";
import { useParams } from "react-router";
import { useState } from "react";

const LABELS = {
  en: { copyCommand: "Copy command" },
  zh: { copyCommand: "复制命令" },
} as const;

interface PackageManagerCardProps {
  command: string;
  className?: string;
}

export function PackageManagerCard({ command, className }: PackageManagerCardProps) {
  const { Tabs, Button, cn } = useSiteSkin();
  const params = useParams<{ lang?: string }>();
  const locale = params.lang || siteDefaultLanguage;
  const [active, setActive] = useState("npm");
  const [copied, setCopied] = useState(false);

  const list = [
    { key: "npm", prefix: "npx " },
    { key: "yarn", prefix: "yarn dlx " },
    { key: "pnpm", prefix: "pnpm dlx " },
    { key: "bun", prefix: "bunx --bun " },
  ];
  const current = list.find((item) => item.key === active) ?? list[0];

  const handleCopy = async () => {
    if (!(await copyText(`${current.prefix}${command}`))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("relative my-4", className)}>
      <Tabs
        variant="line"
        value={active}
        onValueChange={setActive}
        options={list.map((item) => ({
          value: item.key,
          label: item.key,
          content: (
            <span className="break-all font-mono text-sm text-foreground">
              {`${item.prefix}${command}`}
            </span>
          ),
        }))}
        className="overflow-hidden rounded-xl border bg-background"
        classNames={{ list: "pe-12 ps-11" }}
        {...labelsOf("tabsScroll", locale)}
      />
      <Terminal
        aria-hidden
        className="absolute left-3 top-[calc(var(--height-control)/2)] size-4 -translate-y-1/2 text-foreground"
      />
      <Button
        type="button"
        data-variant="text"
        className="absolute right-2 top-[calc(var(--height-control)/2)] z-10 -translate-y-1/2"
        onClick={handleCopy}
        aria-label={LABELS[locale === "zh" ? "zh" : "en"].copyCommand}
        icon={
          copied ? (
            <Check className="size-4 text-success-independent" aria-hidden />
          ) : (
            <Copy className="size-4" aria-hidden />
          )
        }
      />
    </div>
  );
}
