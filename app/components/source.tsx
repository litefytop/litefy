"use client";

import { useMemo, useState } from "react";
import { useParams } from "react-router";
import registry from "../../packages/cli/registry.json";
import { FileCode, Folder, ChevronLeft } from "@/components/icons";
import { siteDefaultLanguage } from "@/lib/i18n";
import type { HighlightedCode } from "@/lib/highlight-code";
import { LazyCodeStage } from "./docs-codeblock";
import { useSiteSkin } from "./site-skin";

interface RegistryEntry {
  type: string;
  url: string;
}

const LABELS = {
  en: {
    headless: "Headless",
    skin: "Skin",
    stylesheet: "Stylesheet",
   noSource: "No source to show",
    backToFileList: "Back to file list",
    back: "Back",
  },
  zh: {
    headless: "无样式骨架",
    skin: "皮肤",
    stylesheet: "样式入口",
   noSource: "没有可展示的源码",
    backToFileList: "返回文件列表",
    back: "返回",
  },
} as const;

export const UI_ROOT = "app/ui/";

const entries = registry as Record<string, RegistryEntry>;

const rawFiles: Record<string, () => Promise<HighlightedCode>> = {};
for (const glob of [
  import.meta.glob("../ui/components/*.@(tsx|ts)", { query: "?highlight&import", import: "default" }),
  import.meta.glob("../ui/utils/*.@(tsx|ts)", { query: "?highlight&import", import: "default" }),
  import.meta.glob("../ui/skins/*.@(tsx|ts)", { query: "?highlight&import", import: "default" }),
  import.meta.glob("../ui/schemes/*.css", { query: "?highlight&import", import: "default" }),
  import.meta.glob("../ui/schemes/*/index.css", { query: "?highlight&import", import: "default" }),
]) {
  for (const [key, load] of Object.entries(glob)) {
    rawFiles[key.replace("../ui/", UI_ROOT)] = load as () => Promise<HighlightedCode>;
  }
}

function registryPath(key: string): string {
  const entry = entries[key];
  if (!entry) return "";
  const at = entry.url.indexOf(`/${UI_ROOT}`);
  return at === -1 ? "" : entry.url.slice(at + 1);
}

function skinPath(dir: string, base: string): string {
  for (const ext of [".tsx", ".ts"]) {
    if (rawFiles[`${dir}${base}${ext}`]) return `${dir}${base}${ext}`;
  }
  return "";
}

interface SourceProps {
  name: string;
  className?: string;
}

interface FileSourceProps {
  paths: string[];
  className?: string;
}

export function FileSource({ paths, className }: FileSourceProps) {
  const { Button, cn } = useSiteSkin();
  const zh = (useParams<{ lang?: string }>().lang ?? siteDefaultLanguage) === "zh";
  const [picked, setPicked] = useState("");
  const [previewing, setPreviewing] = useState(false);
  const active = paths.includes(picked) ? picked : paths[0] ?? "";

  const groups = [
    { label: LABELS[zh ? "zh" : "en"].headless, files: paths.filter((p) => p.includes("/components/") || p.includes("/utils/")) },
    { label: LABELS[zh ? "zh" : "en"].skin, files: paths.filter((p) => p.includes("/skins/")) },
    { label: LABELS[zh ? "zh" : "en"].stylesheet, files: paths.filter((p) => p.endsWith(".css")) },
  ].filter((group) => group.files.length > 0);

  if (paths.length === 0) {
    return (
      <div className={cn("not-typography p-4 text-sm text-foreground", className)}>
        {LABELS[zh ? "zh" : "en"].noSource}
      </div>
    );
  }

  if (!previewing) {
    return (
      <div className={cn("not-typography flex flex-col", className)}>
        <div className="flex items-center gap-2 border-b border-border p-3">
          <p className="flex items-center gap-2 font-mono text-xs text-foreground">
            <Folder className="size-4" aria-hidden />
            {UI_ROOT}
          </p>
        </div>
        <ul className="flex flex-col gap-3 p-3">
          {groups.map((group) => (
            <li key={group.label} className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-widest text-foreground">{group.label}</p>
              <ul className="flex flex-col gap-1">
                {group.files.map((path) => (
                  <li key={path}>
                    <Button
                      type="button"
                      data-variant="text"
                      onClick={() => {
                        setPicked(path);
                        setPreviewing(true);
                      }}
                      className="flex w-full min-w-0 items-center justify-start gap-2 rounded-sm px-2 py-1 text-left font-mono text-xs normal-case"
                    >
                      <FileCode className="size-4 shrink-0" aria-hidden />
                      {path.slice(UI_ROOT.length)}
                    </Button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className={cn("not-typography flex h-128 flex-col", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-border p-3">
        <p className="flex min-w-0 items-center gap-2 font-mono text-xs text-foreground">
          <FileCode className="size-4 shrink-0" aria-hidden />
          <span className="truncate">{active.slice(UI_ROOT.length)}</span>
        </p>
        <Button
          type="button"
          icon={<ChevronLeft className="size-4" aria-hidden />}
          data-variant="text"
          onClick={() => setPreviewing(false)}
          aria-label={LABELS[zh ? "zh" : "en"].backToFileList}
          className="shrink-0 gap-1 px-2 text-xs"
        >
          {LABELS[zh ? "zh" : "en"].back}
        </Button>
      </div>
      <div className="min-h-0 min-w-0 flex-1 overflow-hidden p-3">
        <LazyCodeStage load={rawFiles[active]} className="h-full! aspect-auto!" />
      </div>
    </div>
  );
}


export function Source({ name, className }: SourceProps) {
  const paths = useMemo(() => {
    const fromRegistry = registryPath(name);
    const skin = skinPath(`${UI_ROOT}skins/`, name);
    return [...new Set([fromRegistry, skin])].filter((path) => path && rawFiles[path]);
  }, [name]);
  return <FileSource paths={paths} className={className} />;
}
