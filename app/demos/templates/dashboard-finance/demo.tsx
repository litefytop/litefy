"use client";

import { useState } from "react";
import { Bar, SegmentGroup, Sparkline, Waterfall } from "@/ui/skins";
import type { BarSeries, WaterfallItem } from "@/ui";

const RANGES = [
  { value: "fy", label: "This FY" },
  { value: "q", label: "This quarter" },
  { value: "m", label: "This month" },
];

const STATS: {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  data: number[];
}[] = [
  {
    id: "mrr",
    label: "MRR",
    value: "$412.8k",
    delta: "+5.1%",
    trend: "up",
    data: [58, 61, 64, 63, 69, 72, 76, 79, 84, 88],
  },
  {
    id: "margin",
    label: "Gross margin",
    value: "78.4%",
    delta: "+1.6 pts",
    trend: "up",
    data: [70, 71, 73, 72, 74, 75, 76, 77, 78, 78],
  },
  {
    id: "runway",
    label: "Cash runway",
    value: "14.2 mo",
    delta: "-0.8 mo",
    trend: "down",
    data: [17, 16.8, 16.5, 16.1, 15.9, 15.5, 15.2, 14.9, 14.6, 14.2],
  },
];

const BRIDGE: WaterfallItem[] = [
  { label: "New", value: 12000, type: "total" },
  { label: "Churn", value: -1600 },
  { label: "Contraction", value: -4200 },
  { label: "Expansion", value: 2100 },
  { label: "Net new", value: 8300, type: "total" },
];

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

const BOOKINGS: BarSeries[] = [
  { label: "New business", values: [182, 196, 214, 238] },
  { label: "Expansion", values: [64, 72, 81, 94] },
  { label: "Renewal", values: [121, 128, 133, 141] },
];

function Panel({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-lg border-frame border-border bg-background p-4 shadow-block">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="m-0 text-sm font-label tracking-label case-label">{title}</h3>
        {meta ? <span className="text-xs font-field typo-secondary">{meta}</span> : null}
      </div>
      {children}
    </section>
  );
}

export default function Demo() {
  const [range, setRange] = useState("fy");

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="flex w-full flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-h3 font-strong">Finance overview</h2>
            <p className="m-0 text-sm font-field typo-secondary">
              Recurring revenue, margin and the bridge that connects them.
            </p>
          </div>
          <SegmentGroup
            aria-label="Period"
            value={range}
            onValueChange={setRange}
            options={RANGES}
          />
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <article
              key={stat.id}
              className="flex flex-col gap-2 rounded-lg border-frame border-border bg-background p-4 shadow-block"
            >
              <p className="m-0 text-sm font-field typo-secondary">{stat.label}</p>
              <div className="flex items-baseline gap-x-2">
                <p className="m-0 font-mono text-2xl">{stat.value}</p>
                <span
                  className={
                    stat.trend === "down"
                      ? "text-xs tabular-nums text-destructive-independent"
                      : "text-xs tabular-nums text-success-independent"
                  }
                >
                  {stat.delta}
                </span>
              </div>
              <Sparkline
                data={stat.data}
                variant="line"
                tone="trend"
                aria-label={`${stat.label} trend`}
                className="h-10 w-full"
              />
            </article>
          ))}
        </section>

        <Panel title="Recurring revenue bridge" meta={`USD thousands · ${range}`}>
          <Waterfall items={BRIDGE} ariaLabel="Recurring revenue bridge" />
        </Panel>

        <Panel title="Bookings by type" meta="Stacked per quarter">
          <Bar
            categories={QUARTERS}
            series={BOOKINGS}
            stacked
            height={240}
            ariaLabel="Bookings by type per quarter"
          />
        </Panel>

        <footer className="border-t-hair border-border pt-3">
          <p className="m-0 text-sm leading-body typo-secondary">
            Bridge segments read success and destructive by direction; the stacked bars keep the
            chart palette.
          </p>
        </footer>
      </div>
    </div>
  );
}
