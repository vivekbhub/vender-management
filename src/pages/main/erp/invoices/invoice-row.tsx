import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { DocIcon } from "@/icons";
import type { ErpSalesInvoice, InvoicePaymentStatus } from "./types";

export interface InvoiceRowProps {
  invoice: ErpSalesInvoice;
  onViewInvoice: (invoice: ErpSalesInvoice) => void;
}

const statusConfig: Record<
  InvoicePaymentStatus,
  { label: string; color: "success" | "warning" | "error" | "info" }
> = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  overdue: { label: "Overdue", color: "error" },
  processing: { label: "Processing", color: "info" },
};

export default function InvoiceRow({
  invoice,
  onViewInvoice,
}: InvoiceRowProps) {
  const status = statusConfig[invoice.paymentStatus];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* Invoice# & PO */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <button
            type="button"
            onClick={() => onViewInvoice(invoice)}
            className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {invoice.invoiceNumber}
          </button>
          <span className="block font-mono text-xs text-gray-500 dark:text-gray-400">
            Ref: {invoice.poReference}
          </span>
        </div>
      </TableCell>

      {/* Client & Tax ID */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {invoice.clientName}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {invoice.clientCountry} • Tax ID: {invoice.clientTaxId}
          </span>
        </div>
      </TableCell>

      {/* Dates & Terms */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            Due: {invoice.dueDate}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Issued: {invoice.invoiceDate} ({invoice.paymentTerms})
          </span>
        </div>
      </TableCell>

      {/* Subtotal & Tax */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm text-gray-700 dark:text-gray-300">
            ${invoice.subtotal.toLocaleString()}
          </span>
          <span className="block text-xs text-gray-400">
            Tax: ${invoice.taxAmount.toLocaleString()}
          </span>
        </div>
      </TableCell>

      {/* Total Amount */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <span className="block text-sm font-bold text-gray-800 dark:text-white/90">
          ${invoice.totalAmount.toLocaleString()} {invoice.currency}
        </span>
      </TableCell>

      {/* Payment Status */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <Badge variant="light" size="sm" color={status.color}>
          {status.label}
        </Badge>
      </TableCell>

      {/* Action */}
      <TableCell className="px-5 py-4 text-end sm:px-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewInvoice(invoice)}
          className="gap-1 text-xs"
        >
          <DocIcon className="size-3.5" />
          <span>View Invoice</span>
        </Button>
      </TableCell>
    </TableRow>
  );
}
