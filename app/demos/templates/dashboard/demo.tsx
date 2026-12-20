"use client";

import { List } from "@/ui/skins";

const STATS = [
  { id: "sessions", value: "12.4k", label: "Sessions", trend: "+8.2% vs last week" },
  { id: "signups", value: "342", label: "Sign-ups", trend: "+21 this week" },
  { id: "churn", value: "1.8%", label: "Churn", trend: "-0.4 pts" },
  { id: "latency", value: "86ms", label: "P95 latency", trend: "steady" },
];

const EVENTS = [
  {
    id: "deploy-142",
    meta: "Deploy · 09:12",
    title: "Release 2.14.0 rolled out to all regions",
    description: "Zero-downtime rollout, canary passed in 4 minutes.",
    footer: "ops-bot",
  },
  {
    id: "billing-upgrade",
    meta: "Billing · 08:47",
    title: "Northwind Logistics upgraded to Team plan",
    description: "12 seats added, annual billing.",
    footer: "webhook",
  },
  {
    id: "incident-88",
    meta: "Incident · Yesterday",
    title: "Elevated error rate on EU edge resolved",
    description: "Root cause: stale config after regional failover.",
    footer: "on-call",
  },
  {
    id: "audit-export",
    meta: "Audit · Yesterday",
    title: "Monthly access report exported",
    description: "1,204 entries, 3 administrators.",
    footer: "scheduler",
  },
];

function renderMeta(row: (typeof EVENTS)[number]) {
  return row.meta;
}

function renderHeading(row: (typeof EVENTS)[number]) {
  return row.title;
}

function renderDescription(row: (typeof EVENTS)[number]) {
  return row.description;
}

function renderFooter(row: (typeof EVENTS)[number]) {
  return row.footer;
}

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="flex w-full flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex items-baseline justify-between">
          <h2 className="m-0 text-h3 font-strong">Overview</h2>
          <p className="m-0 text-sm font-field">Last 7 days</p>
        </header>

        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col gap-1 rounded-lg bg-background p-4 text-foreground border-frame border-border shadow-block"
            >
              <p className="m-0 text-sm">{stat.label}</p>
              <p className="m-0 font-mono text-2xl">{stat.value}</p>
              <p className="m-0 text-xs text-foreground/70">{stat.trend}</p>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="m-0 text-sm font-label tracking-label case-label">Recent activity</h3>
          <List
            aria-label="Recent activity"
            data={EVENTS}
            rowKey={(row) => row.id}
            fields={[{ key: "title", primary: true }]}
            meta={renderMeta}
            heading={renderHeading}
            description={renderDescription}
            footer={renderFooter}
          />
        </section>

        <footer className="border-t-hair border-border pt-3">
          <p className="m-0 text-sm leading-body">
            Numbers are wired to static fixtures — swap the data source and the cards
            keep their shape.
          </p>
        </footer>
      </div>
    </div>
  );
}
