"use client";

import { useMemo, useState } from "react";
import { usePagination, type TableColumn } from "@/ui";
import { Button, Input, Pagination, Popover, Select, Table } from "@/ui/skins";
import { ListFilterIcon } from "@/ui/icons/icon-list-filter";
import { PlusIcon } from "@/ui/icons/icon-plus";
import { CATEGORY_OPTIONS, SPECIMEN_OPTIONS, TESTS, TYPE_OPTIONS, type LabTest } from "./data";

const PAGE_SIZES = [10, 20, 50];

type TestRow = LabTest & { actions?: never };

const COLUMNS: TableColumn<TestRow>[] = [
  { key: "code", header: "Code" },
  { key: "name", header: "Test name", span: 2 },
  { key: "abbreviation", header: "Abbreviation" },
  { key: "category", header: "Category" },
  { key: "type", header: "Type" },
  { key: "unit", header: "Unit" },
  { key: "range", header: "Range" },
  {
    key: "actions",
    header: "",
    align: "right",
    render: (row: LabTest) => (
      <div className="flex items-center justify-end gap-1">
        <Button data-variant="text" aria-label={`Edit ${row.name}`}>
          Edit
        </Button>
        <Button data-variant="text" data-destructive aria-label={`Delete ${row.name}`}>
          Delete
        </Button>
      </div>
    ),
  },
];

export default function Demo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [specimen, setSpecimen] = useState("all");
  const [draft, setDraft] = useState({ type: "all", specimen: "all" });
  const [moreOpen, setMoreOpen] = useState(false);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return TESTS.filter(
      (test) =>
        (category === "all" || test.category === category) &&
        (type === "all" || test.type === type) &&
        (specimen === "all" || test.specimen === specimen) &&
        (keyword === "" ||
          [test.code, test.name, test.abbreviation].some((field) =>
            field.toLowerCase().includes(keyword),
          )),
    );
  }, [category, query, specimen, type]);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pagination = usePagination({ base: 1, total: totalPages });
  const page = Math.min(pagination.index, totalPages);
  const visible: TestRow[] = rows.slice((page - 1) * pageSize, page * pageSize);
  const activeMore = Number(type !== "all") + Number(specimen !== "all");
  const resetPage = () => pagination.goTo(1);

  const openMore = (open: boolean) => {
    if (open) setDraft({ type, specimen });
    setMoreOpen(open);
  };

  const applyMore = () => {
    setType(draft.type);
    setSpecimen(draft.specimen);
    setMoreOpen(false);
    resetPage();
  };

  const resetMore = () => {
    setDraft({ type: "all", specimen: "all" });
    setType("all");
    setSpecimen("all");
    setMoreOpen(false);
    resetPage();
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h3 className="m-0 text-h3 font-strong">Test dictionary</h3>
        <p className="m-0 text-sm font-field typo-secondary">
          Shared lab tests mapped to LOINC codes — search, narrow the list, and keep the catalog current.
        </p>
      </header>

      <div className="flex flex-wrap items-end gap-2">
        <div className="w-72 min-w-0">
          <Input
            type="search"
            label="Code, name or abbreviation"
            labelPlacement="top"
            placeholder="Search tests"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetPage();
            }}
          />
        </div>
        <div className="w-40">
          <Select
            label="Category"
            labelPlacement="top"
            value={category}
            onValueChange={(value) => {
              setCategory(value);
              resetPage();
            }}
            options={CATEGORY_OPTIONS}
          />
        </div>
        <Popover
          alignX="start"
          open={moreOpen}
          onOpenChange={openMore}
          trigger={
            <>
              <ListFilterIcon className="size-4" aria-hidden />
              More filters{activeMore > 0 ? ` (${activeMore})` : ""}
            </>
          }
          classNames={{ content: "w-80" }}
        >
          <div className="flex flex-col gap-3 p-3">
            <div className="grid grid-cols-2 gap-2">
              <Select
                label="Type"
                labelPlacement="top"
                value={draft.type}
                onValueChange={(value) => setDraft((current) => ({ ...current, type: value }))}
                options={TYPE_OPTIONS}
              />
              <Select
                label="Specimen"
                labelPlacement="top"
                value={draft.specimen}
                onValueChange={(value) => setDraft((current) => ({ ...current, specimen: value }))}
                options={SPECIMEN_OPTIONS}
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button data-variant="text" onClick={resetMore}>
                Reset
              </Button>
              <Button onClick={applyMore}>Apply</Button>
            </div>
          </div>
        </Popover>
        <Button className="ms-auto" icon={<PlusIcon className="size-4" aria-hidden />}>
          Add test
        </Button>
      </div>

      <Table data={visible} rowKey={(row) => row.code} columns={COLUMNS} empty="No tests match the current filters." />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm font-field typo-secondary">
          {rows.length} of {TESTS.length} tests
        </p>
        <Pagination
          className="w-auto"
          page={page}
          totalPages={totalPages}
          onPageChange={pagination.goTo}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZES}
          onPageSizeChange={(size) => {
            setPageSize(size);
            resetPage();
          }}
        />
      </div>
    </div>
  );
}