import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { BoxIcon, TruckDeliveryIcon } from "@/icons";
import type { OrderDispatchStatus, ProductionOrder } from "./types";

export interface OrderRowProps {
  order: ProductionOrder;
  onViewPackDetail: (order: ProductionOrder) => void;
}

const statusBadgeConfig: Record<
  OrderDispatchStatus,
  { label: string; color: "warning" | "info" | "primary" | "success" }
> = {
  pending_pack: { label: "Pending Pack", color: "warning" },
  packing_in_progress: { label: "Packing in Progress", color: "info" },
  ready_for_dispatch: { label: "Ready to Dispatch", color: "primary" },
  dispatched: { label: "Dispatched", color: "success" },
  delivered: { label: "Delivered", color: "success" },
};

export default function OrderRow({ order, onViewPackDetail }: OrderRowProps) {
  const status = statusBadgeConfig[order.status];
  const pack = order.packDetail;

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* PO Number & Customer */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <button
            type="button"
            onClick={() => onViewPackDetail(order)}
            className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {order.poNumber}
          </button>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {order.clientName}
          </span>
          <span className="block text-xs text-gray-400">
            {order.destinationHub}
          </span>
        </div>
      </TableCell>

      {/* Product & Origin Source */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {order.productName}
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
              {order.productSku}
            </span>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Badge
              variant="light"
              size="sm"
              color={
                order.productionSource.includes("Workshop")
                  ? "primary"
                  : "warning"
              }
            >
              {order.productionSource.includes("Workshop")
                ? "In-House Workshop"
                : "Outsourced Partner"}
            </Badge>
          </div>
        </div>
      </TableCell>

      {/* Ordered vs Packed Qty */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-gray-800 dark:text-white/90">
              {order.packedQuantity.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              / {order.orderQuantity.toLocaleString()} pcs
            </span>
          </div>
          <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full ${
                order.packedQuantity >= order.orderQuantity
                  ? "bg-success-500"
                  : "bg-brand-500"
              }`}
              style={{
                width: `${Math.min(
                  (order.packedQuantity / order.orderQuantity) * 100,
                  100,
                )}%`,
              }}
            />
          </div>
        </div>
      </TableCell>

      {/* Target Dispatch Date */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {order.targetDispatchDate}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {order.actualDispatchDate
              ? `Shipped ${order.actualDispatchDate}`
              : "Dock: " + order.dispatchDock}
          </span>
        </div>
      </TableCell>

      {/* Pack Detailing Summary */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800 dark:text-white/90">
            <BoxIcon className="size-3.5 text-brand-500" />
            <span>
              {pack.totalCartons} Pkgs ({pack.grossWeightKg} kg)
            </span>
          </div>
          <span className="block text-[11px] text-gray-500 truncate max-w-[180px] dark:text-gray-400">
            {pack.packageType}
          </span>
          <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500">
            Slip: {pack.packingSlipId}
          </span>
        </div>
      </TableCell>

      {/* Carrier & Tracking */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-gray-800 dark:text-white/90">
            <TruckDeliveryIcon className="size-3.5 text-gray-400" />
            <span>{order.carrier}</span>
          </div>
          <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
            {order.trackingNumber}
          </span>
        </div>
      </TableCell>

      {/* Dispatch Status */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <Badge variant="light" size="sm" color={status.color}>
          {status.label}
        </Badge>
      </TableCell>

      {/* Action: Pack Detailing Modal Trigger */}
      <TableCell className="px-5 py-4 text-end sm:px-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewPackDetail(order)}
          className="gap-1 text-xs"
        >
          <BoxIcon className="size-3.5" />
          <span>Pack Detailing</span>
        </Button>
      </TableCell>
    </TableRow>
  );
}
