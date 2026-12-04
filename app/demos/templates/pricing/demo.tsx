"use client";

import { Button } from "@/ui/skins";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "forever",
    description: "For trying things out.",
    features: ["4 style schemes", "Core components", "Community support"],
    cta: "Start free",
    variant: "outline" as const,
    featured: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$20",
    cadence: "per user / month",
    description: "For shipping real products.",
    features: [
      "Everything in Free",
      "All layout templates",
      "Runtime color ramps",
      "Priority support",
    ],
    cta: "Choose Pro",
    variant: "primary" as const,
    featured: true,
  },
  {
    id: "team",
    name: "Team",
    price: "$60",
    cadence: "per user / month",
    description: "For design systems at scale.",
    features: [
      "Everything in Pro",
      "Private registries",
      "SSO and audit logs",
    ],
    cta: "Contact sales",
    variant: "outline" as const,
    featured: false,
  },
];

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8">
        <header className="flex flex-col items-center gap-2 text-center">
          <h2 className="m-0 text-h3 font-strong">Pricing that scales with you</h2>
          <p className="m-0 max-w-[36em] leading-body">
            Start free, upgrade when the product is real. Every plan ships the whole
            component library — plans only differ in service.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <section
              key={plan.id}
              className="flex flex-col gap-4 rounded-lg bg-background p-6 text-foreground border-frame border-border shadow-block"
            >
              <div className="flex items-center justify-between">
                <p className="m-0 font-strong">{plan.name}</p>
                {plan.featured ? (
                  <span className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">
                    Popular
                  </span>
                ) : null}
              </div>
              <p className="m-0">
                <span className="font-mono text-3xl">{plan.price}</span>
                <span className="text-sm text-foreground/70"> {plan.cadence}</span>
              </p>
              <p className="m-0 text-sm leading-body">{plan.description}</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-body">
                {plan.features.map((feature) => (
                  <li key={feature}>· {feature}</li>
                ))}
              </ul>
              <Button data-variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </section>
          ))}
        </div>

        <footer className="text-center">
          <p className="m-0 text-sm leading-body">
            Prices in USD. The featured tier reads the same tokens as the rest — no
            special styling, just a ring and a badge.
          </p>
        </footer>
      </div>
    </div>
  );
}
