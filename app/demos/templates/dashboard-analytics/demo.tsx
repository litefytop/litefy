"use client";

import { useState } from "react";
import { DualAxes, SegmentGroup, Sparkline, Treemap } from "@/ui/skins";
import type { DualAxesSeries, SparklineVariant, TreemapItem } from "@/ui";

const RANGES = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
];

const STATS: {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  variant: SparklineVariant;
  data: number[];
}[] = [
  {
    id: "sessions",
    label: "Sessions",
    value: "124.6k",
    delta: "+8.2%",
    trend: "up",
    variant: "area",
    data: [42, 46, 44, 51, 49, 56, 58, 54, 61, 63, 60, 68],
  },
  {
    id: "signups",
    label: "Sign-ups",
    value: "3,420",
    delta: "+6.4%",
    trend: "up",
    variant: "line",
    data: [18, 21, 19, 24, 22, 27, 25, 30, 28, 33],
  },
  {
    id: "activation",
    label: "Activation",
    value: "48.6%",
    delta: "+1.2 pts",
    trend: "up",
    variant: "bar",
    data: [30, 32, 31, 35, 34, 37, 36, 39, 41, 40],
  },
  {
    id: "retention",
    label: "D30 retention",
    value: "41.2%",
    delta: "-2.1 pts",
    trend: "down",
    variant: "line",
    data: [52, 51, 50, 51, 49, 48, 47, 46, 44, 42],
  },
];

const MONTHS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const REVENUE_SERIES: DualAxesSeries[] = [
  { label: "Revenue", type: "bar", values: [64200, 68800, 71200, 74600, 79000, 83400, 87100, 92600] },
  {
    label: "Trial conversion",
    type: "line",
    axis: "right",
    values: [3.1, 3.3, 3.2, 3.6, 3.8, 4.1, 4.3, 4.6],
    valueFormatter: (value) => `${value.toFixed(1)}%`,
  },
];

const CHANNELS: TreemapItem[] = [
  { label: "Organic", value: 46 },
  { label: "Paid search", value: 24 },
  { label: "Referral", value: 14 },
  { label: "Partners", value: 10 },
  { label: "Direct", value: 6 },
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
  const [range, setRange] = useState("30d");

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="flex w-full flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-h3 font-strong">Product analytics</h2>
            <p className="m-0 text-sm font-field typo-secondary">
              Acquisition, activation and revenue in one view.
            </p>
          </div>
          <SegmentGroup
            aria-label="Date range"
            value={range}
            onValueChange={setRange}
            options={RANGES}
          />
        </header>

        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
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
                variant={stat.variant}
                tone="trend"
                aria-label={`${stat.label} trend`}
                className="h-10 w-full"
              />
            </article>
          ))}
        </section>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Panel title="Revenue and trial conversion" meta={`Last ${range}`}>
            <DualAxes
              categories={MONTHS}
              series={REVENUE_SERIES}
              height={260}
              ariaLabel="Monthly revenue and trial conversion"
            />
          </Panel>

          <Panel title="Traffic by channel" meta="Share of sessions">
            <Treemap data={CHANNELS} height={260} ariaLabel="Traffic by channel" />
          </Panel>
        </div>

        <footer className="border-t-hair border-border pt-3">
          <p className="m-0 text-sm leading-body typo-secondary">
            Range and chart state are live; figures are fixtures — swap the data source and the
            layout holds.
          </p>
        </footer>
      </div>
    </div>
  );
}
