import { cn } from "@/ui";

export interface GuideCardItem {
  tag?: string;
  title: string;
  body?: string;
  command?: string;
}

export interface GuideCardsProps {
  items: GuideCardItem[];
  columns?: 2 | 3;
  className?: string;
}

export function GuideCards({ items, columns = 3, className }: GuideCardsProps) {
  return (
    <div
      className={cn(
        "not-typography my-6 grid gap-4",
        columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.title} className="card flex min-w-0 flex-col gap-3 bg-card p-5 text-card-fg">
          {item.tag ? (
            <span className="inline-flex self-start rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-medium text-muted-fg">
              {item.tag}
            </span>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <h3 className="m-0 typo-h4">{item.title}</h3>
            {item.body ? <p className="m-0 text-sm leading-6 typo-secondary">{item.body}</p> : null}
          </div>
          {item.command ? (
            <code className="mt-auto block wrap-anywhere rounded-md border border-border bg-background px-3 py-2 font-mono text-xs leading-5 text-foreground">
              {item.command}
            </code>
          ) : null}
        </div>
      ))}
    </div>
  );
}