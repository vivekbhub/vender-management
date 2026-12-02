import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { AlertIcon, CheckCircleIcon, LayerIcon } from "@/icons";
import { useEffect, useState } from "react";
import type { VendorOrder } from "./types";

export interface ManageQtyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: VendorOrder | null;
  onUpdateQty: (
    orderId: string,
    givenQty: number,
    completedQty: number,
    rejectedQty: number,
    rejectionReason: string,
  ) => void;
}

export default function ManageQtyModal({
  open,
  onOpenChange,
  order,
  onUpdateQty,
}: ManageQtyModalProps) {
  const [givenQty, setGivenQty] = useState<number>(0);
  const [completedQty, setCompletedQty] = useState<number>(0);
  const [rejectedQty, setRejectedQty] = useState<number>(0);
  const [rejectionReason, setRejectionReason] = useState("");

  useEffect(() => {
    if (order) {
      setGivenQty(order.givenQuantity);
      setCompletedQty(order.completedQuantity);
      setRejectedQty(order.rejectedQuantity);
      setRejectionReason(
        order.rejectionReason || "Tool chatter micro-vibration on internal bore.",
      );
    }
  }, [order, open]);

  if (!order) return null;

  // Auto-calculated rates
  const effectiveGiven = givenQty || 1;
  const yieldRate = Math.min(
    Math.max(Number(((completedQty / effectiveGiven) * 100).toFixed(2)), 0),
    100,
  );
  const scrapRate = Math.min(
    Math.max(Number(((rejectedQty / effectiveGiven) * 100).toFixed(2)), 0),
    100,
  );
  const scrapFinancialLoss = Math.round(rejectedQty * order.unitPrice);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateQty(
      order.id,
      givenQty,
      completedQty,
      rejectedQty,
      rejectionReason.trim(),
    );
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                <LayerIcon className="size-6" />
              </div>
              <div>
                <DialogTitle className="flex items-center gap-2 text-base font-bold text-gray-800 dark:text-white/90">
                  <span>Manage Production & Scrap Quantities</span>
                  <span className="font-mono text-brand-600 dark:text-brand-400">
                    {order.poNumber}
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                  Track given order quantities, accepted finished pieces, and logged defect scrap.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Component Summary */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 text-xs dark:border-white/5 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between font-bold text-gray-800 dark:text-white/90">
                <span>{order.productName}</span>
                <span className="font-mono text-brand-600 dark:text-brand-400">
                  ${order.unitPrice.toFixed(2)} / unit
                </span>
              </div>
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                Material: {order.cncMaterial} • Assigned Vendor: {order.assignedVendorName}
              </p>
            </div>

            {/* Quantity Inputs Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Given / Ordered Qty *
                </label>
                <Input
                  required
                  type="number"
                  min="1"
                  value={givenQty || ""}
                  onChange={(e) => {
                    const g = parseInt(e.target.value, 10) || 0;
                    setGivenQty(g);
                  }}
                  className="font-bold text-gray-900 dark:text-white"
                />
                <span className="mt-0.5 block text-[10px] text-gray-400">
                  Initial allotted batch
                </span>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-success-700 dark:text-success-400">
                  Accepted / Good Qty *
                </label>
                <Input
                  required
                  type="number"
                  min="0"
                  value={completedQty || ""}
                  onChange={(e) => {
                    const c = parseInt(e.target.value, 10) || 0;
                    setCompletedQty(c);
                  }}
                  className="font-bold text-success-700 dark:text-success-400"
                />
                <span className="mt-0.5 block text-[10px] text-gray-400">
                  Passed CMM inspection
                </span>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-error-600">
                  Rejected / Scrap Qty *
                </label>
                <Input
                  required
                  type="number"
                  min="0"
                  value={rejectedQty || ""}
                  onChange={(e) => {
                    const r = parseInt(e.target.value, 10) || 0;
                    setRejectedQty(r);
                  }}
                  className="font-bold text-error-600"
                />
                <span className="mt-0.5 block text-[10px] text-gray-400">
                  Defective / scrap units
                </span>
              </div>
            </div>

            {/* Live Calculation Cards */}
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 text-center dark:border-white/5 dark:bg-white/[0.02]">
              <div>
                <span className="block text-[10px] uppercase font-medium text-gray-400">
                  Yield Rate
                </span>
                <span className="text-base font-bold text-success-600">
                  {yieldRate}%
                </span>
              </div>

              <div>
                <span className="block text-[10px] uppercase font-medium text-gray-400">
                  Scrap Rate
                </span>
                <span className={`text-base font-bold ${scrapRate > 2 ? "text-error-600" : "text-gray-800 dark:text-white/90"}`}>
                  {scrapRate}%
                </span>
              </div>

              <div>
                <span className="block text-[10px] uppercase font-medium text-gray-400">
                  Financial Loss
                </span>
                <span className="text-base font-bold text-error-600">
                  ${scrapFinancialLoss.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Rejection Reason Selector & Notes */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Primary Root Cause / Rejection Reason
              </label>
              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="mb-2 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
              >
                <option value="Tool chatter micro-vibration on internal piston bore >0.006mm limit.">
                  Tool chatter micro-vibration on internal bore
                </option>
                <option value="Ultrasonic NDT detected subsurface inclusion in forged titanium billet.">
                  Subsurface material inclusion / porosity
                </option>
                <option value="Runout exceeded 0.003mm TIR on bearing seat during high-speed turning.">
                  Spindle runout beyond 0.003mm tolerance
                </option>
                <option value="Cross-port burr detected under borescope inspection.">
                  Machining cross-port burrs / finish defect
                </option>
                <option value="Delamination on exit hole edges during diamond-coated CNC drill cycle.">
                  Edge delamination / chipping
                </option>
                <option value="Thermal expansion drift during prolonged dry roughing cycle.">
                  Thermal expansion tolerance drift
                </option>
              </select>
              <Input
                placeholder="Or specify custom defect diagnosis notes..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
            </div>

            {rejectedQty > 0 && (
              <div className="flex items-start gap-2.5 rounded-xl bg-error-50/70 p-3 text-xs text-error-700 dark:bg-error-500/10 dark:text-error-400">
                <AlertIcon className="size-4 shrink-0 mt-0.5" />
                <span>
                  {rejectedQty} rejected parts will be flagged for debit note recovery against {order.assignedVendorName} or returned for secondary CNC re-machining.
                </span>
              </div>
            )}
          </div>

          <DialogFooter className="flex items-center justify-end gap-2 border-t border-gray-100 pt-4 dark:border-white/5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="default" size="sm" className="gap-1.5">
              <CheckCircleIcon className="size-4" />
              <span>Save Quantities & Update Yield</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
