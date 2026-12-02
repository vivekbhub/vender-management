import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeftIcon,
  BoxIcon,
  CheckCircleIcon,
  CopyIcon,
  DocIcon,
  TagIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { useState } from "react";
import type { ErpInventoryItem, InventoryHealthStatus } from "./types";

export interface InventoryDetailPageProps {
  item: ErpInventoryItem;
  onBack: () => void;
  onAdjustStock?: (id: string, delta: number, reason: string) => void;
}

const statusConfig: Record<
  InventoryHealthStatus,
  { label: string; color: "success" | "warning" | "error" | "primary" }
> = {
  in_stock: { label: "Optimal Stock", color: "success" },
  low_stock: { label: "Low Stock Alert", color: "warning" },
  critical_stock: { label: "Critical Stock", color: "error" },
  surplus: { label: "Surplus / High", color: "primary" },
};

export default function InventoryDetailPage({
  item,
  onBack,
  onAdjustStock,
}: InventoryDetailPageProps) {
  const [activeTab, setActiveTab] = useState<
    "bins" | "batches" | "ledger" | "adjust"
  >("bins");
  const [copied, setCopied] = useState(false);
  const [labelPrinted, setLabelPrinted] = useState(false);
  const [adjustDelta, setAdjustDelta] = useState<string>("50");
  const [adjustType, setAdjustType] = useState<"add" | "deduct">("add");
  const [adjustReason, setAdjustReason] = useState("Cycle Count Reconciliation");
  const [adjustSuccessMsg, setAdjustSuccessMsg] = useState(false);

  const status = statusConfig[item.status];

  const handleCopySku = () => {
    void navigator.clipboard?.writeText(item.sku);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintLabel = () => {
    setLabelPrinted(true);
    setTimeout(() => setLabelPrinted(false), 2500);
  };

  const handleExecuteAdjustment = () => {
    const qty = parseInt(adjustDelta, 10);
    if (isNaN(qty) || qty <= 0 || !onAdjustStock) return;
    const finalDelta = adjustType === "add" ? qty : -qty;
    onAdjustStock(item.id, finalDelta, adjustReason);
    setAdjustSuccessMsg(true);
    setTimeout(() => setAdjustSuccessMsg(false), 2500);
  };

  // Mock batch/lot data
  const lotBatches = [
    {
      lotNumber: `LOT-${item.sku.slice(0, 4)}-2024A`,
      mfgDate: "2024-09-15",
      expiryDate: "2027-09-15",
      certNumber: "CERT-ISO-9001-A48",
      quantity: Math.round(item.onHandQty * 0.6),
      inspectionStatus: "Passed / Verified",
      receivedFrom: item.primarySupplier,
    },
    {
      lotNumber: `LOT-${item.sku.slice(0, 4)}-2024B`,
      mfgDate: "2024-11-02",
      expiryDate: "2027-11-02",
      certNumber: "CERT-MIL-SPEC-880",
      quantity: Math.max(item.onHandQty - Math.round(item.onHandQty * 0.6), 0),
      inspectionStatus: "Passed / Verified",
      receivedFrom: item.primarySupplier,
    },
  ];

  // Mock stock movements ledger
  const movementLogs = [
    {
      id: "MOV-9901",
      date: "2024-11-22 11:30",
      type: "PO Receipt",
      ref: "PO-2024-8841",
      delta: `+${Math.round(item.reorderPoint * 1.5)} pcs`,
      operator: "R. Gomez (Receiver)",
      balanceAfter: item.onHandQty,
      isPositive: true,
    },
    {
      id: "MOV-9902",
      date: "2024-11-20 16:45",
      type: "Work Order Issue",
      ref: "WO-2024-5510",
      delta: `-${Math.round(item.reservedQty * 0.5)} pcs`,
      operator: "M. Vance (Assembly Cell)",
      balanceAfter: item.onHandQty - 50,
      isPositive: false,
    },
    {
      id: "MOV-9903",
      date: "2024-11-18 09:10",
      type: "Audit Adjustment",
      ref: `AUD-${item.lastStockAudit}`,
      delta: "+4 pcs",
      operator: "S. Chen (Auditor)",
      balanceAfter: item.onHandQty - 120,
      isPositive: true,
    },
    {
      id: "MOV-9904",
      date: "2024-11-14 14:20",
      type: "Sales Order Outflow",
      ref: "SO-2024-1294",
      delta: "-25 pcs",
      operator: "Logistics Bay #3",
      balanceAfter: item.onHandQty - 124,
      isPositive: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Navigation & Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="gap-2 font-medium"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Back to Inventory & Warehouse List</span>
        </Button>

        <div className="flex items-center gap-2">
          <Badge variant="light" size="default" color={status.color}>
            {status.label}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrintLabel}
            className="gap-1.5"
          >
            <TagIcon className="size-3.5" />
            <span>{labelPrinted ? "Label Sent to Printer!" : "Print Bin Label"}</span>
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handlePrintLabel}
            className="gap-1.5"
          >
            <DocIcon className="size-4" />
            <span>Generate Material Sheet</span>
          </Button>
        </div>
      </div>

      {/* Main Item Header Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <BoxIcon className="size-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
                  {item.itemName}
                </h2>
                <span className="font-mono text-base font-bold text-brand-600 dark:text-brand-400">
                  [{item.sku}]
                </span>
                <button
                  type="button"
                  onClick={handleCopySku}
                  title="Copy SKU code"
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <CopyIcon className="size-4" />
                </button>
                {copied && (
                  <span className="text-xs font-semibold text-success-600">
                    Copied!
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Category: <span className="font-medium text-gray-700 dark:text-gray-300">{item.category}</span> • Warehouse:{" "}
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  {item.warehouse}
                </span>{" "}
                • Primary Bin:{" "}
                <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                  {item.binLocation}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-gray-100 pt-4 lg:border-t-0 lg:pt-0 dark:border-white/5">
            <div className="text-start lg:text-end">
              <span className="block text-xs text-gray-400">Primary Supplier</span>
              <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                {item.primarySupplier}
              </span>
            </div>
            <div className="text-start lg:text-end">
              <span className="block text-xs text-gray-400">Last Physical Audit</span>
              <span className="font-mono text-sm font-semibold text-gray-600 dark:text-gray-300">
                {item.lastStockAudit}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Total On-Hand Stock
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-gray-800 dark:text-white/90">
                {item.onHandQty.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">units physical</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Allocated / Reserved
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-warning-600">
                {item.reservedQty.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">pcs for active WOs</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Free Available Stock
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span
                className={`text-xl font-bold ${
                  item.availableQty <= item.reorderPoint
                    ? "text-error-600"
                    : "text-success-600"
                }`}
              >
                {item.availableQty.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">
                (Reorder point: {item.reorderPoint})
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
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

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Total Stock Valuation
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                ${item.totalValuation.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">
                (@${item.unitCost.toFixed(2)}/unit)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Tab Content Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        {/* Tab Controls */}
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          <button
            type="button"
            onClick={() => setActiveTab("bins")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "bins"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Warehouse Bins & Locations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("batches")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "batches"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Lot & Batch Traceability
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ledger")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "ledger"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Stock Movement Ledger
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("adjust")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "adjust"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Quick Stock Adjustment
          </button>
        </div>

        {/* Tab 1: Warehouse Bins */}
        {activeTab === "bins" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Facility Storage Allocations & Rack Details
            </h4>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                    Primary Picking Bin
                  </span>
                  <Badge variant="light" size="sm" color="success">
                    Active Picking
                  </Badge>
                </div>
                <div className="mt-3 space-y-1 font-mono text-sm">
                  <p className="font-bold text-brand-600 dark:text-brand-400">
                    {item.binLocation}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Rack Level 3, Bay 04 • High-Velocity Aisle
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>Bin Capacity Utilization</span>
                  <span className="font-semibold text-gray-800 dark:text-white/90">
                    78% (Capacity: 1,500 pcs)
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-brand-500" style={{ width: "78%" }} />
                </div>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                    Secondary Bulk Storage & Pallet Bay
                  </span>
                  <Badge variant="light" size="sm" color="info">
                    Bulk Staging
                  </Badge>
                </div>
                <div className="mt-3 space-y-1 font-mono text-sm">
                  <p className="font-bold text-gray-700 dark:text-gray-300">
                    {item.warehouse.includes("WH-1") ? "WH1-BULK-MEZZ-02" : "DEPOT-PALLET-ROW-8"}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Pallet ID: PLT-94812 • 2 Full Wooden Pallets
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>Environmental Controls</span>
                  <span className="font-semibold text-success-600">
                    Ambient Dry (18°C - 22°C)
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 p-4 dark:bg-white/[0.02]">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-xs">
                <div>
                  <span className="text-gray-400 block">Primary Vendor</span>
                  <span className="font-semibold text-gray-800 dark:text-white/90">
                    {item.primarySupplier}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Last Physical Audit</span>
                  <span className="font-semibold text-gray-800 dark:text-white/90">
                    {item.lastStockAudit}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Procurement Lead Time</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400">
                    7 - 10 Business Days
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Stock Safety Ratio</span>
                  <span className="font-semibold text-success-600">
                    {(item.availableQty / (item.reorderPoint || 1)).toFixed(1)}x Safety Buffer
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Batches */}
        {activeTab === "batches" && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Active Inspection & Material Certificate Lots
                </h4>
                <p className="text-xs text-gray-400">
                  Full barcode and compliance genealogy tracking.
                </p>
              </div>
              <Badge variant="light" size="sm" color="success">
                {lotBatches.length} Verified Lots Active
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 dark:border-white/5">
                    <th className="pb-3 text-start font-medium">Lot / Batch Code</th>
                    <th className="pb-3 text-start font-medium">Mfg Date</th>
                    <th className="pb-3 text-start font-medium">Expiry / Calib</th>
                    <th className="pb-3 text-center font-medium">Lot Quantity</th>
                    <th className="pb-3 text-center font-medium">Certificate #</th>
                    <th className="pb-3 text-end font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  {lotBatches.map((lot) => (
                    <tr key={lot.lotNumber}>
                      <td className="py-3">
                        <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                          {lot.lotNumber}
                        </span>
                        <span className="block text-[11px] text-gray-400">
                          Supplier: {lot.receivedFrom}
                        </span>
                      </td>
                      <td className="py-3 text-gray-700 dark:text-gray-300">
                        {lot.mfgDate}
                      </td>
                      <td className="py-3 text-gray-700 dark:text-gray-300">
                        {lot.expiryDate}
                      </td>
                      <td className="py-3 text-center font-bold text-gray-800 dark:text-white/90">
                        {lot.quantity.toLocaleString()} pcs
                      </td>
                      <td className="py-3 text-center font-mono text-gray-500 dark:text-gray-400">
                        {lot.certNumber}
                      </td>
                      <td className="py-3 text-end">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success-600">
                          <CheckCircleIcon className="size-3.5" />
                          {lot.inspectionStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Movement Ledger */}
        {activeTab === "ledger" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Recent Inventory Transactions & Audit Trail
            </h4>

            <div className="space-y-3">
              {movementLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col gap-2 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                        log.isPositive
                          ? "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400"
                          : "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
                      }`}
                    >
                      {log.isPositive ? "+" : "−"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                          {log.type}
                        </span>
                        <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
                          ({log.ref})
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">
                        {log.date} • Operator: {log.operator}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 ps-12 sm:justify-end sm:ps-0">
                    <span
                      className={`font-mono text-base font-bold ${
                        log.isPositive ? "text-success-600" : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {log.delta}
                    </span>
                    <span className="text-xs text-gray-400">
                      Bal: {log.balanceAfter.toLocaleString()} pcs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Quick Adjustment */}
        {activeTab === "adjust" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Authorized Warehouse Stock Adjustment
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Instantly adjust physical on-hand quantity for cycle count variances, scrap write-offs, or stock replenishment.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Adjustment Type
                </label>
                <select
                  value={adjustType}
                  onChange={(e) => setAdjustType(e.target.value as "add" | "deduct")}
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                >
                  <option value="add">+ Add Stock (Inflow / Receipt)</option>
                  <option value="deduct">− Deduct Stock (Outflow / Scrap)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Quantity (Units)
                </label>
                <Input
                  type="number"
                  min="1"
                  value={adjustDelta}
                  onChange={(e) => setAdjustDelta(e.target.value)}
                  placeholder="Enter quantity"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Reason Code / Reference
                </label>
                <select
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                >
                  <option value="Cycle Count Reconciliation">Cycle Count Reconciliation</option>
                  <option value="Supplier PO Delivery">Supplier PO Delivery</option>
                  <option value="Scrap Write-Off">Scrap Write-Off</option>
                  <option value="Internal Inter-Warehouse Transfer">Internal Inter-Warehouse Transfer</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gray-50 p-4 dark:bg-white/[0.02]">
              <div className="text-xs">
                <span className="text-gray-400">Simulated Result: </span>
                <span className="font-bold text-gray-800 dark:text-white/90">
                  {adjustType === "add"
                    ? `${item.onHandQty} + ${adjustDelta || 0} = ${item.onHandQty + (parseInt(adjustDelta, 10) || 0)} On-Hand`
                    : `${item.onHandQty} − ${adjustDelta || 0} = ${Math.max(item.onHandQty - (parseInt(adjustDelta, 10) || 0), 0)} On-Hand`}
                </span>
              </div>

              <Button
                variant="default"
                size="sm"
                onClick={handleExecuteAdjustment}
                className="gap-1.5"
              >
                <CheckCircleIcon className="size-4" />
                <span>Apply Stock Adjustment</span>
              </Button>
            </div>

            {adjustSuccessMsg && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-success-50 p-4 text-xs font-medium text-success-700 dark:bg-success-500/10 dark:text-success-400">
                <CheckCircleIcon className="size-5 shrink-0" />
                <span>Stock level successfully updated in warehouse master ledger!</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400 dark:border-white/5">
          <TruckDeliveryIcon className="size-4" />
          <span>Primary Dispatch Logistics Hub: Air Freight Express Terminal</span>
        </div>
      </div>
    </div>
  );
}
