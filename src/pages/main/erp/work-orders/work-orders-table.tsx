import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "@/icons";
import { useMemo, useState } from "react";
import type { ErpWorkOrder, WorkOrderStatus } from "./types";
import WorkOrderRow from "./work-order-row";

export interface WorkOrdersTableProps {
  orders: ErpWorkOrder[];
  onViewDetails: (wo: ErpWorkOrder) => void;
}

const statusFilterTabs: { label: string; value: WorkOrderStatus | "all" }[] = [
  { label: "All Orders", value: "all" },
  { label: "In Production", value: "in_production" },
  { label: "Scheduled", value: "scheduled" },
  { label: "QA Inspection", value: "quality_inspection" },
  { label: "Completed", value: "completed" },
  { label: "On Hold", value: "on_hold" },
];

const ITEMS_PER_PAGE = 8;

export default function WorkOrdersTable({
  orders,
  onViewDetails,
}: WorkOrdersTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<WorkOrderStatus | "all">(
    "all",
  );
  const [shiftFilter, setShiftFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return orders.filter((wo) => {
      const matchesSearch =
        wo.workOrderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wo.bomCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wo.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wo.assignedCell.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wo.supervisor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ? true : wo.status === statusFilter;

      const matchesShift =
        shiftFilter === "all" ? true : wo.shift.includes(shiftFilter);

      return matchesSearch && matchesStatus && matchesShift;
    });
  }, [orders, searchTerm, statusFilter, shiftFilter]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const currentItems = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Header Controls */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Shop Floor Manufacturing Orders & BOM Execution
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Live routing of bill of materials, cell machine allocations, shift
              supervisors, and scrap tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search WO#, BOM, cell..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="ps-9"
              />
            </div>

            <select
              value={shiftFilter}
              onChange={(e) => {
                setShiftFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Shifts</option>
              <option value="Morning">Morning Shift</option>
              <option value="Swing">Swing Shift</option>
              <option value="Night">Night Shift</option>
            </select>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pt-2">
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            const count =
              tab.value === "all"
                ? orders.length
                : orders.filter((i) => i.status === tab.value).length;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setCurrentPage(1);
                }}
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

      {/* Table */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Work Order / BOM Code
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Finished Assembly & Class
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Target vs Completed
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Shop Cell & Lead
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                BOM Readiness & Labor
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Due Schedule
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Status
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-end text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Action
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
            {currentItems.length > 0 ? (
              currentItems.map((wo) => (
                <WorkOrderRow
                  key={wo.id}
                  wo={wo}
                  onViewDetails={onViewDetails}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No work orders match your current filter criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-4 sm:px-6 dark:border-gray-800">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Showing{" "}
          <span className="font-semibold text-gray-800 dark:text-white/90">
            {(currentPage - 1) * ITEMS_PER_PAGE + 1}
          </span>{" "}
          to{" "}
          <span className="font-semibold text-gray-800 dark:text-white/90">
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-800 dark:text-white/90">
            {filteredData.length}
          </span>{" "}
          Work Orders
        </span>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="xs"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="gap-1"
          >
            <ChevronLeftIcon className="size-4" />
            Prev
          </Button>
          <span className="px-2 text-xs font-medium text-gray-600 dark:text-gray-300">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="xs"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="gap-1"
          >
            Next
            <ChevronRightIcon className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
