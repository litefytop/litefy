export interface SortParam {
    field: string;
    direction: "asc" | "desc";
}

export type FilterOperator =
    | "is"
    | "isNot"
    | "contains"
    | "notContains"
    | "gt"
    | "gte"
    | "lt"
    | "lte"
    | "between"
    | "notBetween"
    | "before"
    | "after"
    | "isEmpty"
    | "isNotEmpty";

export interface FilterRule {
    id: string;
    field: string;
    operator: FilterOperator;
    value: string | string[] | null;
}

export interface FilterParam {
    field: string;
    operator: FilterOperator;
    value: string | string[] | null;
}

export interface DateRangeValue {
    start: string | null;
    end: string | null;
}

export function isDateRangeValid(value: DateRangeValue): boolean {
    return value.start === null || value.end === null || value.start <= value.end;
}

export function dateRangeToInput(value: DateRangeValue): string {
    if (value.start && value.end) return `${value.start} ${value.end}`;
    return value.start ?? value.end ?? "";
}

export function splitSegments(text: string, separators?: string[]): string[] {
    const list = separators ?? [",", "/", " ", "，", "～", "~", "–"];
    const pattern = new RegExp(`[${list.map((item) => item.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&")).join("")}]+`, "u");
    return text.trim().split(pattern).map((part) => part.trim()).filter(Boolean);
}

function joinDateSegments(parts: string[]): string | null {
    if (parts.length !== 3) return null;
    const [year, month, day] = parts;
    if (!/^\d{4}$/u.test(year) || !/^\d{1,2}$/u.test(month) || !/^\d{1,2}$/u.test(day)) return null;
    const monthNum = Number(month);
    const dayNum = Number(day);
    if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) return null;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export function normalizeDateText(text: string, separators?: string[]): string | null {
    const trimmed = text.trim();
    if (!trimmed) return null;
    if (/^\d{4}-\d{1,2}-\d{1,2}$/u.test(trimmed)) {
        return joinDateSegments(trimmed.split("-"));
    }
    return joinDateSegments(splitSegments(trimmed, separators).filter((part) => /^\d{1,4}$/u.test(part)));
}

export function parseDateRangeInput(text: string, separators?: string[]): DateRangeValue | null {
    const trimmed = text.trim();
    if (!trimmed) return { start: null, end: null };
    const single = normalizeDateText(trimmed, separators);
    if (single) return { start: single, end: null };
    const list = separators ?? [",", "/", " ", "，", "～", "~", "–"];
    const pattern = new RegExp(`[${list.map((item) => item.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&")).join("")}]+`, "u");
    const parts = trimmed.split(pattern).map((part) => part.trim()).filter(Boolean);
    if (parts.length === 3) {
        const start = normalizeDateText(parts.join(" "), separators);
        return start ? { start, end: null } : null;
    }
    if (parts.length === 6) {
        const start = normalizeDateText(parts.slice(0, 3).join(" "), separators);
        const end = normalizeDateText(parts.slice(3).join(" "), separators);
        return start && end ? { start, end } : null;
    }
    if (parts.length === 2) {
        const start = normalizeDateText(parts[0], separators);
        const end = normalizeDateText(parts[1], separators);
        return start && end ? { start, end } : null;
    }
    return null;
}

export function toFilterParams(rules: FilterRule[], sort: SortParam | null = null): { sort: SortParam | null; rules: FilterParam[] } {
    return {
        sort,
        rules: rules.map(({ field, operator, value }) => ({ field, operator, value })),
    };
}

function textAt(row: object, field: string): { text: string; empty: boolean } {
    const raw = (row as Record<string, unknown>)[field];
    const text = raw === null || raw === undefined ? "" : String(raw);
    return { text, empty: raw === null || raw === undefined || text === "" };
}

export function matchRule(row: object, rule: FilterRule): boolean {
    const { text, empty } = textAt(row, rule.field);
    const value = rule.value;
    switch (rule.operator) {
        case "is":
            return Array.isArray(value) && value.includes(text);
        case "isNot":
            return Array.isArray(value) && !value.includes(text);
        case "contains":
            return typeof value === "string" && text.toLowerCase().includes(value.toLowerCase());
        case "notContains":
            return typeof value === "string" && !text.toLowerCase().includes(value.toLowerCase());
        case "gt":
        case "gte":
        case "lt":
        case "lte": {
            if (typeof value !== "string")
                return false;
            const bound = Number(value);
            const current = Number(text);
            if (Number.isNaN(bound) || text === "" || Number.isNaN(current))
                return false;
            if (rule.operator === "gt") return current > bound;
            if (rule.operator === "gte") return current >= bound;
            if (rule.operator === "lt") return current < bound;
            return current <= bound;
        }
        case "between":
        case "notBetween": {
            if (!Array.isArray(value) || value.length !== 2)
                return false;
            const [start, end] = value;
            const inside = text >= start && text <= end;
            return rule.operator === "between" ? inside : !inside;
        }
        case "before":
            return typeof value === "string" && !empty && text < value;
        case "after":
            return typeof value === "string" && !empty && text > value;
        case "isEmpty":
            return empty;
        case "isNotEmpty":
            return !empty;
    }
}

export function applyFilters<T extends object>(rows: T[], rules: FilterRule[]): T[] {
    if (rules.length === 0)
        return rows;
    return rows.filter((row) => rules.every((rule) => matchRule(row, rule)));
}
