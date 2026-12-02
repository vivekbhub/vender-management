import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { EyeIcon } from "@/icons";
import type { ErpInventoryItem, InventoryHealthStatus } from "./types";

export interface InventoryRowProps {
  item: ErpInventoryItem;
  onViewDetails: (item: ErpInventoryItem) => void;
}

const statusConfig: Record<
  InventoryHealthStatus,
  { label: string; color: "success" | "warning" | "error" | "primary" }
> = {
  in_stock: { label: "Optimal Stock", color: "success" },
  low_stock: { label: "Low Stock", color: "warning" },
  critical_stock: { label: "Critical Alert", color: "error" },
  surplus: { label: "Surplus / High", color: "primary" },
};

export default function InventoryRow({ item, onViewDetails }: InventoryRowProps) {
  const status = statusConfig[item.status];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* Item & SKU */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className="block text-start font-medium text-gray-800 hover:text-brand-600 hover:underline dark:text-white/90 dark:hover:text-brand-400"
          >
            {item.itemName}
          </button>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-brand-600 dark:text-brand-400">
              {item.sku}
            </span>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {item.category}
            </span>
          </div>
        </div>
      </TableCell>

      {/* Warehouse & Bin */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {item.warehouse}
          </span>
          <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
            {item.binLocation}
          </span>
        </div>
      </TableCell>

      {/* Stock Counts */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-800 dark:text-white/90">
              {item.availableQty.toLocaleString()} Avail
            </span>
            <span className="text-xs text-gray-400">
              ({item.onHandQty.toLocaleString()} Total)
            </span>
          </div>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Reserved: {item.reservedQty.toLocaleString()} pcs
          </span>
        </div>
      </TableCell>

      {/* Reorder Threshold */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="font-mono text-sm font-medium text-gray-700 dark:text-gray-300">
            {item.reorderPoint.toLocaleString()} pcs
          </span>
          <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full ${
                item.availableQty <= item.reorderPoint
                  ? "bg-error-500"
                  : "bg-success-500"
              }`}
              style={{
                width: `${Math.min(
                  (item.availableQty / (item.reorderPoint * 2)) * 100,
                  100,
                )}%`,
              }}
            />
          </div>
        </div>
      </TableCell>

      {/* Valuation & Cost */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-bold text-gray-800 dark:text-white/90">
            ${item.totalValuation.toLocaleString()}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            ${item.unitCost.toFixed(2)} / unit
          </span>
        </div>
      </TableCell>

      {/* Primary Supplier */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <span className="block text-sm text-gray-700 dark:text-gray-300">
          {item.primarySupplier}
        </span>
        <span className="block text-[11px] text-gray-400">
          Audited {item.lastStockAudit}
        </span>
      </TableCell>

      {/* Stock Health Status */}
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
          onClick={() => onViewDetails(item)}
          className="gap-1 text-xs"
        >
          <EyeIcon className="size-3.5" />
          <span>View Details</span>
        </Button>
      </TableCell>
    </TableRow>
  );
}
