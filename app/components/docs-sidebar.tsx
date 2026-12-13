"use client";
import { type Folder, type Item, type Root, type Separator } from "fumadocs-core/page-tree";
import { PanelLeft, X } from "@/components/icons";
import { Github } from "@/components/icons";
import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router";
import logoRaw from "../assets/logo.svg?raw";
import { appName, gitConfig } from "../lib/shared";
import { stripSchemePrefix, toSchemeHref } from "../lib/style-templates";
import { type TreeNodeConfig } from "@/ui";
import { useSiteSkin } from "./site-skin";
import { AppearancePanel } from "./appearance-panel";
import { DocsSearchTrigger } from "./docs-search";
import { LangSwitch } from "./shell-header";

type TreeNode = Folder | Item | Separator;

const LABELS = {
  en: { collapseSidebar: "Collapse sidebar", menu: "Menu", docs: "Docs", new: "New" },
  zh: { collapseSidebar: "收起侧栏", menu: "菜单", docs: "文档", new: "新增" },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

function folderContains(node: Folder, pathname: string): boolean {
  return (node.children ?? []).some((child) => {
    if (child.type === "page") return child.url === pathname;
    if (child.type === "folder") return folderContains(child, pathname);
    return false;
  });
}

function toTreeItems(nodes: TreeNode[], pathname: string, locale: string): TreeNodeConfig[] {
  const current = stripSchemePrefix(pathname);
  return nodes.map((node) => {
    if (node.type === "separator") {
      return { type: "separator", label: typeof node.name === "string" ? node.name : "" };
    }
    if (node.type === "folder") {
      const folder = node as Folder;
      const label = typeof folder.name === "string" ? folder.name : "";
      return {
        label,
        value: `folder:${label}`,
        defaultOpen: folderContains(folder, current) || folder.defaultOpen === true,
        children: toTreeItems(folder.children ?? [], pathname, locale),
      };
    }
    const page = node as Item & { isNew?: boolean };
    const href = toSchemeHref(
      pathname,
      page.url?.startsWith("/") ? page.url : `/${locale}${page.url ?? ""}`,
    );
    return {
      label: typeof page.name === "string" ? page.name : "",
      value: href,
      href,
      badge: page.isNew ? (
        <span className="chip bg-background text-foreground shrink-0">
          {labelsOf(locale).new}
        </span>
      ) : undefined,
    };
  });
}

function SidebarFooter({ locale }: { locale: string }) {
  const { buttonVariants, cn } = useSiteSkin();
  return (
    <div className="flex flex-col gap-2 px-3 py-3 border-t">
      <div className="flex items-center justify-end gap-1">
        <AppearancePanel lang={locale === "zh" ? "zh" : "en"} />
        <LangSwitch locale={locale} />
        <a
          href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
          target="_blank"
          rel="noreferrer"
          data-pure-icon="true"
          className={cn(buttonVariants.outline, "pure-icon")}
          aria-label="GitHub"
          title="GitHub"
        >
          <Github className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}

export function SidebarPanel({
  tree,
  locale,
  onOpenSearch,
  onCollapse,
  onClose,
}: {
  tree: Root;
  locale: string;
  onOpenSearch: () => void;
  onCollapse?: () => void;
  onClose?: () => void;
}) {
  const { Button, Tree } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const treeItems = React.useMemo(
    () => toTreeItems(tree.children ?? [], pathname, locale),
    [tree, pathname, locale],
  );
  return (
    <>
      <div className="flex items-center gap-2 px-4 py-3">
        <Link
          to={toSchemeHref(pathname, `/${locale}`)}
          className="flex items-center gap-2 font-medium"
        >
          <span dangerouslySetInnerHTML={{ __html: logoRaw }} className="size-8 text-muted-foreground fill-current" />
          {appName}
        </Link>
        {onCollapse && (
          <Button
            type="button"
            data-variant="text"
            aria-label={labelsOf(locale).collapseSidebar}
            title={labelsOf(locale).collapseSidebar}
            onClick={onCollapse}
            className="ms-auto text-muted-foreground"
            icon={<PanelLeft className="size-4" aria-hidden />}
          />
        )}
        {onClose && (
          <Button
            type="button"
            data-variant="text"
            aria-label={labelsOf(locale).menu}
            title={labelsOf(locale).menu}
            onClick={onClose}
            className="ms-auto text-muted-foreground"
            icon={<X className="size-4" aria-hidden />}
          />
        )}
      </div>
      <div className="px-4" style={{ paddingBlockEnd: "calc(var(--spacing) * 3)" }}>
        <DocsSearchTrigger locale={locale} onOpen={onOpenSearch} className="w-full" />
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav
          aria-label={labelsOf(locale).docs}
          className="flex flex-col"
          style={{ paddingBlockEnd: "calc(var(--spacing) * 6)" }}
        >
          <Tree
            items={treeItems}
            value={pathname}
            navigate={(href) => {
              onClose?.();
              navigate(href);
            }}
            classNames={{
              trigger: "text-muted-foreground",
              item: "text-muted-foreground",
              label: "text-muted-foreground",
            }}
          />
        </nav>
      </div>
      <SidebarFooter locale={locale} />
    </>
  );
}
