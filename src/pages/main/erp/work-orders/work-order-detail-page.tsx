import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  BoltIcon,
  BoxIcon,
  CheckCircleIcon,
  ClockIcon,
  CopyIcon,
  DocIcon,
} from "@/icons";
import { useState } from "react";
import type { ErpWorkOrder, WorkOrderStatus } from "./types";

export interface WorkOrderDetailPageProps {
  wo: ErpWorkOrder;
  onBack: () => void;
  onUpdateStatus?: (id: string, newStatus: WorkOrderStatus) => void;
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

export default function WorkOrderDetailPage({
  wo,
  onBack,
  onUpdateStatus,
}: WorkOrderDetailPageProps) {
  const [activeTab, setActiveTab] = useState<
    "routing" | "bom" | "qa" | "telemetry"
  >("routing");
  const [copied, setCopied] = useState(false);
  const [printed, setPrinted] = useState(false);

  const status = statusConfig[wo.status];
  const completionRate = Math.round(
    (wo.completedQuantity / wo.targetQuantity) * 100,
  );

  const handleCopyWoNumber = () => {
    void navigator.clipboard?.writeText(wo.workOrderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintTraveler = () => {
    setPrinted(true);
    setTimeout(() => setPrinted(false), 2500);
  };

  const handleAdvanceStatus = () => {
    if (!onUpdateStatus) return;
    const flow: WorkOrderStatus[] = [
      "scheduled",
      "in_production",
      "quality_inspection",
      "completed",
    ];
    const currentIndex = flow.indexOf(wo.status);
    if (currentIndex >= 0 && currentIndex < flow.length - 1) {
      onUpdateStatus(wo.id, flow[currentIndex + 1]);
    } else if (wo.status === "on_hold") {
      onUpdateStatus(wo.id, "in_production");
    }
  };

  // Mock routing steps
  const routingStages = [
    {
      stage: "Stage 01",
      name: "Material Requisition & Kitting",
      cell: "Kitting Bay A",
      operator: "J. Martinez (Badge #401)",
      status: "completed",
      progress: "100%",
      time: "2024-11-18 07:30",
      notes: "All high-grade raw alloys and fasteners verified from Bin storage.",
    },
    {
      stage: "Stage 02",
      name: "5-Axis Precision CNC Machining",
      cell: "Line B - 5-Axis CNC #04",
      operator: "M. Vance / D. Kim",
      status: wo.status === "scheduled" ? "pending" : "completed",
      progress: wo.status === "scheduled" ? "0%" : "100%",
      time: "2024-11-19 14:15",
      notes: "Tolerances held within ±0.005mm; tool wear checked at 350 cycles.",
    },
    {
      stage: "Stage 03",
      name: "Robotic Sub-Assembly & Torquing",
      cell: wo.assignedCell,
      operator: wo.supervisor,
      status:
        wo.status === "completed" || wo.status === "quality_inspection"
          ? "completed"
          : wo.status === "in_production"
            ? "in_progress"
            : "pending",
      progress: `${completionRate}%`,
      time: "Live in Progress",
      notes: `${wo.completedQuantity} of ${wo.targetQuantity} units torqued to 85 N·m calibration.`,
    },
    {
      stage: "Stage 04",
      name: "Hydrostatic Proof Test & Metrology QA",
      cell: "Cleanroom Metrology Cell",
      operator: "Dr. K. Lindqvist (QA Lead)",
      status:
        wo.status === "completed"
          ? "completed"
          : wo.status === "quality_inspection"
            ? "in_progress"
            : "pending",
      progress: wo.status === "completed" ? "100%" : "Pending",
      time: "Scheduled",
      notes: "Hydrostatic burst verification at 450 bar and laser surface profilometry.",
    },
    {
      stage: "Stage 05",
      name: "Final Pack & Warehouse Transfer",
      cell: "Shipping Logistics Hub",
      operator: "Dispatch Terminal #02",
      status: wo.status === "completed" ? "completed" : "pending",
      progress: wo.status === "completed" ? "100%" : "0%",
      time: `Due: ${wo.dueDate}`,
      notes: "Barcoded wooden flight crate packaging and protective desiccants.",
    },
  ];

  // Mock BOM breakdown components
  const bomItems = [
    {
      itemCode: "RAW-4140-BAR",
      description: "4140 Chrome-Moly Forged Alloy Steel Stock",
      qtyPerUnit: 1.25,
      totalQty: Math.round(wo.targetQuantity * 1.25),
      unit: "kg",
      allocated: "100%",
      unitCost: 18.5,
      location: "WH1-RACK-04",
      status: "Available",
    },
    {
      itemCode: "SEAL-HYD-V88",
      description: "High-Pressure Viton Lip Seal Core Rings",
      qtyPerUnit: 2,
      totalQty: wo.targetQuantity * 2,
      unit: "pcs",
      allocated: "100%",
      unitCost: 8.2,
      location: "WH2-BIN-A12",
      status: "Available",
    },
    {
      itemCode: "VAL-PRV-CAR",
      description: "Pressure Relief Cartridge Valve 350-Bar",
      qtyPerUnit: 1,
      totalQty: wo.targetQuantity,
      unit: "pcs",
      allocated: `${wo.materialReadinessPercent}%`,
      unitCost: 64.0,
      location: "WH1-SEC-C08",
      status: wo.materialReadinessPercent >= 100 ? "Available" : "Partially Kitted",
    },
    {
      itemCode: "BOLT-GR8-M12",
      description: "High-Tensile Grade 8.8 M12x45mm Fasteners",
      qtyPerUnit: 6,
      totalQty: wo.targetQuantity * 6,
      unit: "pcs",
      allocated: "100%",
      unitCost: 0.95,
      location: "WH3-FAST-01",
      status: "Available",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button and Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="gap-2 font-medium"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Back to Work Orders List</span>
        </Button>

        <div className="flex items-center gap-2">
          <Badge variant="light" size="default" color={status.color}>
            {status.label}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrintTraveler}
            className="gap-1.5"
          >
            <DocIcon className="size-3.5" />
            <span>{printed ? "Printed Ticket!" : "Print Traveler Ticket"}</span>
          </Button>
          {wo.status !== "completed" && (
            <Button
              variant="default"
              size="sm"
              onClick={handleAdvanceStatus}
              className="gap-1.5"
            >
              <CheckCircleIcon className="size-4" />
              <span>
                {wo.status === "scheduled"
                  ? "Start Production Run"
                  : wo.status === "in_production"
                    ? "Move to QA Inspection"
                    : wo.status === "quality_inspection"
                      ? "Sign-off & Complete WO"
                      : "Resume Order"}
              </span>
            </Button>
          )}
        </div>
      </div>

      {/* Main Order Header Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <BoxIcon className="size-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
                  {wo.productName}
                </h2>
                <span className="font-mono text-base font-bold text-brand-600 dark:text-brand-400">
                  [{wo.workOrderNumber}]
                </span>
                <button
                  type="button"
                  onClick={handleCopyWoNumber}
                  title="Copy WO number"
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
                Class: <span className="font-medium text-gray-700 dark:text-gray-300">{wo.category}</span> • BOM Code:{" "}
                <span className="font-mono font-semibold text-brand-600 dark:text-brand-400">
                  {wo.bomCode}
                </span>{" "}
                • Shop Cell: <span className="font-medium text-gray-700 dark:text-gray-300">{wo.assignedCell}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-gray-100 pt-4 lg:border-t-0 lg:pt-0 dark:border-white/5">
            <div className="text-start lg:text-end">
              <span className="block text-xs text-gray-400">Target Delivery</span>
              <span className="font-mono text-sm font-bold text-gray-800 dark:text-white/90">
                {wo.dueDate}
              </span>
            </div>
            <div className="text-start lg:text-end">
              <span className="block text-xs text-gray-400">Production Started</span>
              <span className="font-mono text-sm font-semibold text-gray-600 dark:text-gray-300">
                {wo.startDate}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Target Order Quantity
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-gray-800 dark:text-white/90">
                {wo.targetQuantity.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">pcs batch</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Completed Assemblies
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                {wo.completedQuantity.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-success-600">
                ({completionRate}%)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  completionRate >= 100 ? "bg-success-500" : "bg-brand-500"
                }`}
                style={{ width: `${Math.min(completionRate, 100)}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Actual / Estimated Labor
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-gray-800 dark:text-white/90">
                {wo.actualLaborHours}
              </span>
              <span className="text-xs text-gray-400">
                / {wo.estimatedLaborHours} hrs est
              </span>
            </div>
            <span className="mt-1 block text-xs text-gray-400">
              Shift: {wo.shift.split(" ")[0]} ({wo.supervisor})
            </span>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Scrap Units / Rate
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span
                className={`text-xl font-bold ${
                  wo.scrapQuantity > 0 ? "text-error-600" : "text-gray-800 dark:text-white/90"
                }`}
              >
                {wo.scrapQuantity}
              </span>
              <span className="text-xs text-gray-400">
                ({((wo.scrapQuantity / (wo.completedQuantity || 1)) * 100).toFixed(1)}%)
              </span>
            </div>
            <span className="mt-1 block text-xs text-error-500">
              {wo.scrapQuantity > 0 ? "Micro-chatter tooling issue" : "Zero defects logged"}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs and Tab Content Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        {/* Tab Controls */}
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          <button
            type="button"
            onClick={() => setActiveTab("routing")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "routing"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Shop Routing & Operations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bom")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "bom"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Bill of Materials (BOM) Requirements
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("qa")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "qa"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Quality & Scrap Inspection
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("telemetry")}
            className={`border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === "telemetry"
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            Machine Cell & Shift Telemetry
          </button>
        </div>

        {/* Tab 1: Routing */}
        {activeTab === "routing" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Manufacturing Stage Progression & Routing
            </h4>

            <div className="space-y-4">
              {routingStages.map((st, idx) => (
                <div
                  key={st.stage}
                  className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/5"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                        st.status === "completed"
                          ? "bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400"
                          : st.status === "in_progress"
                            ? "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400"
                            : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                          {st.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          • {st.cell}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {st.notes}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 ps-13 sm:justify-end sm:ps-0">
                    <div className="text-end">
                      <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                        {st.operator}
                      </span>
                      <span className="block text-[11px] text-gray-400">
                        {st.time}
                      </span>
                    </div>
                    <Badge
                      variant="light"
                      size="sm"
                      color={
                        st.status === "completed"
                          ? "success"
                          : st.status === "in_progress"
                            ? "info"
                            : "gray"
                      }
                    >
                      {st.status === "completed"
                        ? "Completed"
                        : st.status === "in_progress"
                          ? "Running"
                          : "Queued"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: BOM */}
        {activeTab === "bom" && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Bill of Materials (BOM) Sub-Assembly Components
                </h4>
                <p className="text-xs text-gray-400">
                  Allocated from Central Warehouse to {wo.assignedCell}
                </p>
              </div>
              <Badge variant="light" size="sm" color="info">
                {wo.materialReadinessPercent}% Material Allocated
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 dark:border-white/5">
                    <th className="pb-3 text-start font-medium">Part Code / Item</th>
                    <th className="pb-3 text-center font-medium">Qty / Unit</th>
                    <th className="pb-3 text-center font-medium">Total Req</th>
                    <th className="pb-3 text-center font-medium">Allocated</th>
                    <th className="pb-3 text-end font-medium">Est Cost</th>
                    <th className="pb-3 text-end font-medium">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  {bomItems.map((item) => (
                    <tr key={item.itemCode}>
                      <td className="py-3">
                        <span className="font-mono font-semibold text-brand-600 dark:text-brand-400">
                          {item.itemCode}
                        </span>
                        <span className="block text-gray-600 dark:text-gray-300">
                          {item.description}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          Bin: {item.location}
                        </span>
                      </td>
                      <td className="py-3 text-center font-mono text-gray-700 dark:text-gray-300">
                        {item.qtyPerUnit} {item.unit}
                      </td>
                      <td className="py-3 text-center font-bold text-gray-800 dark:text-white/90">
                        {item.totalQty.toLocaleString()} {item.unit}
                      </td>
                      <td className="py-3 text-center font-medium text-success-600">
                        {item.allocated}
                      </td>
                      <td className="py-3 text-end font-mono text-gray-700 dark:text-gray-300">
                        ${(item.totalQty * item.unitCost).toLocaleString()}
                      </td>
                      <td className="py-3 text-end">
                        <span className="inline-block rounded-md bg-success-50 px-2 py-0.5 text-[11px] font-semibold text-success-700 dark:bg-success-500/10 dark:text-success-400">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: QA */}
        {activeTab === "qa" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Quality Inspection & Dimensional Verification
            </h4>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <div className="flex items-center gap-2 text-success-600">
                  <CheckCircleIcon className="size-5" />
                  <span className="text-sm font-bold">Dimensional Metrology</span>
                </div>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-300">
                  Bore concentricity verified within 0.003mm runout. All 18 mounting hole threads gauged to 6H tolerance class.
                </p>
                <span className="mt-3 block text-[11px] text-gray-400">
                  Inspected by: Metrology Tech L. Schneider (CMM Zeiss)
                </span>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                  <BoltIcon className="size-5" />
                  <span className="text-sm font-bold">Proof Pressure & Seal Test</span>
                </div>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-300">
                  Holding pressure test at 350 bar for 15 minutes. Zero pressure decay and no fluid weeping detected on seals.
                </p>
                <span className="mt-3 block text-[11px] text-gray-400">
                  Test Stand: Hydro-Proof Stand 02 • Pass Certificate #QA-8821
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 p-4 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-800 dark:text-white/90">
                  Logged Scrap Breakdown: {wo.scrapQuantity} Units
                </span>
                <span className="text-xs font-semibold text-error-500">
                  Scrap Cost Impact: ~${(wo.scrapQuantity * 145).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {wo.scrapQuantity > 0
                  ? `${wo.scrapQuantity} units flagged during CNC roughing due to micro-chatter vibration. Carbide insert worn beyond 0.3mm flank limit. Insert replaced and tooling offset updated.`
                  : "Zero scrap units recorded during the active run. Nominal tooling wear."}
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Telemetry */}
        {activeTab === "telemetry" && (
          <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Machine Cell & Shift Operations Telemetry
            </h4>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Manufacturing Cell</span>
                <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                  {wo.assignedCell}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Shift & Working Hours</span>
                <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                  {wo.shift}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Shift Supervisor Lead</span>
                <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                  {wo.supervisor}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Scheduled Production Start</span>
                <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                  {wo.startDate}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Target Delivery Schedule</span>
                <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
                  {wo.dueDate}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 dark:border-white/5">
                <span className="text-xs text-gray-400">Machine OEE Rating</span>
                <p className="mt-1 text-sm font-semibold text-success-600">
                  89.4% (World-Class)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400 dark:border-white/5">
          <ClockIcon className="size-4" />
          <span>Last manufacturing traveler update: Live telemetric sync by {wo.supervisor}</span>
        </div>
      </div>
    </div>
  );
}
