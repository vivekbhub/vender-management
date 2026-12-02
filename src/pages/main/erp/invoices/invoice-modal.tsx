import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DocIcon, DownloadIcon } from "@/icons";
import { useState } from "react";
import type { ErpSalesInvoice, InvoicePaymentStatus } from "./types";

export interface InvoiceModalProps {
  invoice: ErpSalesInvoice | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusBadgeConfig: Record<
  InvoicePaymentStatus,
  { label: string; color: "success" | "warning" | "error" | "info" }
> = {
  paid: { label: "Paid & Settled", color: "success" },
  pending: { label: "Payment Pending", color: "warning" },
  overdue: { label: "Payment Overdue", color: "error" },
  processing: { label: "Processing Clearance", color: "info" },
};

export default function InvoiceModal({
  invoice,
  open,
  onOpenChange,
}: InvoiceModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  if (!invoice) return null;

  const status = statusBadgeConfig[invoice.paymentStatus];

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
                <DocIcon className="size-6" />
              </div>
              <div>
                <DialogTitle className="flex items-center gap-2 text-lg font-bold">
                  <span>Commercial Tax Invoice</span>
                  <span className="font-mono text-brand-600 dark:text-brand-400">
                    {invoice.invoiceNumber}
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                  PO Reference: {invoice.poReference}
                </DialogDescription>
              </div>
            </div>

            <Badge variant="solid" color={status.color} size="default">
              {status.label}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-2 text-xs">
          {/* Client & Billing Info */}
          <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2 dark:bg-white/[0.03]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Billed To:
              </span>
              <p className="mt-1 text-sm font-bold text-gray-800 dark:text-white/90">
                {invoice.clientName}
              </p>
              <p className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                Tax ID: {invoice.clientTaxId}
              </p>
              <p className="mt-0.5 text-gray-500 dark:text-gray-400">
                {invoice.destinationAddress}
              </p>
            </div>

            <div className="sm:text-end">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Invoice Details:
              </span>
              <p className="mt-1 font-medium text-gray-700 dark:text-gray-300">
                Date: <span className="font-semibold">{invoice.invoiceDate}</span>
              </p>
              <p className="font-medium text-gray-700 dark:text-gray-300">
                Due: <span className="font-semibold">{invoice.dueDate}</span>
              </p>
              <p className="font-medium text-gray-700 dark:text-gray-300">
                Terms: <span className="font-semibold">{invoice.paymentTerms}</span>
              </p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="border-b border-gray-100 bg-gray-50 px-4 py-2.5 font-semibold text-gray-700 dark:border-gray-800 dark:bg-white/[0.02] dark:text-gray-300">
              <div className="grid grid-cols-12 gap-2 text-start">
                <span className="col-span-6">Item Description / SKU</span>
                <span className="col-span-2 text-center">Qty</span>
                <span className="col-span-2 text-end">Unit Price</span>
                <span className="col-span-2 text-end">Total</span>
              </div>
            </div>

            <div className="divide-y divide-gray-100 p-3 dark:divide-gray-800">
              {invoice.items.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 items-center gap-2 py-2 text-xs"
                >
                  <div className="col-span-6">
                    <p className="font-medium text-gray-800 dark:text-white/90">
                      {item.description}
                    </p>
                    <span className="font-mono text-[10px] text-brand-600 dark:text-brand-400">
                      SKU: {item.sku}
                    </span>
                  </div>
                  <span className="col-span-2 text-center font-mono">
                    {item.quantity.toLocaleString()}
                  </span>
                  <span className="col-span-2 text-end font-mono">
                    ${item.unitPrice.toFixed(2)}
                  </span>
                  <span className="col-span-2 text-end font-mono font-bold text-gray-800 dark:text-white/90">
                    ${item.total.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Calculation Breakdown */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2 rounded-xl bg-gray-50 p-3 text-xs dark:bg-white/[0.03]">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal:</span>
                <span className="font-mono font-medium">
                  ${invoice.subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax / VAT:</span>
                <span className="font-mono font-medium">
                  ${invoice.taxAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Freight / Shipping:</span>
                <span className="font-mono font-medium">
                  ${invoice.shippingFee.toLocaleString()}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-800 dark:border-gray-700 dark:text-white/90">
                <span>Total Invoiced:</span>
                <span className="font-mono text-sm text-brand-600 dark:text-brand-400">
                  ${invoice.totalAmount.toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            className="gap-1.5"
          >
            <DownloadIcon className="size-4" />
            {downloaded ? "PDF Downloaded!" : "Download PDF Invoice"}
          </Button>

          <Button
            variant="default"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
