"use client";

import { useMemo, useState } from "react";
import { Button, Input, Select, Table } from "@/ui/skins";
import type { TableColumn } from "@/ui";

interface CatalogApp {
  name: string;
  category: string;
  version: string;
  size: string;
  published: boolean;
  updated: string;
}

const APPS: CatalogApp[] = [
  { name: "7-Zip", category: "Utilities", version: "24.09", size: "1.6 MB", published: true, updated: "12-10" },
  { name: "Notepad++", category: "Utilities", version: "8.7.6", size: "3.4 MB", published: true, updated: "12-08" },
  { name: "VLC media player", category: "Media", version: "3.0.21", size: "41 MB", published: true, updated: "12-02" },
  { name: "Keil MDK", category: "Development", version: "5.39", size: "912 MB", published: false, updated: "11-26" },
  { name: "PuTTY", category: "Utilities", version: "0.83", size: "3.2 MB", published: true, updated: "11-20" },
];

const CATEGORY_OPTIONS = [
  { label: "All categories", value: "all" },
  { label: "Utilities", value: "Utilities" },
  { label: "Media", value: "Media" },
  { label: "Development", value: "Development" },
];

const COLUMNS: TableColumn<CatalogApp>[] = [
  { key: "name", header: "App", span: 3 },
  { key: "category", header: "Category", span: 2 },
  { key: "version", header: "Version" },
  { key: "size", header: "Size" },
  {
    key: "published",
    header: "Status",
    render: (row) => (
      <span className={row.published ? "chip bg-success text-success-fg" : "chip bg-muted text-muted-fg"}>
        {row.published ? "Published" : "Draft"}
      </span>
    ),
  },
  { key: "updated", header: "Updated" },
];

export default function Demo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return APPS.filter(
      (app) =>
        (category === "all" || app.category === category) &&
        (keyword === "" || app.name.toLowerCase().includes(keyword)),
    );
  }, [category, query]);

  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-full max-w-3xl flex-col gap-4">
        <header className="flex flex-col gap-1">
          <h3 className="m-0 text-h3 font-strong">App store</h3>
          <p className="m-0 text-sm font-field typo-secondary">
            Third-party installers stored for the team — upload a package and publish it to the download page.
          </p>
        </header>
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-56">
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search apps…"
              aria-label="Search apps"
            />
          </div>
          <div className="w-44">
            <Select aria-label="Category" value={category} onValueChange={setCategory} options={CATEGORY_OPTIONS} />
          </div>
          <Button>Upload package</Button>
        </div>
        <Table
          data={rows}
          rowKey={(row) => row.name}
          columns={COLUMNS}
          empty="No apps match the current filters."
        />
      </div>
    </div>
  );
}