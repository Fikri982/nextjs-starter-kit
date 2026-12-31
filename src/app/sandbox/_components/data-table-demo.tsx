"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { DataTable } from "@/components/table/data-table";
import type { DataTableFeatures } from "@/components/table/features";

type ComponentRow = {
  name: string;
  category: string;
  status: "Ready" | "Planned";
};

const columnHelper = createColumnHelper<DataTableFeatures, ComponentRow>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Komponen",
  }),
  columnHelper.accessor("category", {
    header: "Kategori",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.category}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ row }) => (
      <span className="rounded-full border bg-muted px-2 py-0.5 font-mono text-xs">
        {row.original.status}
      </span>
    ),
  }),
]);

const sampleData: ComponentRow[] = [
  { name: "Button", category: "Action", status: "Ready" },
  { name: "Input", category: "Form", status: "Ready" },
  { name: "Dialog", category: "Overlay", status: "Ready" },
  { name: "Table", category: "Data Display", status: "Ready" },
  { name: "Sonner", category: "Feedback", status: "Ready" },
  { name: "Card", category: "Layout", status: "Ready" },
  { name: "Dropdown Menu", category: "Overlay", status: "Ready" },
  { name: "Sheet", category: "Overlay", status: "Ready" },
  { name: "Skeleton", category: "Feedback", status: "Ready" },
  { name: "DataTable (v9)", category: "Data Display", status: "Ready" },
  { name: "Form (RHF + Zod)", category: "Form", status: "Planned" },
  { name: "Fetch Wrapper", category: "Data", status: "Planned" },
];

export function DataTableDemo() {
  return (
    <DataTable
      columns={columns}
      data={sampleData}
      searchPlaceholder="Cari komponen atau kategori..."
      initialPageSize={5}
    />
  );
}
