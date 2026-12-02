"use client";

import { Disclosure, List } from "@/ui/skins";
import { Copy, FileText, Package } from "@/components/icons";

interface Download {
  id: string;
  name: string;
  url: string;
  sha256?: string;
  size?: string;
  updated: string;
}

const DOWNLOADS: Download[] = [
  {
    id: "sums",
    name: "sha256sums.txt",
    url: "https://example.com/downloads/sha256sums.txt",
    sha256: "7899317ed7333cf6bdab16b9bf5773f780ecb55b11114fc715e9240b16fd76ff",
    size: "652 Bytes",
    updated: "3 weeks ago",
  },
  {
    id: "linux-arm64",
    name: "litefy-studio-linux-arm64",
    url: "https://example.com/downloads/litefy-studio-linux-arm64",
    sha256: "29f446a4100c859017d57c32f1aa77f3c33e483b437ba61a762cf71698abd924",
    size: "102 MB",
    updated: "3 weeks ago",
  },
  {
    id: "linux-x64",
    name: "litefy-studio-linux-x64",
    url: "https://example.com/downloads/litefy-studio-linux-x64",
    sha256: "8fd9f9b59614985b0f006ceeb1be4aadabb865cac5c491ae235c8cb2194c5eb3",
    size: "104 MB",
    updated: "3 weeks ago",
  },
  {
    id: "macos-arm64",
    name: "litefy-studio-macos-arm64",
    url: "https://example.com/downloads/litefy-studio-macos-arm64",
    sha256: "fba3b3d93ea1d085c61be6502e2f22aed2bb76f6427cdae995702989c4bf9a5f",
    size: "80.4 MB",
    updated: "3 weeks ago",
  },
  {
    id: "macos-x64",
    name: "litefy-studio-macos-x64",
    url: "https://example.com/downloads/litefy-studio-macos-x64",
    sha256: "909db295e47d8ed212217167d67d1b32bd029bd52971bb197236126eb2ec31ff",
    size: "88.9 MB",
    updated: "3 weeks ago",
  },
  {
    id: "windows-x64",
    name: "litefy-studio-windows-x64.exe",
    url: "https://example.com/downloads/litefy-studio-windows-x64.exe",
    sha256: "5d50f882d73e77bbcfd632d4765ba15fb4eed28158f6bf624806b69a85134db1",
    size: "106 MB",
    updated: "3 weeks ago",
  },
  {
    id: "source-zip",
    name: "Source code (zip)",
    url: "https://example.com/downloads/litefy-4.3.5.zip",
    updated: "3 weeks ago",
  },
  {
    id: "source-tar-gz",
    name: "Source code (tar.gz)",
    url: "https://example.com/downloads/litefy-4.3.5.tar.gz",
    updated: "3 weeks ago",
  },
];

const REACTIONS = [
  { emoji: "👍", label: "thumbs up", count: 11 },
  { emoji: "😂", label: "laughing", count: 1 },
  { emoji: "❤️", label: "heart", count: 12 },
  { emoji: "🚀", label: "rocket", count: 8 },
];

function renderName(row: Download) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      {row.sha256 ? (
        <Package className="size-4 shrink-0 text-surface-fg" />
      ) : (
        <FileText className="size-4 shrink-0 text-surface-fg" />
      )}
      <a href={row.url} className="min-w-0 truncate font-strong text-primary">
        {row.name}
      </a>
    </span>
  );
}

function renderChecksum(row: Download) {
  const hash = row.sha256;
  if (!hash) return null;
  return (
    <span className="inline-flex min-w-0 items-center gap-1">
      <span className="min-w-0 max-w-[250px] truncate font-mono text-xs text-surface-fg">
        sha256:{hash}
      </span>
      <button
        type="button"
        aria-label={`Copy checksum of ${row.name}`}
        className="shrink-0 cursor-pointer rounded-sm p-1 text-surface-fg hover:bg-hover"
        onClick={() => navigator.clipboard?.writeText(`sha256:${hash}`)}
      >
        <Copy className="size-4" />
      </button>
    </span>
  );
}

function renderSize(row: Download) {
  if (!row.size) return null;
  return <span className="shrink-0 text-surface-fg">{row.size}</span>;
}

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-4 md:px-6 md:py-8">
        <section className="flex flex-col">
          <div className="flex items-center justify-between gap-3 py-1">
            <div className="flex min-w-0 items-center gap-2">
              <h2 className="m-0 text-h3 font-strong">v4.3.5</h2>
              <span className="rounded-pill bg-primary px-2 py-0.5 text-xs text-primary-fg">
                Latest
              </span>
            </div>
            <span className="shrink-0 text-xs font-field">Nov 28, 2026</span>
          </div>

          <p className="m-0 mt-2 text-sm">
            Patch release — fixes checksum mismatch caused by imports of
            skipped modules in the type resolution.
          </p>

          <Disclosure
            variant="native"
            open
            className="mt-3 rounded-none border-0 bg-transparent shadow-none"
              classNames={{
                trigger: "px-0 py-2 justify-start [&>span:last-child]:order-first",
                content: "border-t-0 p-0",
              }}
              label={
                <span className="flex items-center gap-2">
                  <span className="text-h3 font-strong">Assets</span>
                  <span className="rounded-pill bg-surface px-2 py-0.5 text-xs font-field text-surface-fg">
                    {DOWNLOADS.length}
                  </span>
                </span>
              }
            >
              <List
                aria-label="Release assets"
                card
                orientation="auto"
                data={DOWNLOADS}
                rowKey={(row) => row.id}
                className="mt-3 data-[layout=row]:gap-2 data-[layout=card]:gap-2"
                classNames={{
                  item: "data-[surface=card]:rounded-md data-[surface=card]:shadow-none data-[surface=card]:p-2 data-[surface=card]:px-4 data-[layout=row]:p-2 data-[layout=row]:px-4",
                  content: "data-[compact=true]:justify-start data-[compact=true]:items-center data-[layout=card]:gap-y-1",
                  body: "data-[layout=row]:ml-auto data-[layout=row]:justify-end data-[layout=card]:flex-row data-[layout=card]:flex-wrap data-[layout=card]:items-center data-[layout=card]:justify-end data-[layout=card]:gap-x-2.5 data-[layout=card]:gap-y-1",
                  field: "py-0 min-w-0 gap-x-0 data-[layout=row]:gap-x-0 data-[compact=true]:gap-x-0 data-[layout=card]:justify-start data-[layout=card]:not-last:border-b-0",
                  fieldValue: "text-left",
                }}
                fields={[
                  {
                    key: "name",
                    header: "File",
                    primary: true,
                    render: renderName,
                    className: "data-[layout=card]:min-w-full",
                  },
                  {
                    key: "sha256",
                    header: "",
                    render: renderChecksum,
                    className: "data-[layout=card]:min-w-full",
                  },
                  { key: "size", header: "", render: renderSize },
                  {
                    key: "updated",
                    header: "",
                    className: "shrink-0 text-surface-fg",
                  },
                ]}
              />
            </Disclosure>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {REACTIONS.map((reaction) => (
                <button
                  key={reaction.emoji}
                  type="button"
                  aria-label={`${reaction.count} ${reaction.label} reactions`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-pill border-hair border-border bg-accent px-2 py-0.5 text-xs shadow-frame press-frame hover:bg-hover"
                >
                  <span aria-hidden>{reaction.emoji}</span>
                  {reaction.count}
                </button>
              ))}
              <span className="text-xs font-field">23 people reacted</span>
            </div>
        </section>
      </div>
    </div>
  );
}
