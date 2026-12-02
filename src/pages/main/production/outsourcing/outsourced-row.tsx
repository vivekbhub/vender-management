import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { OutsourcedProduct } from "./types";

export interface OutsourcedRowProps {
  item: OutsourcedProduct;
}

const statusConfig: Record<
  OutsourcedProduct["status"],
  { label: string; color: "info" | "warning" | "success" | "error" | "primary" }
> = {
  in_production: { label: "In Production", color: "info" },
  quality_audit: { label: "Quality Audit", color: "warning" },
  ready_for_dispatch: { label: "Ready to Dispatch", color: "success" },
  delayed: { label: "Delayed", color: "error" },
  completed: { label: "Completed", color: "primary" },
};

export default function OutsourcedRow({ item }: OutsourcedRowProps) {
  const status = statusConfig[item.status];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* Product & SKU */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {item.productName}
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
              {item.sku}
            </span>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {item.category}
            </span>
          </div>
        </div>
      </TableCell>

      {/* Vendor & Location */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {item.vendorName}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {item.vendorLocation}
          </span>
        </div>
      </TableCell>

      {/* Subcontract PO & Batch */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="font-mono text-sm font-semibold text-gray-800 dark:text-white/90">
            {item.subcontractPO}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Batch: {item.batchNumber}
          </span>
        </div>
      </TableCell>

      {/* Quantity & Progress */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div className="w-36">
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300">
            <span>
              {item.receivedQty.toLocaleString()} /{" "}
              {item.orderedQty.toLocaleString()}
            </span>
            <span className="font-semibold">{item.progressPercent}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-brand-500 transition-all duration-300"
              style={{ width: `${item.progressPercent}%` }}
            />
          </div>
        </div>
      </TableCell>

      {/* Current Stage & Target */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm text-gray-800 dark:text-white/90">
            {item.currentStage}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Target: {item.targetDate}
          </span>
        </div>
      </TableCell>

      {/* Unit & Total Cost */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-semibold text-gray-800 dark:text-white/90">
            {item.totalValue}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {item.unitCost} / unit
          </span>
        </div>
      </TableCell>

      {/* Quality Pass Rate */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <span
          className={`inline-flex items-center text-xs font-semibold ${
            item.qualityPassRate >= 99
              ? "text-success-600 dark:text-success-400"
              : item.qualityPassRate >= 98
                ? "text-brand-600 dark:text-brand-400"
                : "text-warning-600 dark:text-warning-400"
          }`}
        >
          {item.qualityPassRate}% Pass
        </span>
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
