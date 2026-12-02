"use client";

import { Card, chipBase, chipVariants, cn } from "@/ui/skins";
import { useDominantColor } from "@/ui/utils";

interface AppEntry {
  id: string;
  name: string;
  price: string;
  icon: string;
}

const APPS: AppEntry[] = [
  {
    id: "orbit",
    name: "Orbit Notes",
    price: "Free",
    icon: "https://picsum.photos/seed/store-orbit/96/96",
  },
  {
    id: "pulse",
    name: "Pulse Player",
    price: "Free",
    icon: "https://picsum.photos/seed/store-pulse/96/96",
  },
  {
    id: "ledger",
    name: "Ledger",
    price: "$14.00",
    icon: "https://picsum.photos/seed/store-ledger/96/96",
  },
  {
    id: "frame",
    name: "Frame Studio",
    price: "Free",
    icon: "https://picsum.photos/seed/store-frame/96/96",
  },
  {
    id: "trail",
    name: "Trail Maps",
    price: "Free",
    icon: "https://picsum.photos/seed/store-trail/96/96",
  },
  {
    id: "draft",
    name: "Draft Mail",
    price: "$4.99",
    icon: "https://picsum.photos/seed/store-draft/96/96",
  },
  {
    id: "beacon",
    name: "Beacon",
    price: "Free",
    icon: "https://picsum.photos/seed/store-beacon/96/96",
  },
  {
    id: "tidy",
    name: "Tidy Files",
    price: "Free",
    icon: "https://picsum.photos/seed/store-tidy/96/96",
  },
];

/* Dominant color of each app image, computed client-side by the shared
   `useDominantColor` hook (@/ui/utils): canvas sampling with a neutral
   fallback for tainted canvases or failed loads. */

const downloadChip = cn(
  chipBase,
  chipVariants.outline,
  "cursor-pointer press-frame hover:bg-hover focus-visible:focus-ring",
);

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <div className="flex flex-col gap-1">
          <h2 className="m-0 text-h3 font-strong">App Gallery</h2>
          <p className="m-0 text-sm font-field">
            Essential software, ready to install.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {APPS.map((app) => (
            <GalleryTile key={app.id} app={app} />
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryTile({ app }: { app: AppEntry }) {
  const color = useDominantColor(app.icon);
  return (
    <Card size="sm" className="h-full max-w-none" classNames={{ inner: "gap-2" }}>
      <div
        className="flex h-28 items-center justify-center rounded-md"
        style={{ backgroundColor: color }}
      >
        <img
          src={app.icon}
          alt={`${app.name} icon`}
          crossOrigin="anonymous"
          className="size-16 rounded-md object-cover shadow-frame"
        />
      </div>
      <h3 className="m-0 truncate text-sm font-strong">{app.name}</h3>
      <div className="flex items-center justify-end">
        {app.price === "Free" ? (
          <button type="button" className={downloadChip} aria-label={`Download ${app.name}`}>
            Download
          </button>
        ) : (
          <span className="text-xs font-field">{app.price}</span>
        )}
      </div>
    </Card>
  );
}
