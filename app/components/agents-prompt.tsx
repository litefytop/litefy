"use client";

import { useLocation } from "react-router";
import { CodeSurface } from "@/components/docs-codeblock";
import { stripSchemePrefix } from "@/lib/style-templates";
import { bootstrapPrompt } from "../../packages/cli/src/prompt/text";

const LABELS = {
  en: { copyPrompt: "Copy prompt" },
  zh: { copyPrompt: "复制 prompt" },
} as const;

export function AgentPrompt() {
  const zh = stripSchemePrefix(useLocation().pathname).startsWith("/zh");
  const prompt = bootstrapPrompt(zh ? "zh" : "en");

  return (
    <CodeSurface code={prompt} label={LABELS[zh ? "zh" : "en"].copyPrompt}>
      <pre className="overflow-x-auto rounded-lg border border-border py-3 pe-[calc(var(--height-control)+var(--spacing)*3)] ps-4 font-mono text-[0.8125rem] leading-[1.7] text-foreground">
        <code>{prompt}</code>
      </pre>
    </CodeSurface>
  );
}