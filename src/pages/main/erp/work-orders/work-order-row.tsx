import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { EyeIcon } from "@/icons";
import type { ErpWorkOrder, WorkOrderStatus } from "./types";

export interface WorkOrderRowProps {
  wo: ErpWorkOrder;
  onViewDetails: (wo: ErpWorkOrder) => void;
}

const statusConfig: Record<
  WorkOrderStatus,
  { label: string; color: "success" | "warning" | "error" | "info" | "primary" | "gray" }
> = {
  scheduled: { label: "Scheduled", color: "gray" },
  in_production: { label: "In Production", color: "info" },
  quality_inspection: { label: "QA Inspection", color: "warning" },
  completed: { label: "Completed", color: "success" },
  on_hold: { label: "On Hold", color: "error" },
};

export default function WorkOrderRow({ wo, onViewDetails }: WorkOrderRowProps) {
  const status = statusConfig[wo.status];
  const completionRate = Math.round(
    (wo.completedQuantity / wo.targetQuantity) * 100,
  );

  return (
    <TableRow className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
      {/* WO# & BOM */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <button
            type="button"
            onClick={() => onViewDetails(wo)}
            className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {wo.workOrderNumber}
          </button>
          <span className="block font-mono text-xs text-gray-500 dark:text-gray-400">
            BOM: {wo.bomCode}
          </span>
        </div>
      </TableCell>

      {/* Product & Category */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block font-medium text-gray-800 dark:text-white/90">
            {wo.productName}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {wo.category}
          </span>
        </div>
      </TableCell>

      {/* Target vs Completed & Scrap */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div className="w-32">
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300">
            <span>
              {wo.completedQuantity} / {wo.targetQuantity}
            </span>
            <span className="font-semibold">{completionRate}%</span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                completionRate >= 100 ? "bg-success-500" : "bg-brand-500"
              }`}
              style={{ width: `${Math.min(completionRate, 100)}%` }}
            />
          </div>
          {wo.scrapQuantity > 0 && (
            <span className="mt-0.5 block text-[10px] text-error-500">
              Scrap: {wo.scrapQuantity} pcs
            </span>
          )}
        </div>
      </TableCell>

      {/* Manufacturing Cell & Shift */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-sm font-medium text-gray-800 dark:text-white/90">
            {wo.assignedCell}
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Lead: {wo.supervisor} ({wo.shift.split(" ")[0]})
          </span>
        </div>
      </TableCell>

      {/* Material Readiness */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
              {wo.materialReadinessPercent}%
            </span>
            <span className="text-[10px] text-gray-400">Allocated</span>
          </div>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            Hours: {wo.actualLaborHours}/{wo.estimatedLaborHours} hrs
          </span>
        </div>
      </TableCell>

      {/* Dates */}
      <TableCell className="px-5 py-4 text-start sm:px-6">
        <div>
          <span className="block text-xs font-medium text-gray-800 dark:text-white/90">
            Due: {wo.dueDate}
          </span>
          <span className="block text-[11px] text-gray-400">
            Start: {wo.startDate}
          </span>
        </div>
      </TableCell>

      {/* Status */}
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
          onClick={() => onViewDetails(wo)}
          className="gap-1 text-xs"
        >
          <EyeIcon className="size-3.5" />
          <span>View Details</span>
        </Button>
      </TableCell>
    </TableRow>
  );
}
