"use client";

import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight } from "@/components/icons";
import { toSchemeHref } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

export interface GuideHeroAction {
  label: string;
  href: string;
  variant?: "primary" | "outline";
}

export interface GuideHeroStat {
  value: string;
  label: string;
}

export interface GuideHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: GuideHeroAction[];
  stats?: GuideHeroStat[];
  visual?: ReactNode;
  children?: ReactNode;
}

export function GuideHero({ eyebrow, title, lede, actions, stats, visual, children }: GuideHeroProps) {
  const { pathname } = useLocation();
  const { buttonVariants, cn } = useSiteSkin();
  const aside = visual ?? children;

  return (
    <section className="not-typography card relative my-6 overflow-hidden bg-card p-6 text-card-fg md:p-8">
      <div
        className={cn(
          "grid gap-6",
          aside && "md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center",
        )}
      >
        <div className="flex min-w-0 flex-col items-start gap-4">
          <p className="m-0 typo-overline text-primary-independent">{eyebrow}</p>
          <h2 className="m-0 typo-headline">{title}</h2>
          {lede ? <div className="max-w-[36em] text-base leading-body typo-secondary">{lede}</div> : null}
          {actions?.length ? (
            <div className="flex flex-wrap gap-2">
              {actions.map((action) => {
                const className = cn(
                  action.variant === "outline" ? buttonVariants.outline : buttonVariants.primary,
                  "no-underline hover:no-underline",
                );
                const content = (
                  <>
                    {action.label}
                    {action.variant === "outline" ? null : <ArrowRight className="size-4" aria-hidden />}
                  </>
                );
                if (action.href.startsWith("/")) {
                  return (
                    <Link key={action.href} to={toSchemeHref(pathname, action.href)} className={className}>
                      {content}
                    </Link>
                  );
                }
                return (
                  <a key={action.href} href={action.href} className={className}>
                    {content}
                  </a>
                );
              })}
            </div>
          ) : null}
          {stats?.length ? (
            <dl className="m-0 mt-2 flex w-full flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 flex-col gap-0.5">
                  <dt className="m-0 typo-h2">{stat.value}</dt>
                  <dd className="m-0 text-xs leading-5 typo-secondary">{stat.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>
    </section>
  );
}