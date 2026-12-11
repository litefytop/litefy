"use client";
import type { Root } from "fumadocs-core/page-tree";
import { ChevronDown } from "@/components/icons";
import * as React from "react";
import { gitConfig, siteUrl } from "../lib/shared";
import { copyText } from "../lib/clipboard";
import { useSiteSkin } from "./site-skin";
import { DocsPageNav } from "./docs-page-nav";
import { RelatedComponents } from "./related-components";

const LABELS = {
  en: {
    open: "Open",
    viewMarkdown: "View as Markdown",
    openInChatGPT: "Open in ChatGPT",
    openInClaude: "Open in Claude",
    openInGitHub: "Open in GitHub",
    copied: "Copied!",
    copyMarkdown: "Copy Markdown",
  },
  zh: {
    open: "打开",
    viewMarkdown: "查看 Markdown",
    openInChatGPT: "在 ChatGPT 打开",
    openInClaude: "在 Claude 打开",
    openInGitHub: "在 GitHub 打开",
    copied: "已复制",
    copyMarkdown: "复制 Markdown",
  },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

export function DocsArticle({
  title,
  description,
  locale,
  markdownUrl,
  githubPath,
  tree,
  slug,
  children,
}: {
  title: string;
  description?: string;
  locale: string;
  markdownUrl?: string;
  githubPath?: string;
  tree?: Root;
  /* 组件条目的 slug（如 data-table）：有正反依赖时在正文末尾出「相关组件」模块 */
  slug?: string;
  children: React.ReactNode;
}) {
  const { Button, DropdownMenu } = useSiteSkin();
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    if (!markdownUrl) return;
    if (await copyText(markdownUrl)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <article className="typography min-w-0 mx-auto w-full max-w-160 [&>*:first-child]:mt-0 [&>blockquote]:mt-5 [&>blockquote]:max-w-[40em] [&>div>table]:w-full [&>div>table]:border-collapse [&>div>table]:text-sm [&>div>table_td]:border [&>div>table_td]:p-2 [&>div>table_td]:wrap-anywhere [&>div>table_th]:border [&>div>table_th]:bg-muted [&>div>table_th]:text-muted-foreground [&>div>table_th]:p-2 [&>div>table_th]:text-start [&>div>table_th]:wrap-anywhere [&>div:has(>table)]:mt-5 [&>h2]:mt-14 [&>h3]:mt-11 [&>h4]:mt-8 [&>h5]:mt-8 [&>h6]:mt-8 [&>h2]:mb-5 [&>h3]:mb-5 [&>h4]:mb-5 [&>h5]:mb-5 [&>h6]:mb-5 [&>hr]:mb-8 [&>hr]:mt-8 [&>ol]:mt-5 [&>ol]:max-w-[40em] [&>p]:mt-5 [&>p]:max-w-[40em] [&>ul]:mt-5 [&>ul]:max-w-[40em] [&>ol>li+li]:mt-1.5 [&>ul>li+li]:mt-1.5">
      <h1
        style={{ marginBlockEnd: "calc(var(--spacing) * 2)" }}
      >
        {title}
      </h1>
      {description && (
        <p
          className="m-0 scroll-mt-20 text-foreground text-base leading-6 sm:text-lg sm:leading-7"
          style={{ marginBlockEnd: "calc(var(--spacing) * 4)" }}
        >
          {description}
        </p>
      )}
      <div
        className="flex flex-wrap items-center gap-2 border-b"
        style={{ marginBlockEnd: "calc(var(--spacing) * 6)", paddingBlockEnd: "calc(var(--spacing) * 6)" }}
      >
        {markdownUrl && (
          <Button data-variant="outline" onClick={copy}>
            {labelsOf(locale)[copied ? "copied" : "copyMarkdown"]}
          </Button>
        )}
        {markdownUrl && (
          <DropdownMenu
            alignX="end"
            trigger={
              <>
                {labelsOf(locale).open}
                <ChevronDown className="size-4" aria-hidden />
              </>
            }
            items={[
              {
                label: labelsOf(locale).viewMarkdown,
                onClick: () => window.open(markdownUrl, "_blank", "noreferrer"),
              },
              {
                label: labelsOf(locale).openInChatGPT,
                onClick: () =>
                  window.open(
                    `https://chatgpt.com/?hints=search&q=${encodeURIComponent(`Read this docs page in full, then answer my questions about it: ${siteUrl}${markdownUrl}`)}`,
                    "_blank",
                    "noreferrer",
                  ),
              },
              {
                label: labelsOf(locale).openInClaude,
                onClick: () =>
                  window.open(
                    `https://claude.ai/new?q=${encodeURIComponent(`Read this docs page in full, then answer my questions about it: ${siteUrl}${markdownUrl}`)}`,
                    "_blank",
                    "noreferrer",
                  ),
              },
              ...(githubPath
                ? [
                    {
                      label: labelsOf(locale).openInGitHub,
                      onClick: () =>
                        window.open(
                          `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/${githubPath}`,
                          "_blank",
                          "noreferrer",
                        ),
                    },
                  ]
                : []),
            ]}
          />
        )}
      </div>
      {children}
      <RelatedComponents locale={locale} slug={slug} />
      {tree && <DocsPageNav tree={tree} />}
    </article>
  );
}
