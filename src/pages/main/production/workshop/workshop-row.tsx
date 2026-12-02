import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import type { WorkshopProduct } from "./types";

export interface WorkshopRowProps {
  item: WorkshopProduct;
}

const statusConfig: Record<
  WorkshopProduct["status"],
  { label: string; color: "success" | "error" | "warning" | "gray" }
> = {
  operational: { label: "Operational", color: "success" },
  rush: { label: "Rush Line", color: "error" },
  maintenance: { label: "Maintenance", color: "warning" },
  idle: { label: "Idle / Standby", color: "gray" },
};

const priorityConfig: Record<
  WorkshopProduct["priority"],
  { label: string; color: "error" | "warning" | "info" }
> = {
  urgent: { label: "Urgent", color: "error" },
  high: { label: "High", color: "warning" },
  normal: { label: "Normal", color: "info" },
};

const stockStatusConfig: Record<
  WorkshopProduct["stockStatus"],
  { label: string; className: string }
> = {
  critical: {
    label: "Critical Low",
    className:
      "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400 border border-error-200 dark:border-error-500/20",
  },
  low_stock: {
    label: "Low Stock",
    className:
      "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400 border border-warning-200 dark:border-warning-500/20",
  },
  adequate: {
    label: "Optimal",
    className:
      "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400",
  },
  surplus: {
    label: "Surplus",
    className:
      "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400",
  },
};

export default function WorkshopRow({ item }: WorkshopRowProps) {
  const status = statusConfig[item.status];
  const priority = priorityConfig[item.priority];
  const stockInfo = stockStatusConfig[item.stockStatus];

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* Product Name & SKU */}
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

      {/* Workshop Line & Supervisor */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {item.workshopLine}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Lead: {item.stationLead}
          </span>
        </div>
      </TableCell>

      {/* Stock Level & Threshold */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
              {item.onHandStock.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              (Min: {item.minStockLevel})
            </span>
          </div>
          <span
            className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold ${stockInfo.className}`}
          >
            {stockInfo.label}
          </span>
        </div>
      </TableCell>

      {/* WIP Quantity & Cycle Time */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="font-semibold text-brand-600 dark:text-brand-400">
            {item.wipQuantity} pcs in WIP
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            ~{item.unitTimeMinutes} min / unit
          </span>
        </div>
      </TableCell>

      {/* Daily Target & Yield */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div className="w-32">
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300">
            <span>
              {item.dailyProduced} / {item.dailyTarget} pcs
            </span>
            <span className="font-semibold">{item.efficiencyPercent}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                item.efficiencyPercent >= 100
                  ? "bg-success-500"
                  : item.efficiencyPercent >= 70
                    ? "bg-brand-500"
                    : item.efficiencyPercent > 0
                      ? "bg-warning-500"
                      : "bg-gray-400"
              }`}
              style={{
                width: `${Math.min(item.efficiencyPercent, 100)}%`,
              }}
            />
          </div>
        </div>
      </TableCell>

      {/* Priority */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <Badge variant="light" size="sm" color={priority.color}>
          {priority.label}
        </Badge>
      </TableCell>

      {/* Line Status */}
      <TableCell className="px-5 py-4 text-end sm:px-6">
        <Badge variant="solid" size="sm" color={status.color}>
          {status.label}
        </Badge>
      </TableCell>
    </TableRow>
  );
}
