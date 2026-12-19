import { PackageManagerCard } from "./package-manager-card";

export interface GuideCommandOption {
  flag: string;
  label: string;
}

export interface GuideCommandItem {
  name: string;
  body: string;
  command?: string;
  options?: GuideCommandOption[];
}

export function GuideCommands({ items }: { items: GuideCommandItem[] }) {
  return (
    <div className="not-typography my-6 grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.name} className="card flex min-w-0 flex-col gap-3 bg-card p-5 text-card-fg">
          <div className="flex flex-col gap-1">
            <h3 className="m-0 font-mono text-base font-semibold">litefy {item.name}</h3>
            <p className="m-0 text-sm leading-6 typo-secondary">{item.body}</p>
          </div>
          {item.command ? <PackageManagerCard command={item.command} className="my-0" /> : null}
          {item.options?.length ? (
            <dl className="m-0 flex flex-col gap-1.5 border-t border-border pt-3">
              {item.options.map((option) => (
                <div key={option.flag} className="flex items-baseline gap-x-2 text-xs leading-5">
                  <dt className="shrink-0 font-mono font-semibold">{option.flag}</dt>
                  <dd className="m-0 min-w-0 typo-secondary">{option.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      ))}
    </div>
  );
}