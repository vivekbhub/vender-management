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
import {
  BoxIcon,
  CheckCircleIcon,
  ClockIcon,
  FileIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { useState } from "react";
import type { OrderDispatchStatus, ProductionOrder } from "./types";

export interface PackDetailModalProps {
  order: ProductionOrder | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateStatus?: (id: string, newStatus: OrderDispatchStatus) => void;
}

const statusBadgeConfig: Record<
  OrderDispatchStatus,
  { label: string; color: "warning" | "info" | "primary" | "success" }
> = {
  pending_pack: { label: "Pending Packaging", color: "warning" },
  packing_in_progress: { label: "Packing in Progress", color: "info" },
  ready_for_dispatch: { label: "Ready for Dispatch", color: "primary" },
  dispatched: { label: "Dispatched / In Transit", color: "success" },
  delivered: { label: "Delivered to Customer", color: "success" },
};

export default function PackDetailModal({
  order,
  open,
  onOpenChange,
  onUpdateStatus,
}: PackDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [manifestPrinted, setManifestPrinted] = useState(false);

  if (!order) return null;

  const status = statusBadgeConfig[order.status];
  const pack = order.packDetail;

  const handleCopyTracking = () => {
    void navigator.clipboard?.writeText(order.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    setManifestPrinted(true);
    setTimeout(() => setManifestPrinted(false), 2500);
  };

  const handleAdvanceStatus = () => {
    if (!onUpdateStatus) return;
    const flow: OrderDispatchStatus[] = [
      "pending_pack",
      "packing_in_progress",
      "ready_for_dispatch",
      "dispatched",
      "delivered",
    ];
    const currentIndex = flow.indexOf(order.status);
    if (currentIndex < flow.length - 1) {
      onUpdateStatus(order.id, flow[currentIndex + 1]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
                <BoxIcon className="size-6" />
              </div>
              <div>
                <DialogTitle className="flex items-center gap-2 text-lg font-bold">
                  <span>Pack Manifest & Detailing</span>
                  <span className="font-mono text-brand-600 dark:text-brand-400">
                    {order.poNumber}
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                  Client: {order.clientName} ({order.clientCompany})
                </DialogDescription>
              </div>
            </div>

            <Badge variant="solid" color={status.color} size="default">
              {status.label}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {/* Key Metrics Quick Ribbon */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-4 dark:bg-white/[0.03]">
            <div>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Order Quantity
              </span>
              <p className="mt-0.5 text-base font-bold text-gray-800 dark:text-white/90">
                {order.orderQuantity.toLocaleString()} pcs
              </p>
              <span className="text-[10px] text-gray-400">
                Packed: {order.packedQuantity.toLocaleString()} pcs
              </span>
            </div>

            <div>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Gross Ship Weight
              </span>
              <p className="mt-0.5 text-base font-bold text-gray-800 dark:text-white/90">
                {pack.grossWeightKg} kg
              </p>
              <span className="text-[10px] text-gray-400">
                Net: {pack.netWeightKg} kg
              </span>
            </div>

            <div>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Package Count
              </span>
              <p className="mt-0.5 text-base font-bold text-gray-800 dark:text-white/90">
                {pack.totalCartons} Units
              </p>
              <span className="text-[10px] text-gray-400">
                {pack.unitsPerCarton} pcs/package
              </span>
            </div>

            <div>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Dispatch Date
              </span>
              <p className="mt-0.5 text-base font-bold text-gray-800 dark:text-white/90">
                {order.targetDispatchDate}
              </p>
              <span className="text-[10px] text-brand-600 dark:text-brand-400">
                {order.actualDispatchDate
                  ? `Shipped ${order.actualDispatchDate}`
                  : "Target Schedule"}
              </span>
            </div>
          </div>

          {/* Product & Manufacturing Origin */}
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Product Specification & Source Facility
            </h4>
            <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold text-gray-800 dark:text-white/90">
                  {order.productName}
                </p>
                <p className="font-mono text-xs text-brand-600 dark:text-brand-400">
                  SKU: {order.productSku}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Source:
                </span>
                <Badge
                  variant="light"
                  color={
                    order.productionSource.includes("Workshop")
                      ? "primary"
                      : "warning"
                  }
                >
                  {order.productionSource}
                </Badge>
                <span className="text-xs text-gray-600 dark:text-gray-300">
                  ({order.sourceFacility})
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Packaging Specifications */}
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Packaging & Pallet Configuration
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Packaging Container Type:
                </span>
                <p className="font-medium text-gray-800 dark:text-white/90">
                  {pack.packageType}
                </p>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Unit Dimensions (L x W x H):
                </span>
                <p className="font-mono font-medium text-gray-800 dark:text-white/90">
                  {pack.dimensionsCm}
                </p>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Packaging Materials & Protective Wrap:
                </span>
                <p className="font-medium text-gray-800 dark:text-white/90">
                  {pack.packagingMaterial}
                </p>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Security Seal & Anti-Tamper #:
                </span>
                <p className="font-mono font-semibold text-gray-800 dark:text-white/90">
                  {pack.sealNumber}
                </p>
              </div>
            </div>

            {/* Barcode & Slip ID Box */}
            <div className="mt-4 flex flex-col items-center justify-between rounded-lg border border-dashed border-gray-300 bg-gray-50 p-3 sm:flex-row dark:border-gray-700 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <FileIcon className="size-6 text-gray-400" />
                <div>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    Packing Slip Manifest ID
                  </span>
                  <p className="font-mono text-xs font-bold text-gray-800 dark:text-white/90">
                    {pack.packingSlipId}
                  </p>
                </div>
              </div>

              {/* Barcode representation */}
              <div className="mt-2 text-center sm:mt-0 sm:text-end">
                <div className="inline-flex h-7 items-center gap-0.5 bg-white px-2 py-1 dark:bg-gray-900">
                  <span className="h-full w-1 bg-black dark:bg-white"></span>
                  <span className="h-full w-0.5 bg-black dark:bg-white"></span>
                  <span className="h-full w-1.5 bg-black dark:bg-white"></span>
                  <span className="h-full w-0.5 bg-black dark:bg-white"></span>
                  <span className="h-full w-1 bg-black dark:bg-white"></span>
                  <span className="h-full w-2 bg-black dark:bg-white"></span>
                  <span className="h-full w-0.5 bg-black dark:bg-white"></span>
                  <span className="h-full w-1 bg-black dark:bg-white"></span>
                </div>
                <span className="block font-mono text-[10px] text-gray-500">
                  {pack.barcode}
                </span>
              </div>
            </div>

            {/* Box Labels */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Applied Stencils & Markings:
              </span>
              {pack.boxLabels.map((lbl) => (
                <span
                  key={lbl}
                  className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {lbl}
                </span>
              ))}
            </div>
          </div>

          {/* Logistics, Destination & Carrier */}
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Carrier & Dispatch Logistics
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Carrier & Logistics Service:
                </span>
                <div className="flex items-center gap-2">
                  <TruckDeliveryIcon className="size-4 text-brand-500" />
                  <span className="font-semibold text-gray-800 dark:text-white/90">
                    {order.carrier}
                  </span>
                  <span className="text-gray-400">
                    ({order.shippingMethod})
                  </span>
                </div>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Tracking / Consignment Waybill #:
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-gray-800 dark:text-white/90">
                    {order.trackingNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyTracking}
                    className="text-[11px] text-brand-500 hover:underline dark:text-brand-400"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Final Destination Terminal:
                </span>
                <p className="font-medium text-gray-800 dark:text-white/90">
                  {order.destinationHub}
                </p>
              </div>

              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Assigned Loading Bay:
                </span>
                <p className="font-medium text-gray-800 dark:text-white/90">
                  {order.dispatchDock}
                </p>
              </div>
            </div>

            {/* Quality & Packing Verification Stamp */}
            <div className="mt-4 flex items-center justify-between rounded-lg bg-success-50/60 p-3 dark:bg-success-500/10">
              <div className="flex items-center gap-2.5">
                <CheckCircleIcon className="size-5 text-success-600 dark:text-success-400" />
                <div>
                  <span className="text-xs font-semibold text-success-800 dark:text-success-300">
                    Quality Inspection & Packing Sign-off
                  </span>
                  <p className="text-[11px] text-success-700/80 dark:text-success-400/80">
                    {pack.qcInspector}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-success-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                {pack.qcVerified ? "PASSED & VERIFIED" : "AUDIT PENDING"}
              </span>
            </div>

            {order.notes && (
              <p className="mt-3 text-[11px] text-gray-500 italic dark:text-gray-400">
                Special Handling Note: {order.notes}
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="gap-1.5"
            >
              <FileIcon className="size-4" />
              {manifestPrinted ? "Manifest Printed!" : "Print Packing Slip"}
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {order.status !== "delivered" && (
              <Button
                variant="default"
                size="sm"
                onClick={handleAdvanceStatus}
                className="gap-1.5"
              >
                <ClockIcon className="size-4" />
                Advance Dispatch Stage
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
