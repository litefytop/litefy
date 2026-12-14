"use client";

import { useState } from "react";
import { Avatar, Button, DataTable, Input, List, Pagination, Select, Tabs } from "@/ui/skins";
import { usePagination, type TableColumn } from "@/ui";

interface Member {
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  lastActive: string;
}

const MEMBERS: Member[] = [
  { name: "Ada Lovelace", email: "ada@northwind.dev", role: "Owner", status: "Active", lastActive: "2 min ago" },
  { name: "Linus Park", email: "linus@northwind.dev", role: "Admin", status: "Active", lastActive: "18 min ago" },
  { name: "Grace Hopper", email: "grace@northwind.dev", role: "Editor", status: "Active", lastActive: "1 h ago" },
  { name: "Edsger Dijkstra", email: "edsger@northwind.dev", role: "Editor", status: "Invited", lastActive: "—" },
  { name: "Hedy Lamarr", email: "hedy@northwind.dev", role: "Viewer", status: "Active", lastActive: "3 h ago" },
  { name: "Barbara Liskov", email: "barbara@northwind.dev", role: "Admin", status: "Active", lastActive: "5 h ago" },
  { name: "Alan Turing", email: "alan@northwind.dev", role: "Editor", status: "Suspended", lastActive: "2 d ago" },
  { name: "Margaret Hamilton", email: "margaret@northwind.dev", role: "Editor", status: "Active", lastActive: "Yesterday" },
  { name: "Donald Knuth", email: "donald@northwind.dev", role: "Viewer", status: "Invited", lastActive: "—" },
  { name: "Katherine Johnson", email: "katherine@northwind.dev", role: "Viewer", status: "Active", lastActive: "2 d ago" },
  { name: "Tim Berners-Lee", email: "tim@northwind.dev", role: "Admin", status: "Active", lastActive: "3 d ago" },
  { name: "Radia Perlman", email: "radia@northwind.dev", role: "Editor", status: "Active", lastActive: "4 d ago" },
];

const ROLE_OPTIONS = [
  { label: "Owner", value: "Owner" },
  { label: "Admin", value: "Admin" },
  { label: "Editor", value: "Editor" },
  { label: "Viewer", value: "Viewer" },
];

const ROLE_FILTERS = [{ label: "All roles", value: "all" }, ...ROLE_OPTIONS];

const ROLE_COLUMNS: TableColumn<{ role: string; members: number; scope: string }>[] = [
  { key: "role", header: "Role", span: 2, sortable: true },
  { key: "members", header: "Members", sortable: true },
  { key: "scope", header: "Scope", span: 3 },
];

const ROLES = [
  { role: "Owner", members: 1, scope: "Billing, members, workspace settings" },
  { role: "Admin", members: 3, scope: "Members, projects, integrations" },
  { role: "Editor", members: 5, scope: "Projects and content" },
  { role: "Viewer", members: 3, scope: "Read-only access" },
];

const AUDIT = [
  { id: "a1", meta: "2 min ago · Ada", title: "Invited donald@northwind.dev as Viewer", description: "Invitation expires in 7 days." },
  { id: "a2", meta: "1 h ago · Linus", title: "Changed Grace Hopper's role to Editor", description: "Previous role: Viewer." },
  { id: "a3", meta: "5 h ago · Barbara", title: "Suspended alan@northwind.dev", description: "Reason: offboarding request." },
  { id: "a4", meta: "Yesterday · Ada", title: "Enabled SSO enforcement", description: "All members must sign in through the identity provider." },
  { id: "a5", meta: "2 d ago · Tim", title: "Connected the audit webhook", description: "Delivering to https://hooks.northwind.dev/audit." },
];

const PAGE_SIZE = 8;

function statusClass(status: Member["status"]): string {
  if (status === "Active") return "text-xs text-success-independent";
  if (status === "Suspended") return "text-xs text-destructive-independent";
  return "text-xs typo-secondary";
}

const memberColumns: TableColumn<Member>[] = [
  { key: "name", header: "Member", span: 3, sortable: true, filterable: true, filterType: "text" },
  { key: "email", header: "Email", span: 3, sortable: true, filterable: true, filterType: "text" },
  { key: "role", header: "Role", sortable: true, filterable: true, filterType: "enum", options: ROLE_OPTIONS.map((option) => option.value) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    filterable: true,
    filterType: "enum",
    options: ["Active", "Invited", "Suspended"],
    render: (row) => <span className={statusClass(row.status)}>{row.status}</span>,
  },
  { key: "lastActive", header: "Last active", sortable: true },
];

function MembersSection() {
  const [role, setRole] = useState("all");
  const rows = role === "all" ? MEMBERS : MEMBERS.filter((member) => member.role === role);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const pagination = usePagination({ base: 1, total: totalPages });
  const page = Math.min(pagination.index, totalPages);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="m-0 text-h3 font-strong">Members</h3>
          <p className="m-0 text-sm font-field typo-secondary">
            {rows.length} people can access this workspace.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <div className="w-40">
            <Select aria-label="Filter by role" size="compact" value={role} onValueChange={setRole} options={ROLE_FILTERS} />
          </div>
          <Button data-variant="outline" size="compact">
            Export CSV
          </Button>
        </div>
      </div>

      <DataTable
        data={visible}
        columns={memberColumns}
        rowKey={(row) => row.email}
        aria-label="Workspace members"
        empty="No members match this role."
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={pagination.goTo}
        summary={`Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, rows.length)} of ${rows.length}`}
      />
    </div>
  );
}

export default function Demo() {
  const [section, setSection] = useState("members");

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <header className="flex items-center gap-4 border-b-hair border-border px-6 py-3">
        <h2 className="m-0 text-sm font-strong">Console</h2>
        <span className="hidden text-xs font-field typo-secondary sm:inline">Northwind Logistics</span>
        <div className="ms-auto flex items-center gap-3">
          <div className="hidden w-56 sm:block">
            <Input type="search" label="Search" />
          </div>
          <Avatar fallback="AL" alt="Ada Lovelace" />
        </div>
      </header>

      <Tabs
        value={section}
        onValueChange={setSection}
        orientation="vertical"
        variant="line"
        className="flex min-h-0 w-full flex-1 bg-background"
        classNames={{
          list: "w-44 shrink-0 border-e-hair border-border px-3 py-6",
          content: "min-w-0 flex-1 px-6 py-6",
        }}
        options={[
          { value: "members", label: "Members", content: <MembersSection /> },
          {
            value: "roles",
            label: "Roles",
            content: (
              <div className="flex min-w-0 flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-h3 font-strong">Roles</h3>
                  <p className="m-0 text-sm font-field typo-secondary">
                    Permissions are additive; the highest role wins.
                  </p>
                </div>
                <DataTable data={ROLES} columns={ROLE_COLUMNS} rowKey={(row) => row.role} aria-label="Roles" />
              </div>
            ),
          },
          {
            value: "audit",
            label: "Audit log",
            content: (
              <div className="flex min-w-0 flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-h3 font-strong">Audit log</h3>
                  <p className="m-0 text-sm font-field typo-secondary">
                    Administrative changes from the last 30 days.
                  </p>
                </div>
                <List
                  aria-label="Audit log"
                  data={AUDIT}
                  rowKey={(row) => row.id}
                  fields={[{ key: "title", primary: true }]}
                  meta={(row) => row.meta}
                  heading={(row) => row.title}
                  description={(row) => row.description}
                />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
