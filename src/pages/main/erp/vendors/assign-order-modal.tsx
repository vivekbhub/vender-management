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
import { CalendarIcon, CheckCircleIcon, TruckDeliveryIcon } from "@/icons";
import { useEffect, useState } from "react";
import type { ErpVendor, VendorOrder } from "./types";

export interface AssignOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: VendorOrder | null;
  vendors: ErpVendor[];
  onAssign: (
    orderId: string,
    vendorId: string,
    givenDate: string,
    deliveryDueDate: string,
    givenQuantity: number,
    notes: string,
  ) => void;
}

export default function AssignOrderModal({
  open,
  onOpenChange,
  order,
  vendors,
  onAssign,
}: AssignOrderModalProps) {
  const [selectedVendorId, setSelectedVendorId] = useState("");
  const [givenDate, setGivenDate] = useState("");
  const [deliveryDueDate, setDeliveryDueDate] = useState("");
  const [givenQuantity, setGivenQuantity] = useState<number>(0);
  const [assignmentNotes, setAssignmentNotes] = useState("");

  useEffect(() => {
    if (order) {
      setSelectedVendorId(order.assignedVendorId || vendors[0]?.id || "");
      setGivenDate(order.givenDate || new Date().toISOString().split("T")[0]);
      setDeliveryDueDate(order.deliveryDueDate || "");
      setGivenQuantity(order.givenQuantity);
      setAssignmentNotes(
        order.notes || "Allocated for CNC machining per vendor production capacity schedule.",
      );
    }
  }, [order, vendors, open]);

  if (!order) return null;

  const currentVendor = vendors.find((v) => v.id === selectedVendorId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVendorId || !givenDate || !deliveryDueDate) return;

    onAssign(
      order.id,
      selectedVendorId,
      givenDate,
      deliveryDueDate,
      givenQuantity || order.givenQuantity,
      assignmentNotes.trim(),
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
                <TruckDeliveryIcon className="size-6" />
              </div>
              <div>
                <DialogTitle className="flex items-center gap-2 text-base font-bold text-gray-800 dark:text-white/90">
                  <span>Assign CNC Order to Vendor</span>
                  <span className="font-mono text-brand-600 dark:text-brand-400">
                    {order.poNumber}
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                  Allot order, set manufacturing given date and target committed delivery date.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Order Brief */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 text-xs dark:border-white/5 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-800 dark:text-white/90">
                  {order.productName}
                </span>
                <span className="font-mono font-semibold text-brand-600 dark:text-brand-400">
                  {order.currentRevision}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 text-gray-500 dark:text-gray-400">
                <div>
                  <span className="text-[10px] block">CNC Material:</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    {order.cncMaterial}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] block">Machine Type:</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    {order.machineRequired}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] block">PO Total Value:</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400">
                    ${order.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Vendor Selector Dropdown */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Select Manufacturing Vendor (5 Authorized Suppliers) *
              </label>
              <select
                value={selectedVendorId}
                onChange={(e) => setSelectedVendorId(e.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
              >
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} (GST: {v.gstNumber}) ({v.rating}★)
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Vendor Preview Card */}
            {currentVendor && (
              <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3.5 text-xs dark:border-brand-500/20 dark:bg-brand-500/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800 dark:text-white/90">
                      {currentVendor.name}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                    {currentVendor.rating} ★ Rating
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-1 gap-1 text-[11px] text-gray-600 dark:text-gray-300 sm:grid-cols-2">
                  <p>GSTIN: <span className="font-mono font-bold text-brand-600 dark:text-brand-400">{currentVendor.gstNumber}</span></p>
                  <p>Contact: <span className="font-medium text-gray-800 dark:text-white/90">{currentVendor.contact.name}</span></p>
                  <p>Capacity: {currentVendor.machineCapacity}</p>
                  <p>Terms: {currentVendor.paymentTerms} • On-Time: {currentVendor.onTimeDeliveryRate}%</p>
                </div>
              </div>
            )}

            {/* Dates: Given Date & Delivery Date */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Order Given / Allotment Date *
                </label>
                <div className="relative">
                  <Input
                    required
                    type="date"
                    value={givenDate}
                    onChange={(e) => setGivenDate(e.target.value)}
                  />
                  <CalendarIcon className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Target Delivery / Dispatch Due Date *
                </label>
                <div className="relative">
                  <Input
                    required
                    type="date"
                    value={deliveryDueDate}
                    onChange={(e) => setDeliveryDueDate(e.target.value)}
                  />
                  <CalendarIcon className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Given Qty Input */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Allotted Given Quantity (Units)
              </label>
              <Input
                type="number"
                min="1"
                value={givenQuantity || ""}
                onChange={(e) => setGivenQuantity(parseInt(e.target.value, 10) || 0)}
                placeholder="Enter given quantity"
              />
            </div>

            {/* Assignment Notes */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Manufacturing & CNC Quality Instructions
              </label>
              <Input
                placeholder="e.g. Expedited tooling, NDT ultrasonic inspection required."
                value={assignmentNotes}
                onChange={(e) => setAssignmentNotes(e.target.value)}
              />
            </div>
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
              <span>Confirm & Assign Order</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
