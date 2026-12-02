import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { DocIcon, LayerIcon, TruckDeliveryIcon } from "@/icons";
import type { VendorOrder, VendorOrderStatus } from "./types";

export interface VendorOrderRowProps {
  order: VendorOrder;
  onOpenAssignModal: (order: VendorOrder) => void;
  onOpenRevisionModal: (order: VendorOrder) => void;
  onOpenManageQtyModal: (order: VendorOrder) => void;
}

const statusBadgeConfig: Record<
  VendorOrderStatus,
  { label: string; color: "success" | "warning" | "error" | "info" | "primary" | "gray" }
> = {
  draft: { label: "Draft PO", color: "gray" },
  assigned: { label: "Assigned", color: "primary" },
  in_production: { label: "In Production", color: "info" },
  quality_inspection: { label: "QA Check", color: "warning" },
  dispatched: { label: "Dispatched", color: "primary" },
  delivered: { label: "Delivered", color: "success" },
};

export default function VendorOrderRow({
  order,
  onOpenAssignModal,
  onOpenRevisionModal,
  onOpenManageQtyModal,
}: VendorOrderRowProps) {
  const status = statusBadgeConfig[order.status];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* PO Number & Revision */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <button
            type="button"
            onClick={() => onOpenRevisionModal(order)}
            className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {order.poNumber}
          </button>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="inline-block rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
              {order.currentRevision}
            </span>
            <span className="text-[11px] text-gray-400">
              ({order.revisions.length} revs)
            </span>
          </div>
        </div>
      </TableCell>

      {/* Product Name & CNC Material */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {order.productName}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Material: <span className="font-semibold text-gray-700 dark:text-gray-300">{order.cncMaterial}</span> • <span className="font-mono">{order.productSku}</span>
          </span>
        </div>
      </TableCell>

      {/* Given Date & Delivery Date */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
            Given: {order.givenDate}
          </span>
          <span className="block text-[11px] font-medium text-brand-600 dark:text-brand-400">
            Due: {order.deliveryDueDate}
          </span>
          <span className="inline-block mt-0.5 rounded bg-gray-100 px-1.5 py-0.2 text-[10px] font-semibold text-gray-600 dark:bg-white/10 dark:text-gray-300">
            {order.month}
          </span>
        </div>
      </TableCell>

      {/* Given Qty vs Rejected Qty & Progress */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div className="w-36">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-gray-800 dark:text-white/90">
              {order.completedQuantity} / {order.givenQuantity} pcs
            </span>
            <span className="font-semibold text-success-600">
              {order.yieldRate.toFixed(1)}%
            </span>
          </div>

          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                order.yieldRate >= 98 ? "bg-success-500" : "bg-brand-500"
              }`}
              style={{ width: `${Math.min(order.yieldRate, 100)}%` }}
            />
          </div>

          <div className="mt-1 flex items-center justify-between text-[11px]">
            <span className="text-gray-500 dark:text-gray-400">
              ${order.totalAmount.toLocaleString()}
            </span>
            {order.rejectedQuantity > 0 ? (
              <span className="font-semibold text-error-600">
                Rej: {order.rejectedQuantity} pcs
              </span>
            ) : (
              <span className="text-[10px] text-gray-400">0 Rejects</span>
            )}
          </div>
        </div>
      </TableCell>

      {/* Assigned Vendor */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-semibold text-gray-800 dark:text-white/90">
            {order.assignedVendorName}
          </span>
          <span className="block text-[11px] text-gray-400 font-mono">
            {order.machineRequired}
          </span>
        </div>
      </TableCell>

      {/* Status */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <Badge variant="light" size="sm" color={status.color}>
          {status.label}
        </Badge>
      </TableCell>

      {/* Actions */}
      <TableCell className="px-5 py-4 text-end sm:px-6">
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="outline"
            size="xs"
            onClick={() => onOpenManageQtyModal(order)}
            title="Manage Given and Rejected Quantities"
            className="gap-1 text-xs"
          >
            <LayerIcon className="size-3" />
            <span>Qty & Scrap</span>
          </Button>
          <Button
            variant="outline"
            size="xs"
            onClick={() => onOpenAssignModal(order)}
            title="Reassign Vendor and Dates"
            className="gap-1 text-xs"
          >
            <TruckDeliveryIcon className="size-3" />
            <span>Assign</span>
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onOpenRevisionModal(order)}
            title="View PO Revisions list"
            className="text-xs"
          >
            <DocIcon className="size-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
