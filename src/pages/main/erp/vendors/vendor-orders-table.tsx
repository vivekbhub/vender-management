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
import type { ErpVendor, VendorOrder, VendorOrderStatus } from "./types";
import VendorOrderRow from "./vendor-order-row";

export interface VendorOrdersTableProps {
  orders: VendorOrder[];
  vendors: ErpVendor[];
  onOpenAssignModal: (order: VendorOrder) => void;
  onOpenRevisionModal: (order: VendorOrder) => void;
  onOpenManageQtyModal: (order: VendorOrder) => void;
}

const statusFilterTabs: { label: string; value: VendorOrderStatus | "all" }[] = [
  { label: "All Statuses", value: "all" },
  { label: "In Production", value: "in_production" },
  { label: "Assigned", value: "assigned" },
  { label: "QA Check", value: "quality_inspection" },
  { label: "Dispatched", value: "dispatched" },
  { label: "Delivered", value: "delivered" },
];

const ITEMS_PER_PAGE = 8;

export default function VendorOrdersTable({
  orders,
  vendors,
  onOpenAssignModal,
  onOpenRevisionModal,
  onOpenManageQtyModal,
}: VendorOrdersTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("2026");
  const [monthFilter, setMonthFilter] = useState<string>("March-2026");
  const [vendorFilter, setVendorFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<VendorOrderStatus | "all">(
    "all",
  );
  const [currentPage, setCurrentPage] = useState(1);

  // Distinct available months for the selected year
  const availableMonths = useMemo(() => {
    const relevant =
      yearFilter === "all"
        ? orders
        : orders.filter((o) => o.year.toString() === yearFilter);
    const months = Array.from(new Set(relevant.map((o) => o.month)));
    return ["All Months", ...months];
  }, [orders, yearFilter]);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      const matchesSearch =
        ord.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ord.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ord.productSku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ord.currentRevision.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ord.assignedVendorName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesYear =
        yearFilter === "all" ? true : ord.year.toString() === yearFilter;

      const matchesMonth =
        monthFilter === "All Months" ? true : ord.month === monthFilter;

      const matchesVendor =
        vendorFilter === "all" ? true : ord.assignedVendorId === vendorFilter;

      const matchesStatus =
        statusFilter === "all" ? true : ord.status === statusFilter;

      return (
        matchesSearch &&
        matchesYear &&
        matchesMonth &&
        matchesVendor &&
        matchesStatus
      );
    });
  }, [orders, searchTerm, yearFilter, monthFilter, vendorFilter, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE) || 1;
  const currentItems = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Controls Bar */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Purchase Orders Across Years & Revision Tracking
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Filter orders across years, month-wise releases, product names, PO numbers, and vendor assignments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search PO#, product, rev..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="ps-9"
              />
            </div>

            {/* Year Filter */}
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setMonthFilter("All Months");
                setCurrentPage(1);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Years</option>
              <option value="2026">Year 2026 (Current)</option>
              <option value="2025">Year 2025</option>
              <option value="2024">Year 2024</option>
            </select>

            {/* Vendor Filter */}
            <select
              value={vendorFilter}
              onChange={(e) => {
                setVendorFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All 5 Vendors</option>
              {vendors.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Month-Wise Tabs */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto border-t border-gray-100 pt-3 dark:border-white/5">
          <span className="me-1 text-xs font-semibold uppercase text-gray-400">
            Months:
          </span>
          {availableMonths.map((m) => {
            const isActive = monthFilter === m;
            const count =
              m === "All Months"
                ? orders.filter(
                    (o) => yearFilter === "all" || o.year.toString() === yearFilter,
                  ).length
                : orders.filter((o) => o.month === m).length;

            return (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMonthFilter(m);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-brand-500 text-white shadow-xs font-semibold"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                }`}
              >
                <span>{m}</span>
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

        {/* Status Filter Pills */}
        <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto">
          <span className="me-1 text-xs font-semibold uppercase text-gray-400">
            Status:
          </span>
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-gray-800 text-white dark:bg-white dark:text-gray-900 shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                PO Number & Revision
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                CNC Component & Spec
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Given & Due Dates
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Machining Qty & Scrap Yield
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Assigned CNC Vendor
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
                Actions
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
            {currentItems.length > 0 ? (
              currentItems.map((ord) => (
                <VendorOrderRow
                  key={ord.id}
                  order={ord}
                  onOpenAssignModal={onOpenAssignModal}
                  onOpenRevisionModal={onOpenRevisionModal}
                  onOpenManageQtyModal={onOpenManageQtyModal}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No purchase orders found matching your selected month and filters.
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
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredOrders.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-800 dark:text-white/90">
            {filteredOrders.length}
          </span>{" "}
          Purchase Orders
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
