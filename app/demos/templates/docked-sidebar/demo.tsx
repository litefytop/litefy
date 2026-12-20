"use client";

import { useState } from "react";
import { Avatar, Button, DropdownMenu, List, Sidebar, TreeList } from "@/ui/skins";
import { MoreHorizontalIcon } from "@/ui/icons/icon-more-horizontal";

const USER = {
  name: "Ada Lovelace",
  email: "ada@northwind.dev",
  src: "https://picsum.photos/seed/ada-shell/200/200",
};

interface NavItem {
  label: string;
  value: string;
  children?: { label: string; value: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", value: "overview" },
  {
    label: "Projects",
    value: "projects",
    children: [
      { label: "Brand refresh", value: "project-brand" },
      { label: "Mobile app", value: "project-mobile" },
      { label: "Website", value: "project-site" },
    ],
  },
  { label: "Members", value: "members" },
  { label: "Billing", value: "billing" },
  { label: "Settings", value: "settings" },
];

const ACCOUNT_ITEMS = [
  {
    group: "Account",
    items: [
      { label: "Account settings", shortcut: "⌘," },
      { label: "Notification preferences" },
    ],
  },
  {
    group: "Workspace",
    items: [{ label: "Members" }, { label: "Billing" }],
  },
  {
    items: [{ label: "Sign out", destructive: true }],
  },
];

const DOCUMENTS = [
  {
    id: "q3-review",
    meta: "Report · 09:12",
    title: "Q3 brand review.pdf",
    description: "Shared with 6 people · commenting",
    footer: "ada",
  },
  {
    id: "motion-spec",
    meta: "Spec · 08:47",
    title: "Motion spec v2.fig",
    description: "Edited by linus · auto-saved",
    footer: "linus",
  },
  {
    id: "launch-plan",
    meta: "Doc · Yesterday",
    title: "Spring launch plan.md",
    description: "12 tasks open · due Friday",
    footer: "grace",
  },
  {
    id: "asset-sheet",
    meta: "Sheet · Yesterday",
    title: "Asset handoff sheet.xlsx",
    description: "Locked for review · 3 approvals",
    footer: "ops",
  },
];

function renderMeta(row: (typeof DOCUMENTS)[number]) {
  return row.meta;
}

function renderHeading(row: (typeof DOCUMENTS)[number]) {
  return row.title;
}

function renderDescription(row: (typeof DOCUMENTS)[number]) {
  return row.description;
}

function renderFooter(row: (typeof DOCUMENTS)[number]) {
  return row.footer;
}

function findNavLabel(value: string): string {
  for (const item of NAV_ITEMS) {
    if (item.value === value) return item.label;
    for (const child of item.children ?? []) {
      if (child.value === value) return child.label;
    }
  }
  return "Overview";
}

function UserSummary() {
  return (
    <div className="flex items-center gap-2 px-2">
      <Avatar src={USER.src} alt={USER.name} />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
        <span className="w-full truncate text-sm font-strong text-foreground">{USER.name}</span>
        <span className="w-full truncate text-xs font-field typo-secondary">{USER.email}</span>
      </span>
    </div>
  );
}

function SidebarUserCell() {
  return (
    <DropdownMenu
      data-variant="text"
      alignX="end"
      placement={{ side: "right", align: "end" }}
      aria-label="Account menu"
      className="h-auto w-full justify-start gap-2 px-2 py-2 text-left"
      trigger={
        <>
          <Avatar src={USER.src} alt={USER.name} />
          <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
            <span className="w-full truncate text-sm font-strong text-foreground">{USER.name}</span>
            <span className="w-full truncate text-xs font-field typo-secondary">{USER.email}</span>
          </span>
          <MoreHorizontalIcon className="size-4 shrink-0" aria-hidden />
        </>
      }
      header={<UserSummary />}
      items={ACCOUNT_ITEMS}
    />
  );
}

function BrandMark({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-strong text-primary-fg">
        N
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-strong text-foreground">{name}</span>
      <span className="chip shrink-0 bg-background text-foreground">Pro</span>
    </div>
  );
}

export default function Demo() {
  const [section, setSection] = useState("overview");

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background md:flex-row">
      <div className="flex w-full shrink-0 flex-col border-b-hair border-border md:w-60 md:border-b-0 md:border-e-hair">
        <Sidebar className="w-full bg-muted text-muted-fg">
          <BrandMark name="Northwind Studio" />
          <div className="flex-1 overflow-y-auto px-2 pb-3">
            <nav aria-label="Workspace">
              <TreeList items={NAV_ITEMS} value={section} onValueChange={setSection} />
            </nav>
          </div>
          <div className="border-t-hair border-border p-2">
            <SidebarUserCell />
          </div>
        </Sidebar>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex min-w-0 flex-1 flex-col gap-6 px-6 py-6">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="m-0 text-h3 font-strong">{findNavLabel(section)}</h2>
              <p className="m-0 text-sm font-field typo-secondary">
                Everything the workspace touched this week.
              </p>
            </div>
            <Button data-variant="outline">Invite</Button>
          </header>

          <section className="flex flex-col gap-3">
            <h3 className="m-0 text-sm font-label tracking-label case-label">Recent documents</h3>
            <List
              aria-label="Recent documents"
              data={DOCUMENTS}
              rowKey={(row) => row.id}
              fields={[{ key: "title", primary: true }]}
              meta={renderMeta}
              heading={renderHeading}
              description={renderDescription}
              footer={renderFooter}
            />
          </section>
        </div>
      </div>
    </div>
  );
}