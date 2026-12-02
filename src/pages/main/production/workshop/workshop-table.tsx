import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SearchIcon } from "@/icons";
import { useState } from "react";
import { workshopProductsData } from "./data";
import type { WorkshopProduct, WorkshopStatus } from "./types";
import WorkshopRow from "./workshop-row";

const statusFilterTabs: { label: string; value: WorkshopStatus | "all" }[] = [
  { label: "All Items", value: "all" },
  { label: "Operational", value: "operational" },
  { label: "Rush Lines", value: "rush" },
  { label: "Maintenance", value: "maintenance" },
  { label: "Idle / Standby", value: "idle" },
];

export default function WorkshopTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<WorkshopStatus | "all">(
    "all",
  );
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filteredData = workshopProductsData.filter((item: WorkshopProduct) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.workshopLine.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.stationLead.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : item.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" ? true : item.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Header controls: Search & Filter */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Workshop Floor Inventory & Live Line Status
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Real-time monitoring of in-house manufacturing cells, assembly
              bays, and stock thresholds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search line, product, lead..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ps-9"
              />
            </div>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent Priority</option>
              <option value="high">High Priority</option>
              <option value="normal">Normal Priority</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pt-2">
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            const count =
              tab.value === "all"
                ? workshopProductsData.length
                : workshopProductsData.filter((i) => i.status === tab.value)
                    .length;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-brand-500 text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Data */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Workshop Product / SKU
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Manufacturing Line & Lead
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                On-Hand Stock & Alert
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Active WIP & Cycle
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Daily Yield & Target
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Priority
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-end text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Line Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <WorkshopRow key={item.id} item={item} />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No workshop products match your current search or filter
                  criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
