import { useState, useMemo } from "react";
import { PageMeta } from "@/components/shared/page-meta";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ReactSelect } from "@/components/ui/react-select";
import { dummyVendorOrdersData, dummyVendorsData } from "@/pages/main/erp/vendors/data";
import type { VendorOrder, VendorOrderStatus } from "@/pages/main/erp/vendors/types";
import { EyeIcon, TrashBinIcon } from "@/icons";

// ─── Status helpers ────────────────────────────────────────────────────────
const STATUS_OPTIONS: VendorOrderStatus[] = [
  "draft",
  "assigned",
  "delivered",
  "quality_inspection",
];

const statusLabel: Record<VendorOrderStatus, string> = {
  draft: "Draft",
  assigned: "Assigned",
  in_production: "Assigned",
  quality_inspection: "QA Check",
  dispatched: "Dispatched",
  delivered: "Received After Manufacture",
};

const badgeVariant: Record<VendorOrderStatus, "ghost" | "light" | "solid"> = {
  draft: "light",
  assigned: "solid",
  in_production: "solid",
  quality_inspection: "ghost",
  dispatched: "solid",
  delivered: "solid",
};

// ─── Assign form state type ────────────────────────────────────────────────
interface AssignForm {
  orderId?: string;
  assignedVendorId: string;
  assignedVendorName: string;
  givenDate: string;
  deliveryDueDate: string;
  extraQuantity: number;
  status: VendorOrderStatus;
  notes: string;
}

function toAssignForm(o: VendorOrder): AssignForm {
  return {
    orderId: o.id,
    assignedVendorId: o.assignedVendorId ?? "",
    assignedVendorName: o.assignedVendorName ?? "",
    givenDate: o.givenDate ? String(o.givenDate).slice(0, 10) : new Date().toISOString().split("T")[0],
    deliveryDueDate: o.deliveryDueDate ? String(o.deliveryDueDate).slice(0, 10) : "",
    extraQuantity: o.extraQuantity ?? 0,
    status: o.status === "draft" ? "assigned" : o.status,
    notes: o.notes ?? "",
  };
}

// ─── Component ─────────────────────────────────────────────────────────────
export default function AssignOrderPage() {
  const [orders, setOrders] = useState<VendorOrder[]>([...dummyVendorOrdersData]);

  // Filters
  const [searchQ, setSearchQ] = useState("");
  const [filterVendor, setFilterVendor] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterYear, setFilterYear] = useState("all");

  // Pagination
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  // Slider states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedOrderForCreate, setSelectedOrderForCreate] = useState<VendorOrder | null>(null);
  const [createForm, setCreateForm] = useState<AssignForm>({
    assignedVendorId: "",
    assignedVendorName: "",
    givenDate: new Date().toISOString().split("T")[0],
    deliveryDueDate: "",
    extraQuantity: 0,
    status: "assigned",
    notes: "",
  });

  const [assignTarget, setAssignTarget] = useState<VendorOrder | null>(null);
  const [viewingAssignment, setViewingAssignment] = useState<VendorOrder | null>(null);
  const [assignForm, setAssignForm] = useState<AssignForm | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<VendorOrder | null>(null);
  const [receiveTarget, setReceiveTarget] = useState<VendorOrder | null>(null);
  const [receivedQtyInput, setReceivedQtyInput] = useState<number>(0);
  const [rejectedQtyInput, setRejectedQtyInput] = useState<number>(0);
  const [receiveNotesInput, setReceiveNotesInput] = useState<string>("");

  // ── Derived data ──
  const years = useMemo(() => {
    const ys = Array.from(new Set(orders.map((o) => o.year))).sort((a, b) => b - a);
    return ys;
  }, [orders]);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const q = searchQ.toLowerCase();
      const matchSearch =
        !q ||
        o.productName.toLowerCase().includes(q) ||
        o.poNumber.toLowerCase().includes(q) ||
        o.productSku.toLowerCase().includes(q) ||
        (o.assignedVendorName ?? "").toLowerCase().includes(q);
      const matchVendor = filterVendor === "all" || o.assignedVendorId === filterVendor;
      const matchStatus = filterStatus === "all" || o.status === filterStatus;
      const matchYear = filterYear === "all" || String(o.year) === filterYear;
      return matchSearch && matchVendor && matchStatus && matchYear;
    });
  }, [orders, searchQ, filterVendor, filterStatus, filterYear]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── KPIs ──
  const kpis = useMemo(() => {
    const total = orders.length;
    const assigned = orders.filter(
      (o) => o.assignedVendorId && o.status !== "draft"
    ).length;
    const unassigned = orders.filter(
      (o) => !o.assignedVendorId || o.status === "draft"
    ).length;
    const totalExtra = orders.reduce((s, o) => s + (o.extraQuantity ?? 0), 0);
    const totalValue = orders.reduce((s, o) => s + (o.totalAmount ?? 0), 0);
    return { total, assigned, unassigned, totalExtra, totalValue };
  }, [orders]);

  // ── Handlers for Create Assignment from Order List ──
  function openCreateModal() {
    const defaultOrder = orders.find((o) => !o.assignedVendorId) || orders[0] || null;
    setSelectedOrderForCreate(defaultOrder);
    setCreateForm({
      orderId: defaultOrder?.id,
      assignedVendorId: defaultOrder?.assignedVendorId ?? "",
      assignedVendorName: defaultOrder?.assignedVendorName ?? "",
      givenDate: defaultOrder?.givenDate ? String(defaultOrder.givenDate).slice(0, 10) : new Date().toISOString().split("T")[0],
      deliveryDueDate: defaultOrder?.deliveryDueDate ? String(defaultOrder.deliveryDueDate).slice(0, 10) : "",
      extraQuantity: defaultOrder?.extraQuantity ?? 0,
      status: "assigned",
      notes: defaultOrder?.notes ?? "",
    });
    setIsCreateOpen(true);
  }

  function handleOrderSelectChange(orderId: string) {
    const found = orders.find((o) => o.id === orderId);
    if (!found) return;
    setSelectedOrderForCreate(found);
    setCreateForm((prev) => ({
      ...prev,
      orderId: found.id,
      assignedVendorId: found.assignedVendorId ?? prev.assignedVendorId,
      assignedVendorName: found.assignedVendorName ?? prev.assignedVendorName,
      givenDate: found.givenDate ? String(found.givenDate).slice(0, 10) : prev.givenDate,
      deliveryDueDate: found.deliveryDueDate ? String(found.deliveryDueDate).slice(0, 10) : prev.deliveryDueDate,
      extraQuantity: found.extraQuantity ?? 0,
      status: found.status === "draft" ? "assigned" : found.status,
      notes: found.notes ?? prev.notes,
    }));
  }

  function handleCreateVendorChange(vendorId: string) {
    const found = dummyVendorsData.find((v) => v.id === vendorId);
    setCreateForm((prev) => ({
      ...prev,
      assignedVendorId: vendorId,
      assignedVendorName: found ? found.name : "",
    }));
  }

  function handleSaveCreate() {
    if (!selectedOrderForCreate) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrderForCreate.id
          ? {
              ...o,
              assignedVendorId: createForm.assignedVendorId,
              assignedVendorName: createForm.assignedVendorName,
              givenDate: createForm.givenDate,
              deliveryDueDate: createForm.deliveryDueDate,
              extraQuantity: Number(createForm.extraQuantity) || 0,
              status: createForm.status,
              notes: createForm.notes,
            }
          : o
      )
    );
    setIsCreateOpen(false);
    setSelectedOrderForCreate(null);
  }

  // ── Handlers for Edit/Assign row ──
  function openAssign(o: VendorOrder) {
    setAssignTarget(o);
    setAssignForm(toAssignForm(o));
  }

  function handleAssignFieldChange(field: keyof AssignForm, value: string | number) {
    setAssignForm((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, [field]: value };
      if (field === "assignedVendorId") {
        const v = dummyVendorsData.find((v) => v.id === value);
        updated.assignedVendorName = v ? v.name : "";
      }
      return updated;
    });
  }

  function handleAssignSave() {
    if (!assignTarget || !assignForm) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === assignTarget.id
          ? {
              ...o,
              assignedVendorId: assignForm.assignedVendorId,
              assignedVendorName: assignForm.assignedVendorName,
              givenDate: assignForm.givenDate,
              deliveryDueDate: assignForm.deliveryDueDate,
              extraQuantity: Number(assignForm.extraQuantity) || 0,
              status: assignForm.status,
              notes: assignForm.notes,
            }
          : o
      )
    );
    setAssignTarget(null);
    setAssignForm(null);
  }

  // ── Handlers for Order Received modal ──
  function openReceiveModal(o: VendorOrder) {
    setReceiveTarget(o);
    setReceivedQtyInput(o.completedQuantity || o.givenQuantity);
    setRejectedQtyInput(o.rejectedQuantity || 0);
    setReceiveNotesInput(o.notes || "");
  }

  function handleReceiveSave(e: React.FormEvent) {
    e.preventDefault();
    if (!receiveTarget) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === receiveTarget.id
          ? {
              ...o,
              completedQuantity: Math.max(0, Number(receivedQtyInput) || 0),
              rejectedQuantity: Math.max(0, Number(rejectedQtyInput) || 0),
              status: "delivered",
              notes: receiveNotesInput,
            }
          : o
      )
    );
    setReceiveTarget(null);
  }

  function handleDelete() {
    if (!deleteTarget) return;
    setOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <>
      <PageMeta
        title="Assign Order — Vendor Management"
        description="Assign production orders to vendors with buffer extra quantity and delivery management"
      />
      <PageBreadcrumb pageTitle="Assign Order" />

      {/* ── KPI Strip ── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 mb-6">
        {[
          { label: "Total Orders", value: kpis.total, color: "text-brand-600 dark:text-brand-400" },
          { label: "Assigned", value: kpis.assigned, color: "text-success-600 dark:text-success-400" },
          { label: "Unassigned / Draft", value: kpis.unassigned, color: "text-warning-600 dark:text-warning-400" },
          { label: "Total Extra Qty", value: `+${kpis.totalExtra.toLocaleString()}`, color: "text-info-600 dark:text-info-400" },
          {
            label: "Total Spend Value",
            value: `₹${kpis.totalValue.toLocaleString("en-IN")}`,
            color: "text-gray-800 dark:text-white/90",
          },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs dark:border-white/5 dark:bg-white/3"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">{k.label}</p>
            <p className={`mt-1 text-2xl font-bold ${k.color}`}>{k.value}</p>
          </div>
        ))}
      </div>

      {/* ── Toolbar / Action Header ── */}
      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 md:flex-row md:items-center md:justify-between dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            placeholder="Search product, PO, SKU, vendor…"
            value={searchQ}
            onChange={(e) => { setSearchQ(e.target.value); setPage(1); }}
            className="h-9.5 w-full sm:w-auto min-w-[220px] rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          <div className="w-36">
            <ReactSelect
              value={{
                value: filterYear,
                label: filterYear === "all" ? "All Years" : filterYear,
              }}
              options={[
                { value: "all", label: "All Years" },
                ...years.map((y) => ({ value: String(y), label: String(y) })),
              ]}
              onChange={(opt) => {
                if (opt) {
                  setFilterYear(opt.value);
                  setPage(1);
                }
              }}
              isSearchable={false}
            />
          </div>

          <div className="w-44">
            <ReactSelect
              value={{
                value: filterVendor,
                label: filterVendor === "all" ? "All Vendors" : (dummyVendorsData.find((v) => v.id === filterVendor)?.name || "All Vendors"),
              }}
              options={[
                { value: "all", label: "All Vendors" },
                ...dummyVendorsData.map((v) => ({ value: v.id, label: v.name })),
              ]}
              onChange={(opt) => {
                if (opt) {
                  setFilterVendor(opt.value);
                  setPage(1);
                }
              }}
              isSearchable
            />
          </div>

          <div className="w-40">
            <ReactSelect
              value={{
                value: filterStatus,
                label: filterStatus === "all" ? "All Statuses" : statusLabel[filterStatus as VendorOrderStatus],
              }}
              options={[
                { value: "all", label: "All Statuses" },
                ...STATUS_OPTIONS.map((s) => ({ value: s, label: statusLabel[s] })),
              ]}
              onChange={(opt) => {
                if (opt) {
                  setFilterStatus(opt.value);
                  setPage(1);
                }
              }}
              isSearchable={false}
            />
          </div>
        </div>

        {/* Create Assignment Button */}
        <Button size="sm" onClick={openCreateModal} className="whitespace-nowrap self-start md:self-auto">
          + Assign Order
        </Button>
      </div>

      {/* ── Orders Table ── */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/5 dark:bg-white/3">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/75 text-left text-xs font-semibold uppercase text-gray-500 dark:border-white/5 dark:bg-white/[0.02] dark:text-gray-400">
                {[
                  "PO Number",
                  "Product / SKU",
                  "Drawing / Rev",
                  "Given Date",
                  "Delivery Date",
                  "Given Qty",
                  "Extra Qty",
                  "Completed",
                  "Rejected",
                  "Total Value",
                  "Assigned Vendor",
                  "Status",
                  "Action",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-3.5 py-3 whitespace-nowrap ${
                      h === "Action"
                        ? "sticky inset-e-0 z-10 bg-gray-50 dark:bg-gray-900 shadow-[-6px_0_10px_-6px_rgba(0,0,0,0.08)]"
                        : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={13} className="py-12 text-center text-gray-400 dark:text-gray-500">
                    No orders match the current filters.
                  </td>
                </tr>
              ) : (
                paged.map((o) => (
                  <tr
                    key={o.id}
                    className="group bg-white hover:bg-gray-50/70 dark:bg-transparent dark:hover:bg-white/[0.02]"
                  >
                    {/* PO */}
                    <td className="px-3.5 py-3.5 font-mono text-xs font-bold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                      {o.poNumber}
                    </td>

                    {/* Product */}
                    <td className="px-3.5 py-3.5 min-w-[200px]">
                      <p className="text-xs font-semibold text-gray-800 dark:text-white/90">{o.productName}</p>
                      <p className="font-mono text-[10px] text-gray-400">{o.productSku}</p>
                    </td>

                    {/* Drawing / Rev */}
                    <td className="px-3.5 py-3.5 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                        {o.currentRevision ?? "—"}
                      </span>
                    </td>

                    {/* Given Date */}
                    <td className="px-3.5 py-3.5 text-xs text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {o.givenDate ? String(o.givenDate).slice(0, 10) : "—"}
                    </td>

                    {/* Delivery Date */}
                    <td className="px-3.5 py-3.5 text-xs text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {o.deliveryDueDate ? String(o.deliveryDueDate).slice(0, 10) : (
                        <span className="text-warning-600 dark:text-warning-400 font-medium">Not set</span>
                      )}
                    </td>

                    {/* Given Qty */}
                    <td className="px-3.5 py-3.5 text-center font-mono text-xs font-bold text-gray-800 dark:text-white/90 whitespace-nowrap">
                      {o.givenQuantity.toLocaleString("en-IN")}
                    </td>

                    {/* Extra Qty */}
                    <td className="px-3.5 py-3.5 text-center whitespace-nowrap">
                      {o.extraQuantity && o.extraQuantity > 0 ? (
                        <span className="inline-flex items-center rounded bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                          +{o.extraQuantity}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">0</span>
                      )}
                    </td>

                    {/* Completed */}
                    <td className="px-3.5 py-3.5 text-center font-mono text-xs font-bold text-success-600 dark:text-success-400 whitespace-nowrap">
                      {o.completedQuantity ?? 0}
                    </td>

                    {/* Rejected */}
                    <td className="px-3.5 py-3.5 text-center font-mono text-xs font-bold text-error-600 dark:text-error-400 whitespace-nowrap">
                      {o.rejectedQuantity ?? 0}
                    </td>

                    {/* Total Value */}
                    <td className="px-3.5 py-3.5 font-mono text-xs whitespace-nowrap font-bold text-gray-800 dark:text-white/90">
                      ₹{Number(o.totalAmount ?? 0).toLocaleString("en-IN")}
                    </td>

                    {/* Assigned Vendor */}
                    <td className="px-3.5 py-3.5 min-w-[170px]">
                      {o.assignedVendorName ? (
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-200">
                          {o.assignedVendorName}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-warning-600 dark:text-warning-400 font-medium whitespace-nowrap">
                          <span className="size-1.5 rounded-full bg-warning-500 inline-block" />
                          Unassigned
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-3.5 py-3.5 whitespace-nowrap">
                      <Badge
                        size="sm"
                        variant={badgeVariant[o.status] ?? "light"}
                      >
                        {statusLabel[o.status] ?? o.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="sticky inset-e-0 z-10 bg-white px-3 py-3.5 whitespace-nowrap shadow-[-6px_0_10px_-6px_rgba(0,0,0,0.08)] group-hover:bg-gray-50 dark:bg-gray-900 dark:group-hover:bg-gray-800">
                      <div className="flex items-center gap-1.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setViewingAssignment(o)}
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-semibold text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10 transition"
                          title="View Full Assignment Details"
                        >
                          <EyeIcon className="size-3.5 text-brand-500" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openAssign(o)}
                          className="rounded-lg bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white shadow-theme-xs hover:bg-brand-600 transition"
                          title="Assign Vendor"
                        >
                          Assign
                        </button>
                        <button
                          type="button"
                          onClick={() => openReceiveModal(o)}
                          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white shadow-theme-xs hover:bg-emerald-700 transition"
                          title="Update Status to Order Received & Fill Received Qty"
                        >
                          Order Received
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(o)}
                          className="inline-flex items-center justify-center rounded-lg p-1.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 transition"
                          title="Delete order"
                          aria-label="Delete order"
                        >
                          <TrashBinIcon className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>
            Showing {(page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* ── VIEW ASSIGNMENT DETAIL SLIDER (Sheet) ── */}
      <Sheet open={!!viewingAssignment} onOpenChange={(open) => !open && setViewingAssignment(null)}>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          {viewingAssignment && (
            <div className="space-y-6">
              <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <Badge variant={badgeVariant[viewingAssignment.status] ?? "light"} size="sm">
                    {statusLabel[viewingAssignment.status] ?? viewingAssignment.status}
                  </Badge>
                  <span className="font-mono text-xs font-bold text-primary">
                    {viewingAssignment.poNumber}
                  </span>
                </div>
                <SheetTitle className="text-lg font-bold text-gray-800 dark:text-white mt-2">
                  {viewingAssignment.productName}
                </SheetTitle>
                <p className="text-xs text-gray-400 font-mono">
                  SKU: {viewingAssignment.productSku} • Drawing Rev: {viewingAssignment.currentRevision || "Rev A"}
                </p>
              </SheetHeader>

              {/* CNC & Material Details */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">CNC Specification</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Material</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingAssignment.cncMaterial}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Machine Type</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingAssignment.machineRequired}</p>
                  </div>
                </div>
              </div>

              {/* Quantities Breakdown */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Quantities & Yield</h4>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Given Qty</span>
                    <p className="font-mono text-sm font-bold text-gray-800 dark:text-white mt-0.5">
                      {viewingAssignment.givenQuantity.toLocaleString()} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Buffer / Extra Qty</span>
                    <p className="font-mono text-sm font-bold text-blue-600 mt-0.5">
                      +{viewingAssignment.extraQuantity ?? 0} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Total Allotted</span>
                    <p className="font-mono text-sm font-bold text-primary mt-0.5">
                      {viewingAssignment.givenQuantity + (viewingAssignment.extraQuantity ?? 0)} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Completed Qty</span>
                    <p className="font-mono text-sm font-bold text-success mt-0.5">
                      {viewingAssignment.completedQuantity ?? 0} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Rejected Qty</span>
                    <p className="font-mono text-sm font-bold text-error mt-0.5">
                      {viewingAssignment.rejectedQuantity ?? 0} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Total Value</span>
                    <p className="font-mono text-sm font-bold text-gray-800 dark:text-white mt-0.5">
                      ₹{viewingAssignment.totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vendor & Dates */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/5 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Vendor Schedule</h4>
                <p className="text-sm font-bold text-gray-800 dark:text-white">
                  {viewingAssignment.assignedVendorName || "Unassigned"}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs text-gray-500 pt-1">
                  <div>
                    <span>Given Date:</span>
                    <p className="font-semibold text-gray-700 dark:text-gray-300">
                      {viewingAssignment.givenDate ? String(viewingAssignment.givenDate).slice(0, 10) : "—"}
                    </p>
                  </div>
                  <div>
                    <span>Delivery Due Date:</span>
                    <p className="font-semibold text-gray-700 dark:text-gray-300">
                      {viewingAssignment.deliveryDueDate ? String(viewingAssignment.deliveryDueDate).slice(0, 10) : "—"}
                    </p>
                  </div>
                </div>
                {viewingAssignment.notes && (
                  <p className="text-xs text-gray-500 italic mt-2 border-t border-gray-200/40 pt-2">
                    Machining Notes: {viewingAssignment.notes}
                  </p>
                )}
              </div>

              <SheetFooter className="flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
                <Button variant="outline" size="sm" onClick={() => setViewingAssignment(null)}>
                  Close
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const target = viewingAssignment;
                    setViewingAssignment(null);
                    openAssign(target);
                  }}
                >
                  {viewingAssignment.assignedVendorId ? "Reassign Order" : "Assign to Vendor"}
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* ── CREATE / ASSIGN ORDER LEFT-SIDE SLIDER (Sheet) ── */}
      <Sheet
        open={isCreateOpen}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateOpen(false);
            setSelectedOrderForCreate(null);
          }
        }}
      >
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          <SheetHeader>
            <SheetTitle>Assign Order to Vendor</SheetTitle>
          </SheetHeader>

          <div className="space-y-4 py-2 w-full min-w-0">
            {/* Select Order from Order List using React-Select */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Select Order from Order List <span className="text-error">*</span>
              </label>
              <ReactSelect
                placeholder="Choose purchase order..."
                value={
                  selectedOrderForCreate
                    ? {
                        value: selectedOrderForCreate.id,
                        label: `${selectedOrderForCreate.poNumber} • ${selectedOrderForCreate.productName} (Qty: ${selectedOrderForCreate.givenQuantity})`,
                      }
                    : null
                }
                options={orders.map((o) => ({
                  value: o.id,
                  label: `${o.poNumber} • ${o.productName} (Qty: ${o.givenQuantity})`,
                }))}
                onChange={(opt) => handleOrderSelectChange(opt?.value || "")}
              />
            </div>

            {/* Selected Order Summary Card */}
            {selectedOrderForCreate && (
              <div className="w-full min-w-0 rounded-xl border border-stroke bg-gray-50/70 p-3.5 dark:border-dark-3 dark:bg-dark-3/40 text-xs space-y-1.5 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-primary">
                    {selectedOrderForCreate.poNumber}
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    Base Qty: {selectedOrderForCreate.givenQuantity.toLocaleString()} pcs
                  </span>
                </div>
                <div className="font-medium text-gray-800 dark:text-white truncate">
                  {selectedOrderForCreate.productName}
                </div>
                <div className="text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-2">
                  <span>SKU: {selectedOrderForCreate.productSku}</span>
                  <span>•</span>
                  <span>Rev: {selectedOrderForCreate.currentRevision}</span>
                  <span>•</span>
                  <span>Material: {selectedOrderForCreate.cncMaterial}</span>
                  <span>•</span>
                  <span>Unit Price: ₹{selectedOrderForCreate.unitPrice.toLocaleString()}</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              {/* Extra Qty */}
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Extra Qty (Buffer / Scrap Allowance)
                </label>
                <input
                  type="number"
                  min={0}
                  value={createForm.extraQuantity}
                  onChange={(e) =>
                    setCreateForm((prev) => ({
                      ...prev,
                      extraQuantity: Math.max(0, parseInt(e.target.value) || 0),
                    }))
                  }
                  placeholder="e.g. 5 or 10 pcs"
                  className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                />
                {selectedOrderForCreate && (
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    Total Allotted: <strong className="text-primary">{selectedOrderForCreate.givenQuantity + (Number(createForm.extraQuantity) || 0)} pcs</strong>
                  </span>
                )}
              </div>

              {/* Status using ReactSelect */}
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Order Status
                </label>
                <ReactSelect
                  value={{
                    value: createForm.status,
                    label: statusLabel[createForm.status],
                  }}
                  options={STATUS_OPTIONS.map((s) => ({
                    value: s,
                    label: statusLabel[s],
                  }))}
                  onChange={(opt) =>
                    opt &&
                    setCreateForm((prev) => ({
                      ...prev,
                      status: opt.value as VendorOrderStatus,
                    }))
                  }
                />
              </div>
            </div>

            {/* Vendor Select Dropdown using ReactSelect */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Assign to Vendor <span className="text-error">*</span>
              </label>
              <ReactSelect
                placeholder="Select vendor from registered partners"
                value={
                  createForm.assignedVendorId
                    ? {
                        value: createForm.assignedVendorId,
                        label: `${createForm.assignedVendorName} (${dummyVendorsData.find((v) => v.id === createForm.assignedVendorId)?.code || ""})`,
                      }
                    : null
                }
                options={dummyVendorsData.map((v) => ({
                  value: v.id,
                  label: `${v.name} (${v.code}) — ${v.category}`,
                }))}
                onChange={(opt) => handleCreateVendorChange(opt?.value || "")}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              {/* Given Date */}
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Given Date
                </label>
                <input
                  type="date"
                  value={createForm.givenDate}
                  onChange={(e) =>
                    setCreateForm((prev) => ({ ...prev, givenDate: e.target.value }))
                  }
                  className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                />
              </div>

              {/* Delivery Due Date */}
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Delivery Due Date
                </label>
                <input
                  type="date"
                  value={createForm.deliveryDueDate}
                  onChange={(e) =>
                    setCreateForm((prev) => ({ ...prev, deliveryDueDate: e.target.value }))
                  }
                  className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Notes / Machining Instructions
              </label>
              <textarea
                value={createForm.notes}
                onChange={(e) =>
                  setCreateForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                rows={2}
                placeholder="Tolerance limits, surface finish requirements, special delivery note..."
                className="w-full min-w-0 max-w-full rounded-xl border border-stroke bg-white p-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white resize-y"
              />
            </div>
          </div>

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveCreate}
              disabled={!createForm.assignedVendorId || !selectedOrderForCreate}
            >
              Confirm Assignment
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* ── EDIT / REASSIGN ROW LEFT-SIDE SLIDER (Sheet) ── */}
      <Sheet
        open={!!assignTarget}
        onOpenChange={(open) => {
          if (!open) {
            setAssignTarget(null);
            setAssignForm(null);
          }
        }}
      >
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          <SheetHeader>
            <SheetTitle>
              {assignTarget?.assignedVendorId ? "Reassign Order" : "Assign Order to Vendor"}
            </SheetTitle>
          </SheetHeader>

          {assignTarget && assignForm && (
            <div className="space-y-4 py-2 w-full min-w-0">
              {/* Order summary (read-only) */}
              <div className="w-full min-w-0 rounded-xl border border-stroke bg-gray-50/70 p-3.5 dark:border-dark-3 dark:bg-dark-3/40 text-xs space-y-1 overflow-hidden">
                <p className="font-semibold text-gray-800 dark:text-white truncate">
                  {assignTarget.productName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {assignTarget.poNumber} &nbsp;·&nbsp; {assignTarget.productSku} &nbsp;·&nbsp;
                  Rev: {assignTarget.currentRevision ?? "—"} &nbsp;·&nbsp; Base Qty:{" "}
                  {assignTarget.givenQuantity} pcs
                </p>
              </div>

              {/* Vendor select using ReactSelect */}
              <div className="flex flex-col gap-1.5 w-full min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Assign to Vendor <span className="text-error">*</span>
                </label>
                <ReactSelect
                  placeholder="Choose a vendor"
                  value={
                    assignForm.assignedVendorId
                      ? {
                          value: assignForm.assignedVendorId,
                          label: `${assignForm.assignedVendorName} (${dummyVendorsData.find((v) => v.id === assignForm.assignedVendorId)?.code || ""})`,
                        }
                      : null
                  }
                  options={dummyVendorsData.map((v) => ({
                    value: v.id,
                    label: `${v.name} (${v.code}) — ${v.category}`,
                  }))}
                  onChange={(opt) =>
                    handleAssignFieldChange("assignedVendorId", opt?.value || "")
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
                {/* Extra Qty */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Extra Qty (Buffer)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={assignForm.extraQuantity}
                    onChange={(e) =>
                      handleAssignFieldChange("extraQuantity", Math.max(0, parseInt(e.target.value) || 0))
                    }
                    className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                  />
                  <span className="text-[11px] text-gray-400">
                    Total: {assignTarget.givenQuantity + (Number(assignForm.extraQuantity) || 0)} pcs
                  </span>
                </div>

                {/* Status using ReactSelect */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Status
                  </label>
                  <ReactSelect
                    value={{
                      value: assignForm.status,
                      label: statusLabel[assignForm.status],
                    }}
                    options={STATUS_OPTIONS.map((s) => ({
                      value: s,
                      label: statusLabel[s],
                    }))}
                    onChange={(opt) =>
                      opt &&
                      handleAssignFieldChange("status", opt.value as VendorOrderStatus)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
                {/* Given Date */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Given Date
                  </label>
                  <input
                    type="date"
                    value={assignForm.givenDate}
                    onChange={(e) =>
                      handleAssignFieldChange("givenDate", e.target.value)
                    }
                    className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                  />
                </div>

                {/* Delivery Date */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Delivery Due Date
                  </label>
                  <input
                    type="date"
                    value={assignForm.deliveryDueDate}
                    onChange={(e) =>
                      handleAssignFieldChange("deliveryDueDate", e.target.value)
                    }
                    className="h-10 w-full min-w-0 rounded-xl border border-stroke bg-white px-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5 w-full min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Notes
                </label>
                <textarea
                  value={assignForm.notes}
                  onChange={(e) =>
                    handleAssignFieldChange("notes", e.target.value)
                  }
                  rows={2}
                  className="w-full min-w-0 max-w-full rounded-xl border border-stroke bg-white p-3 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white resize-y"
                  placeholder="Delivery instructions, special requirements…"
                />
              </div>
            </div>
          )}

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button
              variant="outline"
              onClick={() => {
                setAssignTarget(null);
                setAssignForm(null);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAssignSave} disabled={!assignForm?.assignedVendorId}>
              Save Assignment
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* ── Order Received Modal ── */}
      <Dialog
        open={!!receiveTarget}
        onOpenChange={(open) => {
          if (!open) setReceiveTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleReceiveSave}>
            <DialogHeader>
              <DialogTitle>Update Order Received</DialogTitle>
            </DialogHeader>

            {receiveTarget && (
              <div className="my-4 space-y-4">
                {/* Order & Given Qty Summary */}
                <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                      {receiveTarget.poNumber}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {receiveTarget.assignedVendorName || "Unassigned"}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-gray-800 dark:text-white/90">
                    {receiveTarget.productName}
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-gray-200 pt-2.5 dark:border-white/10">
                    <div>
                      <span className="block text-[10px] uppercase text-gray-400">
                        Given Qty
                      </span>
                      <span className="font-mono text-sm font-bold text-gray-800 dark:text-white">
                        {receiveTarget.givenQuantity.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-gray-400">
                        Extra Qty
                      </span>
                      <span className="font-mono text-sm font-semibold text-gray-600 dark:text-gray-300">
                        +{receiveTarget.extraQuantity ?? 0}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-gray-400">
                        Total Assigned
                      </span>
                      <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">
                        {(
                          receiveTarget.givenQuantity + (receiveTarget.extraQuantity ?? 0)
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Received & Rejected Qty Inputs */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Received Qty *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={receivedQtyInput}
                      onChange={(e) => setReceivedQtyInput(Number(e.target.value))}
                      className="h-10 w-full rounded-xl border border-stroke bg-white px-3 text-sm font-semibold text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Rejected / Defect Qty
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={rejectedQtyInput}
                      onChange={(e) => setRejectedQtyInput(Number(e.target.value))}
                      className="h-10 w-full rounded-xl border border-stroke bg-white px-3 text-sm font-semibold text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Receiving Notes
                  </label>
                  <textarea
                    rows={2}
                    value={receiveNotesInput}
                    onChange={(e) => setReceiveNotesInput(e.target.value)}
                    placeholder="Inspection or delivery remarks..."
                    className="w-full rounded-xl border border-stroke bg-white p-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setReceiveTarget(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Confirm Order Received</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ── Delete Confirm ── */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}
      >
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Remove Order</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Remove order{" "}
            <strong className="text-gray-900 dark:text-white">
              {deleteTarget?.poNumber}
            </strong>{" "}
            ({deleteTarget?.productName}) from this list? This cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
