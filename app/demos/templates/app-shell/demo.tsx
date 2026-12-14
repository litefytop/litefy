"use client";

import { useState } from "react";
import { Avatar, Button, DropdownMenu, List, Sidebar, Tree } from "@/ui/skins";
import { Bell, CreditCard, LogOut, MoreVertical, UserRound, Users } from "@/components/icons";

const USER = {
  name: "Ada Lovelace",
  email: "ada@northwind.dev",
  src: "https://picsum.photos/seed/ada-shell/200/200",
};

const NAV_ITEMS = [
  { label: "Overview", value: "overview" },
  {
    label: "Projects",
    value: "projects",
    defaultOpen: true,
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
    group: "账户",
    items: [
      { label: "账户设置", icon: <UserRound />, shortcut: "⌘," },
      { label: "通知偏好", icon: <Bell /> },
    ],
  },
  {
    group: "工作区",
    items: [
      { label: "成员管理", icon: <Users /> },
      { label: "账单", icon: <CreditCard /> },
    ],
  },
  {
    items: [{ label: "退出登录", icon: <LogOut />, destructive: true }],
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

function AccountMenu({ alignX, placement, className, trigger, label }: {
  alignX?: "start" | "end";
  placement?: React.ComponentProps<typeof DropdownMenu>["placement"];
  className?: string;
  trigger: React.ReactNode;
  label: string;
}) {
  return (
    <DropdownMenu
      data-variant="text"
      alignX={alignX}
      placement={placement}
      aria-label={label}
      className={className}
      trigger={trigger}
      header={<UserSummary />}
      items={ACCOUNT_ITEMS}
    />
  );
}

function SidebarUserCell() {
  return (
    <AccountMenu
      alignX="end"
      placement={{ side: "right", align: "end" }}
      label="Account menu"
      className="h-auto w-full justify-start gap-2 px-2 py-2 text-left"
      trigger={
        <>
          <Avatar src={USER.src} alt={USER.name} />
          <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
            <span className="w-full truncate text-sm font-strong text-foreground">{USER.name}</span>
            <span className="w-full truncate text-xs font-field typo-secondary">{USER.email}</span>
          </span>
          <MoreVertical className="size-4 shrink-0" aria-hidden />
        </>
      }
    />
  );
}

function TopBarUserCell() {
  return (
    <AccountMenu
      alignX="end"
      label="Account menu"
      className="size-11"
      trigger={<Avatar src={USER.src} alt={USER.name} />}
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
      <div className="hidden w-60 shrink-0 border-e-hair border-border md:block">
        <Sidebar className="w-full bg-muted text-muted-fg">
          <BrandMark name="Northwind Studio" />
          <div className="flex-1 overflow-y-auto px-2 pb-3">
            <nav aria-label="Workspace">
              <Tree items={NAV_ITEMS} value={section} onValueChange={setSection} />
            </nav>
          </div>
          <div className="border-t-hair border-border p-2">
            <SidebarUserCell />
          </div>
        </Sidebar>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b-hair border-border px-4 py-2 md:hidden">
          <span className="text-sm font-strong">Northwind Studio</span>
          <span className="ms-auto">
            <TopBarUserCell />
          </span>
        </header>

        <div className="flex min-w-0 flex-1 flex-col gap-6 px-6 py-6">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="m-0 text-h3 font-strong">Overview</h2>
              <p className="m-0 text-sm font-field typo-secondary">
                Everything the workspace touched this week.
              </p>
            </div>
            <Button data-variant="outline">Invite</Button>
          </header>

          <section className="flex flex-col gap-3">
            <h3 className="m-0 text-sm control-label">Recent documents</h3>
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
