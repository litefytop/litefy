"use client";

import { useMemo, useState, type FormEvent } from "react";
import { usePagination, type TableColumn } from "@/ui";
import { PlusIcon } from "@/ui/icons/icon-plus";
import { RotateCcwIcon } from "@/ui/icons/icon-rotate-ccw";
import { SearchIcon } from "@/ui/icons/icon-search";
import { Button, Collapse, Input, Pagination, Select, Table } from "@/ui/skins";

type RequestStatus = "Pending" | "In progress" | "Reviewed" | "Returned" | "Void";

interface LabRequest {
  accession: string;
  patient: string;
  sex: "Male" | "Female";
  panel: string;
  department: string;
  status: RequestStatus;
  patientType: "Outpatient" | "Inpatient" | "Checkup";
  specimen: "Blood" | "Serum" | "Urine";
  priority: "Routine" | "Urgent";
  requestedOn: string;
  doctor: string;
  reviewer: string;
}

type RequestRow = LabRequest & { actions?: never };

interface Filters {
  query: string;
  status: string;
  department: string;
  patientType: string;
  sex: string;
  specimen: string;
  priority: string;
  requestedAfter: string;
  doctor: string;
  reviewer: string;
}

const REQUESTS: RequestRow[] = [
  {
    accession: "LAB-20261219-001",
    patient: "Mingyuan Zhang",
    sex: "Male",
    panel: "CBC (5-part)",
    department: "General clinic",
    status: "Pending",
    patientType: "Outpatient",
    specimen: "Blood",
    priority: "Routine",
    requestedOn: "2026-12-19",
    doctor: "Dr. Chen",
    reviewer: "",
  },
  {
    accession: "LAB-20261219-002",
    patient: "Xiulan Li",
    sex: "Female",
    panel: "Liver panel",
    department: "Internal med.",
    status: "In progress",
    patientType: "Outpatient",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-19",
    doctor: "Dr. Liu",
    reviewer: "",
  },
  {
    accession: "LAB-20261219-003",
    patient: "Jianguo Chen",
    sex: "Male",
    panel: "Urinalysis",
    department: "Emergency",
    status: "Reviewed",
    patientType: "Outpatient",
    specimen: "Urine",
    priority: "Urgent",
    requestedOn: "2026-12-19",
    doctor: "Dr. Zhao",
    reviewer: "Dr. Yang",
  },
  {
    accession: "LAB-20261219-004",
    patient: "Fang Wang",
    sex: "Female",
    panel: "Renal panel",
    department: "Pediatrics",
    status: "Reviewed",
    patientType: "Outpatient",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-19",
    doctor: "Dr. Chen",
    reviewer: "Dr. Sun",
  },
  {
    accession: "LAB-20261219-005",
    patient: "Zhiqiang Liu",
    sex: "Male",
    panel: "Lipid panel",
    department: "Health check",
    status: "Pending",
    patientType: "Checkup",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-19",
    doctor: "Dr. Wu",
    reviewer: "",
  },
  {
    accession: "LAB-20261218-006",
    patient: "Hui Zhou",
    sex: "Female",
    panel: "Thyroid panel",
    department: "Endocrine",
    status: "Reviewed",
    patientType: "Outpatient",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-18",
    doctor: "Dr. Ma",
    reviewer: "Dr. Yang",
  },
  {
    accession: "LAB-20261218-007",
    patient: "Lei Wu",
    sex: "Male",
    panel: "Cardiac panel",
    department: "Cardiology",
    status: "In progress",
    patientType: "Inpatient",
    specimen: "Serum",
    priority: "Urgent",
    requestedOn: "2026-12-18",
    doctor: "Dr. Zhao",
    reviewer: "",
  },
  {
    accession: "LAB-20261218-008",
    patient: "Yan Xu",
    sex: "Female",
    panel: "HbA1c",
    department: "Endocrine",
    status: "Reviewed",
    patientType: "Outpatient",
    specimen: "Blood",
    priority: "Routine",
    requestedOn: "2026-12-18",
    doctor: "Dr. Ma",
    reviewer: "Dr. Sun",
  },
  {
    accession: "LAB-20261218-009",
    patient: "Peng Sun",
    sex: "Male",
    panel: "Coagulation",
    department: "Surgery",
    status: "Pending",
    patientType: "Inpatient",
    specimen: "Blood",
    priority: "Urgent",
    requestedOn: "2026-12-18",
    doctor: "Dr. Wu",
    reviewer: "",
  },
  {
    accession: "LAB-20261217-010",
    patient: "Jing Ma",
    sex: "Female",
    panel: "Electrolytes",
    department: "Emergency",
    status: "Reviewed",
    patientType: "Inpatient",
    specimen: "Serum",
    priority: "Urgent",
    requestedOn: "2026-12-17",
    doctor: "Dr. Zhao",
    reviewer: "Dr. Yang",
  },
  {
    accession: "LAB-20261217-011",
    patient: "Tao Zhu",
    sex: "Male",
    panel: "CRP",
    department: "Internal med.",
    status: "Returned",
    patientType: "Outpatient",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-17",
    doctor: "Dr. Liu",
    reviewer: "Dr. Sun",
  },
  {
    accession: "LAB-20261216-012",
    patient: "Ling Hu",
    sex: "Female",
    panel: "Ferritin",
    department: "Health check",
    status: "Reviewed",
    patientType: "Checkup",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-16",
    doctor: "Dr. Wu",
    reviewer: "Dr. Yang",
  },
  {
    accession: "LAB-20261216-013",
    patient: "Bo Guo",
    sex: "Male",
    panel: "Vitamin D",
    department: "Health check",
    status: "Void",
    patientType: "Checkup",
    specimen: "Serum",
    priority: "Routine",
    requestedOn: "2026-12-16",
    doctor: "Dr. Wu",
    reviewer: "",
  },
  {
    accession: "LAB-20261215-014",
    patient: "Mei Lin",
    sex: "Female",
    panel: "Blood gas",
    department: "Emergency",
    status: "Pending",
    patientType: "Inpatient",
    specimen: "Blood",
    priority: "Urgent",
    requestedOn: "2026-12-15",
    doctor: "Dr. Zhao",
    reviewer: "",
  },
];

const EMPTY_FILTERS: Filters = {
  query: "",
  status: "all",
  department: "all",
  patientType: "all",
  sex: "all",
  specimen: "all",
  priority: "all",
  requestedAfter: "",
  doctor: "",
  reviewer: "",
};

const ADVANCED_KEYS: (keyof Filters)[] = [
  "patientType",
  "sex",
  "specimen",
  "priority",
  "requestedAfter",
  "doctor",
  "reviewer",
];

const PAGE_SIZES = [5, 10, 20];

const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "Pending", label: "Pending" },
  { value: "In progress", label: "In progress" },
  { value: "Reviewed", label: "Reviewed" },
  { value: "Returned", label: "Returned" },
  { value: "Void", label: "Void" },
];

const DEPARTMENT_OPTIONS = [
  { value: "all", label: "All departments" },
  ...Array.from(new Set(REQUESTS.map((request) => request.department))).map((department) => ({
    value: department,
    label: department,
  })),
];

const PATIENT_TYPE_OPTIONS = [
  { value: "all", label: "All types" },
  { value: "Outpatient", label: "Outpatient" },
  { value: "Inpatient", label: "Inpatient" },
  { value: "Checkup", label: "Checkup" },
];

const SEX_OPTIONS = [
  { value: "all", label: "Any sex" },
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
];

const SPECIMEN_OPTIONS = [
  { value: "all", label: "Any specimen" },
  { value: "Blood", label: "Blood" },
  { value: "Serum", label: "Serum" },
  { value: "Urine", label: "Urine" },
];

const PRIORITY_OPTIONS = [
  { value: "all", label: "Any priority" },
  { value: "Routine", label: "Routine" },
  { value: "Urgent", label: "Urgent" },
];

const COLUMNS: TableColumn<RequestRow>[] = [
  {
    key: "accession",
    header: "Accession",
    span: 2,
    width: 128,
    maxWidth: 190,
    className: "whitespace-nowrap",
    render: (request) => <span className="font-mono text-xs">{request.accession}</span>,
  },
  {
    key: "patient",
    header: "Patient",
    span: 3,
    width: 122,
    maxWidth: 220,
    className: "whitespace-nowrap",
    render: (request) => <span className="font-strong">{request.patient}</span>,
  },
  { key: "sex", header: "Sex", span: 1, width: 64, maxWidth: 80, align: "center", className: "whitespace-nowrap" },
  {
    key: "patientType",
    header: "Type",
    span: 2,
    width: 84,
    maxWidth: 110,
    className: "whitespace-nowrap",
  },
  {
    key: "panel",
    header: "Panel",
    span: 3,
    width: 110,
    maxWidth: 220,
    className: "whitespace-nowrap",
  },
  {
    key: "department",
    header: "Department",
    span: 2,
    width: 104,
    maxWidth: 180,
    className: "whitespace-nowrap",
  },
  {
    key: "specimen",
    header: "Specimen",
    span: 2,
    width: 90,
    maxWidth: 120,
    className: "whitespace-nowrap",
  },
  {
    key: "priority",
    header: "Priority",
    span: 2,
    width: 78,
    maxWidth: 100,
    className: "whitespace-nowrap",
    render: (request) =>
      request.priority === "Urgent" ? <span className="font-strong">{request.priority}</span> : request.priority,
  },
  {
    key: "requestedOn",
    header: "Requested",
    span: 2,
    width: 106,
    maxWidth: 140,
    className: "whitespace-nowrap",
    render: (request) => <span className="font-mono text-xs">{request.requestedOn}</span>,
  },
  {
    key: "doctor",
    header: "Doctor",
    span: 2,
    width: 78,
    maxWidth: 120,
    className: "whitespace-nowrap",
  },
  {
    key: "reviewer",
    header: "Reviewer",
    span: 2,
    width: 84,
    maxWidth: 120,
    className: "whitespace-nowrap",
  },
  {
    key: "status",
    header: "Status",
    span: 2,
    width: 108,
    maxWidth: 140,
    className: "whitespace-nowrap",
    render: (request) => <span className={statusClass(request.status)}>{request.status}</span>,
  },
  {
    key: "actions",
    header: "Actions",
    span: 2,
    width: 118,
    maxWidth: 150,
    align: "right",
    className: "whitespace-nowrap",
    render: (request) => (
      <div className="flex items-center justify-end gap-1">
        <Button
          data-variant="text"
          icon={null}
          className="text-xs text-primary-independent"
          aria-label={`View ${request.accession}`}
        >
          View
        </Button>
        <Button
          data-variant="text"
          icon={null}
          className="text-xs"
          aria-label={`Reprint ${request.accession}`}
        >
          Reprint
        </Button>
      </div>
    ),
  },
];

function statusClass(status: RequestStatus): string {
  if (status === "Pending") return "chip bg-info text-info-fg";
  if (status === "In progress") return "chip bg-warning text-warning-fg";
  if (status === "Reviewed") return "chip bg-success text-success-fg";
  if (status === "Returned") return "chip bg-destructive text-destructive-fg";
  return "chip bg-muted text-muted-fg";
}

function includes(value: string, query: string): boolean {
  return value.toLowerCase().includes(query);
}

function matches(request: RequestRow, filters: Filters): boolean {
  const query = filters.query.trim().toLowerCase();
  const doctor = filters.doctor.trim().toLowerCase();
  const reviewer = filters.reviewer.trim().toLowerCase();
  const requestedAfter = filters.requestedAfter.trim();

  if (query && !includes(request.patient, query)) return false;
  if (doctor && !includes(request.doctor, doctor)) return false;
  if (reviewer && !includes(request.reviewer, reviewer)) return false;
  if (requestedAfter && request.requestedOn < requestedAfter) return false;
  if (filters.status !== "all" && request.status !== filters.status) return false;
  if (filters.department !== "all" && request.department !== filters.department) return false;
  if (filters.patientType !== "all" && request.patientType !== filters.patientType) return false;
  if (filters.sex !== "all" && request.sex !== filters.sex) return false;
  if (filters.specimen !== "all" && request.specimen !== filters.specimen) return false;
  if (filters.priority !== "all" && request.priority !== filters.priority) return false;
  return true;
}

function countAdvanced(filters: Filters): number {
  return ADVANCED_KEYS.filter((key) => filters[key] !== EMPTY_FILTERS[key]).length;
}

export default function Demo() {
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [applied, setApplied] = useState<Filters>(EMPTY_FILTERS);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const rows = useMemo(() => REQUESTS.filter((request) => matches(request, applied)), [applied]);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pagination = usePagination({ base: 1, total: totalPages });
  const page = Math.min(pagination.index, totalPages);
  const visible = rows.slice((page - 1) * pageSize, page * pageSize);
  const activeAdvanced = countAdvanced(applied);
  const start = rows.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, rows.length);

  const update = (key: keyof Filters, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const applyFilters = () => {
    setApplied(draft);
    pagination.goTo(1);
  };

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    applyFilters();
  };

  const reset = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    pagination.goTo(1);
  };

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background p-4 md:p-6 lg:p-8">
      <section className="card flex min-w-0 flex-col overflow-hidden bg-card text-card-fg">
        <header className="flex flex-wrap items-start justify-between gap-3 px-4 pb-4 pt-4">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs font-field typo-secondary">Clinical · LIS workspace</span>
            <h2 className="m-0 text-h3 font-strong">Lab requests</h2>
            <p className="m-0 text-sm font-field typo-secondary">
              Search, filter and review incoming test requests.
            </p>
          </div>
          <Button icon={<PlusIcon />}>New request</Button>
        </header>

        <form
          aria-label="Filter lab requests"
          className="flex flex-col gap-4 border-t-hair border-border px-4 pb-4 pt-4"
          onSubmit={search}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              type="search"
              label="Patient"
              labelPlacement="top"
              placeholder="Search patient"
              leading={<SearchIcon className="size-4" aria-hidden />}
              value={draft.query}
              onChange={(event) => update("query", event.target.value)}
            />
            <Select
              label="Status"
              labelPlacement="top"
              options={STATUS_OPTIONS}
              value={draft.status}
              onValueChange={(value) => update("status", value)}
            />
            <Select
              label="Department"
              labelPlacement="top"
              options={DEPARTMENT_OPTIONS}
              value={draft.department}
              onValueChange={(value) => update("department", value)}
            />
            <div className="flex items-center justify-end gap-2 self-end">
              <Button
                type="button"
                data-variant="outline"
                icon={<RotateCcwIcon />}
                onClick={reset}
              >
                Reset
              </Button>
              <Button type="button" icon={<SearchIcon />} onClick={applyFilters}>
                Search
              </Button>
            </div>
          </div>

          <Collapse
            variant="borderless"
            reverse
            open={advancedOpen}
            onOpenChange={setAdvancedOpen}
            label={
              <span className="inline-flex items-center gap-2">
                More filters
                {activeAdvanced > 0 ? (
                  <span className="rounded-pill bg-muted px-2 py-0.5 text-xs font-field text-muted-fg">
                    {activeAdvanced}
                  </span>
                ) : null}
              </span>
            }
            classNames={{ trigger: "px-0 py-1.5", panel: "-mx-2", body: "p-0 px-2 pb-2" }}
          >
            <div
              inert={!advancedOpen}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <Select
                label="Patient type"
                labelPlacement="top"
                options={PATIENT_TYPE_OPTIONS}
                value={draft.patientType}
                onValueChange={(value) => update("patientType", value)}
              />
              <Select
                label="Sex"
                labelPlacement="top"
                options={SEX_OPTIONS}
                value={draft.sex}
                onValueChange={(value) => update("sex", value)}
              />
              <Select
                label="Specimen"
                labelPlacement="top"
                options={SPECIMEN_OPTIONS}
                value={draft.specimen}
                onValueChange={(value) => update("specimen", value)}
              />
              <Select
                label="Priority"
                labelPlacement="top"
                options={PRIORITY_OPTIONS}
                value={draft.priority}
                onValueChange={(value) => update("priority", value)}
              />
              <Input
                label="Requested after"
                labelPlacement="top"
                placeholder="YYYY-MM-DD"
                value={draft.requestedAfter}
                onChange={(event) => update("requestedAfter", event.target.value)}
              />
              <Input
                label="Ordering doctor"
                labelPlacement="top"
                placeholder="Name"
                value={draft.doctor}
                onChange={(event) => update("doctor", event.target.value)}
              />
              <Input
                label="Reviewer"
                labelPlacement="top"
                placeholder="Name"
                value={draft.reviewer}
                onChange={(event) => update("reviewer", event.target.value)}
              />
            </div>
          </Collapse>
        </form>

        <div className="border-t-hair border-border px-4 py-2">
          <Table
            data={visible}
            columns={COLUMNS}
            rowKey={(request) => request.accession}
            caption="Lab requests"
            empty="No lab requests match these filters."
            classNames={{
              caption: "sr-only",
              table: "text-xs",
              frame: "border-0 bg-inherit text-inherit shadow-none",
              body: "max-h-none",
              row: "hover:bg-inherit hover:text-inherit",
              headCell: "px-2 first:pl-0 last:pr-0",
              cell: "px-2 first:pl-0 last:pr-0",
            }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t-hair border-border px-4 py-3">
          <p aria-live="polite" className="m-0 text-sm font-field typo-secondary">
            {rows.length === 0
              ? "No requests to show"
              : `Showing ${start}–${end} of ${rows.length} requests`}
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
              pagination.goTo(1);
            }}
          />
        </div>
      </section>
    </div>
  );
}