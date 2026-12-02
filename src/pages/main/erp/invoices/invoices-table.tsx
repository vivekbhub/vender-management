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
import { erpSalesInvoicesData } from "./data";
import InvoiceModal from "./invoice-modal";
import InvoiceRow from "./invoice-row";
import type { ErpSalesInvoice, InvoicePaymentStatus } from "./types";

const statusFilterTabs: { label: string; value: InvoicePaymentStatus | "all" }[] = [
  { label: "All Invoices", value: "all" },
  { label: "Paid & Settled", value: "paid" },
  { label: "Pending Payment", value: "pending" },
  { label: "Overdue Alert", value: "overdue" },
  { label: "Processing", value: "processing" },
];

const ITEMS_PER_PAGE = 8;

export default function InvoicesTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    InvoicePaymentStatus | "all"
  >("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] =
    useState<ErpSalesInvoice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewInvoice = (inv: ErpSalesInvoice) => {
    setSelectedInvoice(inv);
    setIsModalOpen(true);
  };

  const filteredData = useMemo(() => {
    return erpSalesInvoicesData.filter((inv) => {
      const matchesSearch =
        inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.poReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.clientCountry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.clientTaxId.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ? true : inv.paymentStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const currentItems = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Search & Filters */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Commercial Invoices & Accounts Receivable
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Track customer invoicing, tax declarations, credit payment terms,
              and receivables aging.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search invoice#, client, PO..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="ps-9"
            />
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pt-2">
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            const count =
              tab.value === "all"
                ? erpSalesInvoicesData.length
                : erpSalesInvoicesData.filter((i) => i.paymentStatus === tab.value)
                    .length;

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
                Invoice # / PO Reference
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Customer Account & Tax ID
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Due Date & Terms
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Subtotal & Tax
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Total Invoiced
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Payment Status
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
              currentItems.map((inv) => (
                <InvoiceRow
                  key={inv.id}
                  invoice={inv}
                  onViewInvoice={handleViewInvoice}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No invoices match your current search or filter criteria.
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
          Commercial Invoices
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

      {/* View Invoice Modal */}
      <InvoiceModal
        invoice={selectedInvoice}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
