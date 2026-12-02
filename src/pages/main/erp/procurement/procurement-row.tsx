import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { ErpPurchaseOrder, ProcurementStatus } from "./types";

export interface ProcurementRowProps {
  po: ErpPurchaseOrder;
}

const statusConfig: Record<
  ProcurementStatus,
  { label: string; color: "success" | "warning" | "error" | "info" | "primary" }
> = {
  approved: { label: "Approved / Issued", color: "info" },
  pending_approval: { label: "Pending Sign-off", color: "warning" },
  dispatched: { label: "Dispatched / In-Transit", color: "primary" },
  customs_hold: { label: "Customs Hold", color: "error" },
  received: { label: "Received & Audited", color: "success" },
};

export default function ProcurementRow({ po }: ProcurementRowProps) {
  const status = statusConfig[po.status];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* PO Number & Items */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">
            {po.poNumber}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {po.lineItemsCount} Line Items • {po.buyerAgent}
          </span>
        </div>
      </TableCell>

      {/* Vendor & Rating */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {po.vendorName}
          </span>
          <div className="mt-1 flex items-center gap-2">
            <Badge
              variant="light"
              size="sm"
              color={po.vendorTier.includes("Tier 1") ? "primary" : "gray"}
            >
              {po.vendorTier}
            </Badge>
            <span className="text-xs font-semibold text-warning-600 dark:text-warning-400">
              ★ {po.vendorRating}
            </span>
            <span className="text-xs text-gray-400">({po.vendorCountry})</span>
          </div>
        </div>
      </TableCell>

      {/* Item Description & Volume */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm text-gray-800 dark:text-white/90">
            {po.itemDescription}
          </span>
          <span className="block font-mono text-xs text-gray-500 dark:text-gray-400">
            Qty: {po.totalVolumeQty.toLocaleString()} units
          </span>
        </div>
      </TableCell>

      {/* Total Amount & Terms */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-bold text-gray-800 dark:text-white/90">
            ${po.totalAmount.toLocaleString()}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Terms: {po.paymentTerms}
          </span>
        </div>
      </TableCell>

      {/* Schedule & Lead Time */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            Expected: {po.expectedDelivery}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Lead Time: {po.leadTimeDays} days (Ordered {po.orderDate})
          </span>
        </div>
      </TableCell>

      {/* Status Badge */}
      <TableCell className="px-5 py-4 text-end sm:px-6">
        <Badge variant="light" size="sm" color={status.color}>
          {status.label}
        </Badge>
      </TableCell>
    </TableRow>
  );
}
