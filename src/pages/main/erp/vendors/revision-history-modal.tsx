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
import { CheckCircleIcon, ClockIcon, DocIcon } from "@/icons";
import type { VendorOrder } from "./types";

export interface RevisionHistoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: VendorOrder | null;
}

export default function RevisionHistoryModal({
  open,
  onOpenChange,
  order,
}: RevisionHistoryModalProps) {
  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <DocIcon className="size-6" />
            </div>
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-gray-800 dark:text-white/90">
                <span>Purchase Order Revision History</span>
                <span className="font-mono text-brand-600 dark:text-brand-400">
                  {order.poNumber}
                </span>
                <Badge variant="light" size="sm" color="primary">
                  {order.currentRevision}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                Product: <span className="font-medium text-gray-700 dark:text-gray-300">{order.productName}</span> • Assigned to: {order.assignedVendorName}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>
              Total Revisions Recorded:{" "}
              <span className="font-bold text-gray-800 dark:text-white/90">
                {order.revisions.length} Versions
              </span>
            </span>
            <span>
              Order Month: <span className="font-semibold text-brand-600 dark:text-brand-400">{order.month}</span>
            </span>
          </div>

          <div className="space-y-3">
            {order.revisions.map((rev, index) => (
              <div
                key={rev.revNumber}
                className="rounded-xl border border-gray-100 p-4 transition-all hover:bg-gray-50/50 dark:border-white/5 dark:hover:bg-white/[0.02]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">
                      {rev.revNumber}
                    </span>
                    <span className="text-gray-300 dark:text-gray-600">•</span>
                    <span className="text-xs font-semibold text-gray-800 dark:text-white/90">
                      {rev.drawingRef}
                    </span>
                    {index === order.revisions.length - 1 && (
                      <span className="rounded-full bg-success-50 px-2 py-0.5 text-[10px] font-bold text-success-700 dark:bg-success-500/10 dark:text-success-400">
                        Current Active Release
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <ClockIcon className="size-3.5" />
                    <span>{rev.revDate}</span>
                  </div>
                </div>

                <p className="mt-2 text-xs text-gray-700 dark:text-gray-300">
                  {rev.changeReason}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-3 border-t border-gray-100 pt-2 dark:border-white/5 text-gray-500 dark:text-gray-400">
                  <div>
                    <span className="block text-[10px]">Engineer / Author:</span>
                    <span className="font-medium text-gray-800 dark:text-white/90">
                      {rev.changedBy}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px]">Commercial Value:</span>
                    <span className="font-medium text-gray-800 dark:text-white/90">
                      ${rev.newAmount.toLocaleString()}{" "}
                      {rev.previousAmount !== rev.newAmount && (
                        <span className="text-[10px] text-gray-400">
                          (was ${rev.previousAmount.toLocaleString()})
                        </span>
                      )}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px]">Status:</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-success-600">
                      <CheckCircleIcon className="size-3" />
                      {rev.approvalStatus}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="flex items-center justify-end border-t border-gray-100 pt-4 dark:border-white/5">
          <Button
            type="button"
            variant="outline"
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
