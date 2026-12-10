"use client";

import { useState } from "react";
import { usePagination } from "@/ui";
import { Pagination } from "@/ui/skins";

const PAGE_SIZE_OPTIONS = [10, 20, 50];
const TOTAL_ITEMS = 1286;
const SELECTED = 3;

export default function Demo() {
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const totalPages = Math.max(1, Math.ceil(TOTAL_ITEMS / pageSize));
  const pagination = usePagination({ base: 1, total: totalPages });

  return (
    <Pagination
      page={Math.min(pagination.index, totalPages)}
      totalPages={totalPages}
      onPageChange={pagination.goTo}
      pageSize={pageSize}
      pageSizeOptions={PAGE_SIZE_OPTIONS}
      onPageSizeChange={setPageSize}
      statusBar={
        <>
          <span>Total Rows: {TOTAL_ITEMS.toLocaleString()}</span>
          <span>Selected: {SELECTED}</span>
        </>
      }
      summary={`Showing ${(pagination.index - 1) * pageSize + 1}–${Math.min(
        pagination.index * pageSize,
        TOTAL_ITEMS,
      )} of ${TOTAL_ITEMS.toLocaleString()} items`}
    />
  );
}
