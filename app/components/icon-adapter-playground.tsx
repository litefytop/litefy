"use client";

import * as React from "react";
import { useParams } from "react-router";
import * as lucideAdapter from "../../packages/cli/adapters/glyphs/lucide";
import * as tablerAdapter from "../../packages/cli/adapters/glyphs/tabler";
import * as phosphorAdapter from "../../packages/cli/adapters/glyphs/phosphor";
import { Button } from "@/ui/skins";
import { copyText } from "../lib/clipboard";

type IconSet = typeof lucideAdapter;

const sets: Record<"lucide" | "tabler" | "phosphor", IconSet> = {
  lucide: lucideAdapter as unknown as IconSet,
  tabler: tablerAdapter as unknown as IconSet,
  phosphor: phosphorAdapter as unknown as IconSet,
};

const contractOrder = Object.keys(lucideAdapter.icons);

const labels = {
  zh: {
    title: "图标库预览",
    desc: (n: number) =>
      `三套图标库共用同一组 ${n} 个字形，点图标复制组件里用的导出名；图标库在 \`litefy init\` 时一次选定，换库须删 \`litefy.json\` 重跑 init。`,
    copied: "已复制",
    lucide: "lucide（默认）",
    tabler: "tabler",
    phosphor: "phosphor",
  },
  en: {
    title: "Icon library preview",
    desc: (n: number) =>
      `All three libraries share the same ${n} glyphs — click an icon to copy the export name used in components. The icon library is picked once at \`litefy init\`; to switch, delete \`litefy.json\` and run init again.`,
    copied: "Copied!",
    lucide: "lucide (default)",
    tabler: "tabler",
    phosphor: "phosphor",
  },
} as const;

const glyphEntries = (set: IconSet) =>
  contractOrder.map(
    (name) =>
      [
        name,
        (set.icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name],
      ] as [string, React.ComponentType<{ className?: string }>],
  );

const humpParts = (label: string) => label.split(/(?=[A-Z])/u).filter(Boolean);

const HumpLabel = ({ label }: { label: string }) => (
  <>
    {humpParts(label).map((part, i) => (
      <React.Fragment key={part}>
        {i > 0 ? <wbr /> : null}
        {part}
      </React.Fragment>
    ))}
  </>
);

export function IconAdapterPlayground() {
  const { lang } = useParams<{ lang?: string }>();
  const zh = lang === "zh";
  const t = labels[zh ? "zh" : "en"];
  const [mode, setMode] = React.useState<"lucide" | "tabler" | "phosphor">("lucide");
  const [copied, setCopied] = React.useState<string | null>(null);
  const copiedTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const g = sets[mode];
  React.useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const copyLabel = async (label: string) => {
    if (!(await copyText(label))) return;
    clearTimeout(copiedTimer.current);
    setCopied(label);
    copiedTimer.current = setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="not-typography mt-6 flex flex-col gap-4">
      <p className="m-0 text-sm text-foreground">{t.desc(contractOrder.length)}</p>
      <div className="flex items-center gap-2" role="group" aria-label={t.title}>
        {(["lucide", "tabler", "phosphor"] as const).map((key) => (
          <Button
            key={key}
            type="button"
            data-variant={mode === key ? "primary" : "outline"}
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
          >
            {t[key]}
          </Button>
        ))}
      </div>
      <div
        className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] justify-items-center gap-x-1 gap-y-2"
        aria-label={t.title}
        data-adapter={mode}
      >
        {glyphEntries(g).map(([name, Icon]) => {
          const label = (g.exportNames as Record<string, string>)[name] ?? name;
          return (
            <Button
              key={name}
              type="button"
              data-variant="text"
              onClick={() => copyLabel(label)}
              className="group h-auto w-36 shrink-0 flex-col gap-1 px-0 py-1 text-center hover:no-underline [&_svg]:size-6"
            >
              <span
                aria-hidden
                className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground shadow-frame transition-colors group-hover:border-primary"
              >
                <Icon />
              </span>
              <span className="block w-36 shrink-0 self-center whitespace-normal break-words text-center font-mono text-xs leading-tight">
                {copied === label ? t.copied : <HumpLabel label={label} />}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
