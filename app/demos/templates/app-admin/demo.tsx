"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Select,
  Separator,
  Switch,
  Table,
  Textarea,
  Tree,
  Upload,
  buttonVariants,
  cn,
} from "@/ui/skins";
import type { TableColumn, TreeItemConfig } from "@/ui";
import { FileText, LogOut, Package, Settings, X } from "@/components/icons";

interface AppEntry {
  id: string;
  name: string;
  fileName: string;
  category: string;
  version: string;
  size: string;
  updated: string;
  listed: boolean;
}

const SECTIONS: TreeItemConfig[] = [
  { value: "sites", label: "Site health" },
  { value: "apps", label: "App store" },
  { value: "docs", label: "Documents" },
  { value: "security", label: "Security" },
];

const CATEGORY_OPTIONS = [
  { label: "Office", value: "office" },
  { label: "Security", value: "security" },
  { label: "Utilities", value: "utilities" },
];

const INITIAL_APPS: AppEntry[] = [
  { id: "datahub", name: "DataHub", fileName: "datahub_win64.exe", category: "Office", version: "1.0.0", size: "91.6 MB", updated: "2026-12-02 19:23", listed: true },
  { id: "ledger", name: "Ledger Registry", fileName: "Ledp6.226_Cloudp6.647.exe", category: "Office", version: "6.226", size: "9.7 MB", updated: "2026-12-02 18:54", listed: true },
  { id: "sentinel", name: "Sentinel Client", fileName: "Sentinel_Setup.exe", category: "Security", version: "3.5.3", size: "51.0 MB", updated: "2026-12-02 18:55", listed: true },
  { id: "firefox", name: "Firefox", fileName: "Firefox_Setup_50.0.1.exe", category: "Office", version: "50.0.1", size: "42.4 MB", updated: "2026-12-02 18:55", listed: true },
];

const iconButtonClass = cn(
  buttonVariants.text,
  "aspect-square px-0 [&_svg]:size-4",
);

function AppIcon({ name }: { name: string }) {
  const initial = name.charAt(0).toUpperCase();
  return (
    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-surface text-xs font-strong text-surface-fg">
      {initial}
    </span>
  );
}

export default function Demo() {
  const [section, setSection] = useState("apps");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [version, setVersion] = useState("");
  const [source, setSource] = useState("");
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [apps, setApps] = useState(INITIAL_APPS);

  const ready = name.trim() !== "";

  function publish() {
    if (!ready) return;
    const file = fileName || `${name.toLowerCase().replaceAll(/\s+/gu, "-")}.exe`;
    setApps((current) => [
      {
        id: `${Date.now()}`,
        name: name.trim(),
        fileName: file,
        category: CATEGORY_OPTIONS.find((option) => option.value === category)?.label ?? "Office",
        version: version.trim() || "1.0.0",
        size: "—",
        updated: "2026-12-02 21:30",
        listed: true,
      },
      ...current,
    ]);
    setName("");
    setCategory("");
    setVersion("");
    setSource("");
    setNotes("");
    setFileName("");
  }

  function toggleListed(id: string) {
    setApps((current) =>
      current.map((app) => (app.id === id ? { ...app, listed: !app.listed } : app)),
    );
  }

  function removeApp(id: string) {
    setApps((current) => current.filter((app) => app.id !== id));
  }

  const columns: TableColumn<AppEntry>[] = [
    {
      key: "name",
      header: "App",
      span: 3,
      render: (row) => (
        <span className="flex min-w-0 items-center gap-2">
          <AppIcon name={row.name} />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-strong">{row.name}</span>
            <span className="truncate text-xs text-surface-fg">{row.fileName}</span>
          </span>
        </span>
      ),
    },
    { key: "category", header: "Category", span: 1 },
    { key: "version", header: "Version", span: 1 },
    { key: "size", header: "Size", span: 1 },
    { key: "updated", header: "Updated", span: 2 },
    {
      key: "listed",
      header: "Listed",
      span: 1,
      render: (row) => (
        <Switch
          aria-label={`List ${row.name}`}
          checked={row.listed}
          onCheckedChange={() => toggleListed(row.id)}
        />
      ),
    },
    {
      key: "id",
      header: "Actions",
      span: 1,
      render: (row) => (
        <span className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-label={`Edit ${row.name}`}
            className={iconButtonClass}
            onClick={() => setName(row.name)}
          >
            <Settings />
          </button>
          <button
            type="button"
            aria-label={`Delete ${row.name}`}
            className={cn(iconButtonClass, "text-danger-independent hover:underline")}
            onClick={() => removeApp(row.id)}
          >
            <X />
          </button>
        </span>
      ),
    },
  ];

  return (
    <div className="flex min-h-[36rem] w-full bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col gap-1 bg-surface px-4 py-6 text-surface-fg md:flex">
        <div className="flex flex-col gap-1 px-2 pb-4">
          <span className="text-sm font-strong">Internal Ops Console</span>
          <span className="text-xs text-surface-fg">Hosting · App store · Docs</span>
        </div>
        <nav aria-label="Console sections">
          <Tree
            items={SECTIONS}
            value={section}
            onValueChange={setSection}
            classNames={{ item: "text-surface-fg data-[active=true]:text-hover-fg" }}
          />
        </nav>
        <button
          type="button"
          className={cn(buttonVariants.text, "mt-auto justify-start text-surface-fg")}
        >
          <LogOut />
          Sign out
        </button>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 md:px-8">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h2 className="m-0 text-h3 font-strong">
              {SECTIONS.find((item) => item.value === section)?.label ?? "App store"}
            </h2>
            <span className="rounded-pill bg-primary px-2 py-0.5 text-xs text-primary-fg">
              {apps.length}
            </span>
          </div>
          <p className="m-0 text-sm text-surface-fg">
            Publish installers for internal staff. Listed apps appear on the download page.
          </p>
        </div>

        <Separator />

        <section className="flex flex-col gap-4">
          <h3 className="m-0 text-h4 font-strong">Publish a new app</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input label="App name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Required" />
            <Select
              aria-label="Category"
              label="Category"
              options={CATEGORY_OPTIONS}
              value={category}
              onValueChange={setCategory}
              placeholder="Select a category"
            />
            <Input label="Version" value={version} onChange={(event) => setVersion(event.target.value)} placeholder="1.0.0" />
            <Input label="Source site" value={source} onChange={(event) => setSource(event.target.value)} placeholder="https://" type="url" />
          </div>
          <Textarea
            label="Notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="What this installer is for"
            className="max-w-none"
            fieldClassNames={{ root: "max-w-none" }}
          />
          <Upload
            accept=".exe,.msi,.zip"
            className="max-w-none"
            onFilesAccepted={(items) => setFileName(items[0]?.file.name ?? "")}
          >
            <FileText />
            <span>Drop an installer here, or click to choose (.exe / .msi / .zip)</span>
            <span className="text-xs text-surface-fg">
              {fileName || "The file name and version are read from the installer."}
            </span>
          </Upload>
          <div>
            <Button data-variant="primary" onClick={publish} disabled={!ready}>
              Publish app
            </Button>
          </div>
        </section>

        <Separator />

        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <h3 className="m-0 text-h4 font-strong">Published apps</h3>
            <Package className="size-4 text-surface-fg" />
          </div>
          <Table
            aria-label="Published apps"
            data={apps}
            columns={columns}
            rowKey={(row) => row.id}
            zebra
          />
        </section>
      </main>
    </div>
  );
}
