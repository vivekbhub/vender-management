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
import InventoryRow from "./inventory-row";
import type { ErpInventoryItem, InventoryHealthStatus } from "./types";

export interface InventoryTableProps {
  inventoryList: ErpInventoryItem[];
  onViewDetails: (item: ErpInventoryItem) => void;
}

const statusFilterTabs: { label: string; value: InventoryHealthStatus | "all" }[] = [
  { label: "All SKUs", value: "all" },
  { label: "Optimal Stock", value: "in_stock" },
  { label: "Low Stock Alert", value: "low_stock" },
  { label: "Critical Out-of-Stock", value: "critical_stock" },
  { label: "Surplus Inventory", value: "surplus" },
];

const ITEMS_PER_PAGE = 8;

export default function InventoryTable({
  inventoryList,
  onViewDetails,
}: InventoryTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    InventoryHealthStatus | "all"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [warehouseFilter, setWarehouseFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Distinct categories and warehouses
  const categories = useMemo(
    () => Array.from(new Set(inventoryList.map((i) => i.category))),
    [inventoryList],
  );
  const warehouses = useMemo(
    () => Array.from(new Set(inventoryList.map((i) => i.warehouse))),
    [inventoryList],
  );

  const filteredData = useMemo(() => {
    return inventoryList.filter((item) => {
      const matchesSearch =
        item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.binLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.primarySupplier.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ? true : item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "all" ? true : item.category === categoryFilter;

      const matchesWarehouse =
        warehouseFilter === "all" ? true : item.warehouse === warehouseFilter;

      return (
        matchesSearch && matchesStatus && matchesCategory && matchesWarehouse
      );
    });
  }, [inventoryList, searchTerm, statusFilter, categoryFilter, warehouseFilter]);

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
              Enterprise Inventory & Warehouse Bin Stock
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Master materials ledger tracking on-hand counts, allocated
              reservations, safety thresholds, and valuations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search SKU, item, bin..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="ps-9"
              />
            </div>

            {/* Warehouse Filter */}
            <select
              value={warehouseFilter}
              onChange={(e) => {
                setWarehouseFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Warehouses</option>
              {warehouses.map((wh) => (
                <option key={wh} value={wh}>
                  {wh}
                </option>
              ))}
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pt-2">
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            const count =
              tab.value === "all"
                ? inventoryList.length
                : inventoryList.filter((i) => i.status === tab.value).length;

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
                Item Name & SKU
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Warehouse & Bin Location
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Available / On-Hand
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Reorder Threshold
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Valuation / Unit Cost
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Primary Supplier & Audit
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Stock Health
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
              currentItems.map((item) => (
                <InventoryRow
                  key={item.id}
                  item={item}
                  onViewDetails={onViewDetails}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No inventory items match your current filter criteria.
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
          Items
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
