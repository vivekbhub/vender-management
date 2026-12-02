import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReactSelect } from "@/components/ui/react-select";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DocIcon,
  DownloadIcon,
  EyeIcon,
  SearchIcon,
} from "@/icons";
import { dummyVendorOrdersData, dummyVendorsData } from "@/pages/main/erp/vendors/data";
import type { OrderPriority, VendorOrder, VendorOrderStatus } from "@/pages/main/erp/vendors/types";
import { useMemo, useState } from "react";

const statusConfig: Record<
  VendorOrderStatus,
  { label: string; color: "gray" | "primary" | "info" | "warning" | "success" }
> = {
  draft: { label: "Draft", color: "gray" },
  assigned: { label: "Assigned", color: "primary" },
  in_production: { label: "Assigned", color: "primary" },
  quality_inspection: { label: "QA Check", color: "warning" },
  dispatched: { label: "Dispatched", color: "primary" },
  delivered: { label: "Received After Manufacture", color: "success" },
};

const ITEMS_PER_PAGE = 10;

const allYears = ["All", "2026", "2025", "2024"];
const allMonths = [
  "All",
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface AssignModalForm {
  assignedVendorId: string;
  assignedVendorName: string;
  givenDate: string;
  deliveryDueDate: string;
  extraQuantity: number;
  status: VendorOrderStatus;
  notes: string;
}

interface NewProductOrderForm {
  poNumber: string;
  currentRevision: string;
  productName: string;
  productSku: string;
  category: string;
  cncMaterial: string;
  machineRequired: string;
  givenQuantity: number;
  extraQuantity: number;
  unitPrice: number;
  assignedVendorId: string;
  assignedVendorName: string;
  givenDate: string;
  deliveryDueDate: string;
  priority: OrderPriority;
  status: VendorOrderStatus;
  notes: string;
}

const DEFAULT_NEW_ORDER: NewProductOrderForm = {
  poNumber: "",
  currentRevision: "Rev A",
  productName: "",
  productSku: "",
  category: "CNC Precision Machining",
  cncMaterial: "Stainless Steel SS316L",
  machineRequired: "5-Axis DMG Mori CNC",
  givenQuantity: 100,
  extraQuantity: 5,
  unitPrice: 350,
  assignedVendorId: "",
  assignedVendorName: "",
  givenDate: new Date().toISOString().split("T")[0],
  deliveryDueDate: "",
  priority: "Standard",
  status: "draft",
  notes: "",
};

export default function ProductOrderListPage() {
  const [orders, setOrders] = useState<VendorOrder[]>(dummyVendorOrdersData);
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState("2026");
  const [monthFilter, setMonthFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<VendorOrderStatus | "All">("All");
  const [page, setPage] = useState(1);

  // Assign modal state
  const [selectedOrder, setSelectedOrder] = useState<VendorOrder | null>(null);
  const [viewingOrder, setViewingOrder] = useState<VendorOrder | null>(null);
  const [assignForm, setAssignForm] = useState<AssignModalForm | null>(null);

  // Add Product Order modal state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newOrder, setNewOrder] = useState<NewProductOrderForm>(DEFAULT_NEW_ORDER);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.poNumber.toLowerCase().includes(search.toLowerCase()) ||
        o.productName.toLowerCase().includes(search.toLowerCase()) ||
        o.productSku.toLowerCase().includes(search.toLowerCase()) ||
        o.assignedVendorName.toLowerCase().includes(search.toLowerCase()) ||
        o.currentRevision.toLowerCase().includes(search.toLowerCase());

      const matchYear =
        yearFilter === "All" || o.year.toString() === yearFilter;

      const matchMonth =
        monthFilter === "All" ||
        o.month.toLowerCase().startsWith(monthFilter.toLowerCase());

      const matchStatus =
        statusFilter === "All" || o.status === statusFilter;

      return matchSearch && matchYear && matchMonth && matchStatus;
    });
  }, [orders, search, yearFilter, monthFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE) || 1;
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // Summary stats
  const totalQty = filtered.reduce((s, o) => s + o.givenQuantity, 0);
  const totalValue = filtered.reduce((s, o) => s + o.totalAmount, 0);
  const totalAssigned = filtered.filter((o) => o.assignedVendorId && o.status !== "draft").length;

  function openAssignModal(ord: VendorOrder) {
    setSelectedOrder(ord);
    setAssignForm({
      assignedVendorId: ord.assignedVendorId ?? "",
      assignedVendorName: ord.assignedVendorName ?? "",
      givenDate: ord.givenDate ? String(ord.givenDate).slice(0, 10) : new Date().toISOString().split("T")[0],
      deliveryDueDate: ord.deliveryDueDate ? String(ord.deliveryDueDate).slice(0, 10) : "",
      extraQuantity: ord.extraQuantity ?? 0,
      status: ord.status === "draft" ? "assigned" : ord.status,
      notes: ord.notes ?? "",
    });
  }

  // ── Download Product Bill / Commercial Invoice ────────────────────────────
  function handleDownloadBill(ord: VendorOrder) {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const baseAmount = ord.unitPrice * ord.givenQuantity;
    const gstRate = 18;
    const gstAmount = Math.round((baseAmount * gstRate) / 100);
    const grossTotal = baseAmount + gstAmount;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Commercial Bill - ${ord.poNumber}</title>
        <style>
          * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
          body { padding: 40px; color: #1e293b; background: #fff; line-height: 1.5; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #3b82f6; padding-bottom: 20px; margin-bottom: 25px; }
          .title { font-size: 24px; font-weight: bold; color: #1e293b; margin: 0; }
          .subtitle { font-size: 13px; color: #64748b; margin-top: 4px; }
          .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; text-transform: uppercase; background: #e0f2fe; color: #0369a1; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 12px; font-weight: bold; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }
          .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; font-size: 13px; }
          .label { color: #64748b; font-size: 11px; margin-bottom: 2px; }
          .value { font-weight: 600; color: #0f172a; }
          .mono { font-family: monospace; }
          .table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          .table th { background: #f8fafc; border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 12px; color: #475569; }
          .table td { border: 1px solid #e2e8f0; padding: 10px; font-size: 13px; }
          .summary-table { width: 320px; margin-left: auto; border-collapse: collapse; margin-top: 20px; }
          .summary-table td { padding: 6px 10px; font-size: 13px; }
          .summary-table tr.total td { font-size: 15px; font-weight: bold; border-top: 2px solid #0f172a; border-bottom: 2px solid #0f172a; }
          .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
          .sign-box { border-top: 1px dashed #94a3b8; width: 180px; text-align: center; padding-top: 6px; margin-top: 40px; }
          @media print {
            body { padding: 20px; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <h1 class="title">COMMERCIAL BILL & PURCHASE INVOICE</h1>
            <div class="subtitle">Tax Invoice for CNC Precision Machining & Supply</div>
          </div>
          <div style="text-align: right;">
            <div class="mono" style="font-size: 18px; font-weight: bold; color: #2563eb;">${ord.poNumber}</div>
            <div style="margin-top: 6px;"><span class="badge">${ord.status.toUpperCase()}</span></div>
          </div>
        </div>

        <div class="section">
          <div class="grid">
            <div>
              <div class="section-title">Billed To (Client / Buyer)</div>
              <div class="value" style="font-size: 15px;">Admin Panel Enterprise Mfg Ltd</div>
              <div style="font-size: 12px; color: #64748b;">Plot 88, Chakan Industrial Phase 2, Pune, Maharashtra</div>
              <div style="font-size: 12px; color: #64748b; margin-top: 2px;">GSTIN: 27AAACA9921B1Z3</div>
            </div>
            <div>
              <div class="section-title">Supplier / Assigned Vendor</div>
              <div class="value" style="font-size: 15px;">${ord.assignedVendorName || "In-House Workshop / Unassigned"}</div>
              <div style="font-size: 12px; color: #64748b;">Bill Date: ${ord.givenDate || new Date().toISOString().split("T")[0]}</div>
              <div style="font-size: 12px; color: #64748b;">Delivery Due: ${ord.deliveryDueDate || "Per schedule"}</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Product & Technical Specifications</div>
          <table class="table">
            <thead>
              <tr>
                <th>Item / SKU</th>
                <th>Drawing Rev</th>
                <th>Material Specification</th>
                <th>Machine Required</th>
                <th>Given Qty</th>
                <th>Unit Rate</th>
                <th>Taxable Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>${ord.productName}</strong><br />
                  <span class="mono" style="font-size: 11px; color: #64748b;">SKU: ${ord.productSku}</span>
                </td>
                <td class="mono">${ord.currentRevision}</td>
                <td>${ord.cncMaterial}</td>
                <td>${ord.machineRequired}</td>
                <td class="mono" style="font-weight: bold;">${ord.givenQuantity.toLocaleString()} pcs</td>
                <td class="mono">₹${ord.unitPrice.toLocaleString("en-IN")}</td>
                <td class="mono" style="font-weight: bold;">₹${baseAmount.toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>

          <table class="summary-table">
            <tr>
              <td>Subtotal (Taxable Value):</td>
              <td style="text-align: right;" class="mono">₹${baseAmount.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td>CGST (9%):</td>
              <td style="text-align: right;" class="mono">₹${Math.round(gstAmount / 2).toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td>SGST (9%):</td>
              <td style="text-align: right;" class="mono">₹${Math.round(gstAmount / 2).toLocaleString("en-IN")}</td>
            </tr>
            <tr class="total">
              <td>Total Gross Payable:</td>
              <td style="text-align: right;" class="mono">₹${grossTotal.toLocaleString("en-IN")}</td>
            </tr>
          </table>
        </div>

        ${ord.notes ? `
          <div class="section">
            <div class="section-title">Machining Notes & Quality Terms</div>
            <p style="font-size: 12px; color: #475569; background: #f8fafc; padding: 10px; border-radius: 6px;">
              ${ord.notes}
            </p>
          </div>
        ` : ""}

        <div class="footer">
          <div>
            <div>Computer generated commercial invoice.</div>
            <div>Date Printed: ${new Date().toLocaleString()}</div>
          </div>
          <div style="display: flex; gap: 40px;">
            <div class="sign-box">Prepared by (Store)</div>
            <div class="sign-box">Authorized Signatory</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  }

  function handleVendorChange(vendorId: string) {
    const found = dummyVendorsData.find((v) => v.id === vendorId);
    setAssignForm((prev) =>
      prev
        ? {
            ...prev,
            assignedVendorId: vendorId,
            assignedVendorName: found ? found.name : "",
          }
        : null
    );
  }

  function handleSaveAssignment() {
    if (!selectedOrder || !assignForm) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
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

    setSelectedOrder(null);
    setAssignForm(null);
  }

  // ── Handlers for Add Product Order ──
  function openAddModal() {
    const randomNum = Math.floor(Math.random() * 900) + 100;
    setNewOrder({
      ...DEFAULT_NEW_ORDER,
      poNumber: `PO-2026-${randomNum}`,
      productSku: `SKU-CNC-${randomNum}`,
      givenDate: new Date().toISOString().split("T")[0],
    });
    setIsAddOpen(true);
  }

  function handleNewOrderVendorChange(vendorId: string) {
    const found = dummyVendorsData.find((v) => v.id === vendorId);
    setNewOrder((prev) => ({
      ...prev,
      assignedVendorId: vendorId,
      assignedVendorName: found ? found.name : "",
      status: vendorId && prev.status === "draft" ? "assigned" : prev.status,
    }));
  }

  function handleSaveNewOrder() {
    if (!newOrder.productName.trim() || !newOrder.poNumber.trim()) return;

    const qty = Number(newOrder.givenQuantity) || 1;
    const price = Number(newOrder.unitPrice) || 0;
    const dateObj = new Date(newOrder.givenDate || Date.now());

    const createdOrder: VendorOrder = {
      id: `ord-${Date.now()}`,
      poNumber: newOrder.poNumber.trim(),
      currentRevision: newOrder.currentRevision.trim() || "Rev A",
      productName: newOrder.productName.trim(),
      productSku: newOrder.productSku.trim() || `SKU-CNC-${Date.now().toString().slice(-4)}`,
      category: newOrder.category,
      cncMaterial: newOrder.cncMaterial,
      machineRequired: newOrder.machineRequired,
      givenQuantity: qty,
      extraQuantity: Number(newOrder.extraQuantity) || 0,
      completedQuantity: 0,
      rejectedQuantity: 0,
      yieldRate: 100,
      unitPrice: price,
      totalAmount: qty * price,
      givenDate: newOrder.givenDate,
      deliveryDueDate: newOrder.deliveryDueDate,
      year: dateObj.getFullYear(),
      month: `${dateObj.toLocaleString("en-US", { month: "long" })}-${dateObj.getFullYear()}`,
      assignedVendorId: newOrder.assignedVendorId,
      assignedVendorName: newOrder.assignedVendorName,
      priority: newOrder.priority,
      status: newOrder.status,
      buyerAgent: "Admin",
      notes: newOrder.notes,
      revisions: [
        {
          revNumber: newOrder.currentRevision.trim() || "Rev A",
          revDate: newOrder.givenDate,
          changeReason: "Initial purchase order release drawing",
          changedBy: "Engineering Dept",
          previousAmount: price * qty,
          newAmount: price * qty,
          approvalStatus: "Approved",
          drawingRef: `DWG-${newOrder.poNumber.trim()}-R1`,
        },
      ],
    };

    setOrders((prev) => [createdOrder, ...prev]);
    setIsAddOpen(false);
  }

  return (
    <div>
      <PageMeta
        title="Product Order List | Vendor Management | Admin"
        description="Comprehensive purchase order list with PO number, line number, drawing revision, quantity, vendor assignment, and year/month filters."
      />
      <PageBreadcrumb pageTitle="Product Order List" />

      {/* Summary KPI Strip */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
          <span className="text-xs text-gray-500 dark:text-gray-400">Total Orders</span>
          <div className="mt-1 text-xl font-bold text-gray-800 dark:text-white/90">{filtered.length}</div>
          <span className="text-[11px] text-gray-400">Filtered POs</span>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
          <span className="text-xs text-gray-500 dark:text-gray-400">Total Given Qty</span>
          <div className="mt-1 text-xl font-bold text-brand-600 dark:text-brand-400">
            {totalQty.toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-400">Allotted units</span>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
          <span className="text-xs text-gray-500 dark:text-gray-400">Total Value</span>
          <div className="mt-1 text-xl font-bold text-gray-800 dark:text-white/90">
            ₹{totalValue.toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-400">Committed spend</span>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
          <span className="text-xs text-gray-500 dark:text-gray-400">Assigned Orders</span>
          <div className="mt-1 text-xl font-bold text-success-600 dark:text-success-400">
            {totalAssigned}
          </div>
          <span className="text-[11px] text-gray-400">Active vendor POs</span>
        </div>
      </div>

      {/* Filters Section */}
      <div className="mb-6 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/5 dark:bg-white/3">
        {/* Search, Year Tabs & Create Order Button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search PO, product, SKU, vendor, rev..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="ps-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Year Filter Tabs */}
            <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-1 dark:bg-white/5">
              {allYears.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => {
                    setYearFilter(y);
                    setPage(1);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    yearFilter === y
                      ? "bg-white text-gray-900 shadow-theme-xs dark:bg-brand-500 dark:text-white"
                      : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  {y === "All" ? "All Years" : y}
                </button>
              ))}
            </div>

            {/* Create Order Button */}
            <Button
              onClick={openAddModal}
              className="rounded-xl font-semibold shadow-theme-xs whitespace-nowrap"
            >
              + Create Product Order
            </Button>
          </div>
        </div>

        {/* Month Filter Tabs (Horizontal Scroll) */}
        <div>
          <span className="mb-1.5 block text-xs font-medium text-gray-400">
            Month Wise:
          </span>
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {allMonths.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMonthFilter(m);
                  setPage(1);
                }}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  monthFilter === m
                    ? "bg-brand-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100 dark:border-white/5">
          <span className="text-xs font-medium text-gray-400">Status:</span>
          {(["All", "draft", "assigned", "delivered", "quality_inspection"] as const).map(
            (s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setStatusFilter(s);
                  setPage(1);
                }}
                className={`rounded-full px-3 py-0.5 text-xs font-medium transition ${
                  statusFilter === s
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                }`}
              >
                {s === "All" ? "All Status" : statusConfig[s as VendorOrderStatus]?.label ?? s}
              </button>
            )
          )}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
              <TableRow>
                {[
                  "PO Number",
                  "Line No.",
                  "Product Name & SKU",
                  "Drawing / Rev",
                  "Material",
                  "Month / Year",
                  "Given Qty",
                  "Unit Price",
                  "Total Value",
                  "Status",
                  "Assigned Vendor",
                  "Action",
                ].map((h) => (
                  <TableCell
                    key={h}
                    isHeader
                    className={`whitespace-nowrap px-3.5 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400 ${
                      h === "Action"
                        ? "sticky inset-e-0 z-10 bg-gray-50 dark:bg-gray-900 shadow-[-6px_0_10px_-6px_rgba(0,0,0,0.08)]"
                        : ""
                    }`}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
              {paged.length > 0 ? (
                paged.map((ord, idx) => {
                  const st = statusConfig[ord.status];
                  return (
                    <TableRow
                      key={ord.id}
                      className="group hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                    >
                      {/* PO Number */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <DocIcon className="size-3.5 shrink-0 text-brand-400" />
                          <span className="font-mono text-xs font-bold text-brand-600 dark:text-brand-400">
                            {ord.poNumber}
                          </span>
                        </div>
                      </TableCell>

                      {/* Line No */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-xs font-bold text-gray-700 dark:bg-white/10 dark:text-gray-300">
                          L{String((page - 1) * ITEMS_PER_PAGE + idx + 1).padStart(3, "0")}
                        </span>
                      </TableCell>

                      {/* Product */}
                      <TableCell className="min-w-[200px] px-3.5 py-3.5">
                        <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                          {ord.productName}
                        </span>
                        <span className="block font-mono text-[10px] text-gray-400">
                          {ord.productSku}
                        </span>
                      </TableCell>

                      {/* Drawing / Rev */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                          {ord.currentRevision}
                        </span>
                        {ord.revisions.length > 0 && (
                          <span className="ms-1 text-[10px] text-gray-400">
                            ({ord.revisions.length} rev{ord.revisions.length > 1 ? "s" : ""})
                          </span>
                        )}
                      </TableCell>

                      {/* Material */}
                      <TableCell className="min-w-[170px] px-3.5 py-3.5">
                        <span className="text-xs text-gray-600 dark:text-gray-300">
                          {ord.cncMaterial}
                        </span>
                      </TableCell>

                      {/* Month/Year */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="whitespace-nowrap text-xs font-medium text-gray-700 dark:text-gray-300">
                          {ord.month}
                        </span>
                      </TableCell>

                      {/* Given Qty */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="font-mono text-sm font-bold text-gray-800 dark:text-white/90">
                          {ord.givenQuantity.toLocaleString()}
                        </span>
                      </TableCell>

                      {/* Unit Price */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="font-mono text-xs text-gray-700 dark:text-gray-300">
                          ₹{ord.unitPrice.toLocaleString()}
                        </span>
                      </TableCell>

                      {/* Total Value */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <span className="font-mono text-xs font-bold text-gray-800 dark:text-white/90">
                          ₹{ord.totalAmount.toLocaleString()}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="whitespace-nowrap px-3.5 py-3.5">
                        <Badge variant="light" size="sm" color={st.color}>
                          {st.label}
                        </Badge>
                      </TableCell>

                      {/* Vendor */}
                      <TableCell className="min-w-[170px] px-3.5 py-3.5">
                        {ord.assignedVendorName ? (
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-200">
                            {ord.assignedVendorName}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-warning font-medium whitespace-nowrap">
                            <span className="size-1.5 rounded-full bg-warning inline-block" />
                            Unassigned
                          </span>
                        )}
                      </TableCell>

                      {/* Action */}
                      <TableCell className="sticky inset-e-0 z-10 bg-white px-3.5 py-3.5 whitespace-nowrap shadow-[-6px_0_10px_-6px_rgba(0,0,0,0.08)] group-hover:bg-gray-50 dark:bg-gray-900 dark:group-hover:bg-gray-800">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewingOrder(ord)}
                            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10 transition"
                            title="View Order Details"
                          >
                            <EyeIcon className="size-3.5 text-brand-500" />
                            <span>Details</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openAssignModal(ord)}
                            className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white shadow-theme-xs hover:bg-brand-600 transition"
                          >
                            Assign
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={12}
                    className="py-10 text-center text-sm text-gray-400"
                  >
                    No orders match the selected filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-4 dark:border-white/5">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-800 dark:text-white/90">
              {Math.min((page - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–
              {Math.min(page * ITEMS_PER_PAGE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800 dark:text-white/90">
              {filtered.length}
            </span>{" "}
            orders
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="xs"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeftIcon className="size-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .map((p, i, arr) => (
                <span key={p}>
                  {i > 0 && arr[i - 1] !== p - 1 && (
                    <span className="px-1 text-gray-400">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setPage(p)}
                    className={`min-w-[28px] rounded-lg px-2 py-1 text-xs font-semibold ${
                      page === p
                        ? "bg-brand-500 text-white"
                        : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/10"
                    }`}
                  >
                    {p}
                  </button>
                </span>
              ))}
            <Button
              variant="outline"
              size="xs"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              <ChevronRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* ── VIEW PRODUCT ORDER DETAIL SLIDER (Sheet) ── */}
      <Sheet open={!!viewingOrder} onOpenChange={(open) => !open && setViewingOrder(null)}>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          {viewingOrder && (
            <div className="space-y-6">
              <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <Badge variant="light" size="sm" color={statusConfig[viewingOrder.status].color}>
                    {statusConfig[viewingOrder.status].label}
                  </Badge>
                  <span className="font-mono text-xs font-bold text-brand-600 dark:text-brand-400">
                    {viewingOrder.poNumber}
                  </span>
                </div>
                <SheetTitle className="text-lg font-bold text-gray-800 dark:text-white/90 mt-2">
                  {viewingOrder.productName}
                </SheetTitle>
                <p className="text-xs text-gray-400 font-mono">
                  SKU: {viewingOrder.productSku} • Rev: {viewingOrder.currentRevision}
                </p>
              </SheetHeader>

              {/* Manufacturing & Material */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">CNC Specifications</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Material Specification</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingOrder.cncMaterial}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Machine Required</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingOrder.machineRequired}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Category</span>
                    <p className="text-gray-800 dark:text-white mt-0.5">{viewingOrder.category}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Priority</span>
                    <p className="font-semibold text-primary mt-0.5 capitalize">{viewingOrder.priority}</p>
                  </div>
                </div>
              </div>

              {/* Quantities & Values */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Order Quantities & Pricing</h4>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Base Given Qty</span>
                    <p className="font-mono text-sm font-bold text-gray-800 dark:text-white mt-0.5">
                      {viewingOrder.givenQuantity.toLocaleString()} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Extra Buffer Qty</span>
                    <p className="font-mono text-sm font-bold text-blue-600 mt-0.5">
                      +{viewingOrder.extraQuantity ?? 0} pcs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Unit Price</span>
                    <p className="font-mono text-sm font-bold text-gray-800 dark:text-white mt-0.5">
                      ₹{viewingOrder.unitPrice.toLocaleString()}
                    </p>
                  </div>
                  <div className="col-span-3 border-t border-gray-200/50 pt-2 flex items-center justify-between">
                    <span className="font-semibold text-gray-600 dark:text-gray-300">Total Purchase Value:</span>
                    <span className="font-mono text-base font-bold text-brand-600 dark:text-brand-400">
                      ₹{viewingOrder.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Assigned Partner */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Vendor Assignment</h4>
                {viewingOrder.assignedVendorName ? (
                  <div>
                    <p className="text-sm font-bold text-gray-800 dark:text-white">
                      {viewingOrder.assignedVendorName}
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                      <span>Given: {viewingOrder.givenDate ? String(viewingOrder.givenDate).slice(0, 10) : "—"}</span>
                      <span>•</span>
                      <span>Delivery Due: {viewingOrder.deliveryDueDate ? String(viewingOrder.deliveryDueDate).slice(0, 10) : "—"}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-warning font-medium">Order is not yet assigned to any vendor partner.</p>
                )}
                {viewingOrder.notes && (
                  <p className="text-xs text-gray-500 italic mt-2 border-t border-gray-200/40 pt-2">
                    Note: {viewingOrder.notes}
                  </p>
                )}
              </div>

              <SheetFooter className="flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
                <Button variant="outline" size="sm" onClick={() => setViewingOrder(null)}>
                  Close
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadBill(viewingOrder)}
                  className="gap-1.5"
                >
                  <DownloadIcon className="size-3.5" />
                  <span>Download Bill</span>
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const target = viewingOrder;
                    setViewingOrder(null);
                    openAssignModal(target);
                  }}
                >
                  {viewingOrder.assignedVendorId ? "Reassign Vendor" : "Assign to Vendor"}
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* ── CREATE NEW PRODUCT ORDER LEFT-SIDE SLIDER (Sheet) ── */}
      <Sheet
        open={isAddOpen}
        onOpenChange={(open) => {
          if (!open) setIsAddOpen(false);
        }}
      >
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          <SheetHeader>
            <SheetTitle>Create New Product Order</SheetTitle>
          </SheetHeader>

          <div className="space-y-4 py-2 w-full min-w-0">
            {/* Row 1: PO Number & Revision */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  PO Number <span className="text-error-500">*</span>
                </label>
                <input
                  type="text"
                  value={newOrder.poNumber}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, poNumber: e.target.value }))}
                  placeholder="PO-2026-0305"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Drawing / Revision
                </label>
                <input
                  type="text"
                  value={newOrder.currentRevision}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, currentRevision: e.target.value }))}
                  placeholder="Rev A"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 2: Product Name & SKU */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Product Name <span className="text-error-500">*</span>
                </label>
                <input
                  type="text"
                  value={newOrder.productName}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, productName: e.target.value }))}
                  placeholder="e.g. CNC Precision Spindle Housing"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Product SKU
                </label>
                <input
                  type="text"
                  value={newOrder.productSku}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, productSku: e.target.value }))}
                  placeholder="e.g. SKU-CNC-SPD-102"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 3: Category & Material */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Category
                </label>
                <ReactSelect
                  value={{ value: newOrder.category, label: newOrder.category }}
                  options={[
                    { value: "CNC Precision Machining", label: "CNC Precision Machining" },
                    { value: "5-Axis Milling & Turning", label: "5-Axis Milling & Turning" },
                    { value: "Aerospace Structural Parts", label: "Aerospace Structural Parts" },
                    { value: "Actuators & Hydraulics", label: "Actuators & Hydraulics" },
                    { value: "Turbine & Power Components", label: "Turbine & Power Components" },
                  ]}
                  onChange={(opt) => {
                    if (opt) setNewOrder((prev) => ({ ...prev, category: opt.value }));
                  }}
                  isSearchable={false}
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  CNC Material
                </label>
                <input
                  type="text"
                  value={newOrder.cncMaterial}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, cncMaterial: e.target.value }))}
                  placeholder="e.g. Stainless Steel SS316L, Ti-6Al-4V"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 4: Machine Required & Priority */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Machine Required
                </label>
                <input
                  type="text"
                  value={newOrder.machineRequired}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, machineRequired: e.target.value }))}
                  placeholder="e.g. 5-Axis DMG Mori CNC, Haas VMC"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Order Priority
                </label>
                <ReactSelect
                  value={{ value: newOrder.priority, label: newOrder.priority }}
                  options={[
                    { value: "Standard", label: "Standard" },
                    { value: "High", label: "High" },
                    { value: "Critical", label: "Critical" },
                  ]}
                  onChange={(opt) => {
                    if (opt) setNewOrder((prev) => ({ ...prev, priority: opt.value as OrderPriority }));
                  }}
                  isSearchable={false}
                />
              </div>
            </div>

            {/* Row 5: Given Qty, Extra Qty, Unit Price */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Given Qty <span className="text-error-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={newOrder.givenQuantity}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, givenQuantity: Math.max(1, parseInt(e.target.value) || 1) }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Extra Qty (Buffer)
                </label>
                <input
                  type="number"
                  min={0}
                  value={newOrder.extraQuantity}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, extraQuantity: Math.max(0, parseInt(e.target.value) || 0) }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Unit Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={newOrder.unitPrice}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, unitPrice: Math.max(0, parseFloat(e.target.value) || 0) }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Calculations preview strip */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/80 px-3.5 py-2.5 dark:border-white/5 dark:bg-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-gray-500 dark:text-gray-400">
                Total Allotted: <strong className="text-brand-600 dark:text-brand-400 font-semibold">{Number(newOrder.givenQuantity) + Number(newOrder.extraQuantity)} pcs</strong>
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                Total Order Spend: <strong className="text-gray-900 dark:text-white font-bold">₹{(Number(newOrder.givenQuantity) * Number(newOrder.unitPrice)).toLocaleString()}</strong>
              </span>
            </div>

            {/* Row 6: Assign to Vendor (Optional at creation) */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Assign to Vendor (Optional)
              </label>
              <ReactSelect
                value={
                  newOrder.assignedVendorId
                    ? {
                        value: newOrder.assignedVendorId,
                        label: `${newOrder.assignedVendorName || "Vendor"}`,
                      }
                    : { value: "", label: "— Unassigned (Draft) —" }
                }
                options={[
                  { value: "", label: "— Unassigned (Draft) —" },
                  ...dummyVendorsData.map((v) => ({
                    value: v.id,
                    label: `${v.name} (${v.code})`,
                  })),
                ]}
                onChange={(opt) => handleNewOrderVendorChange(opt?.value || "")}
                isSearchable
              />
            </div>

            {/* Row 7: Given Date & Delivery Due Date */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Given Date
                </label>
                <input
                  type="date"
                  value={newOrder.givenDate}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, givenDate: e.target.value }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Delivery Due Date
                </label>
                <input
                  type="date"
                  value={newOrder.deliveryDueDate}
                  onChange={(e) => setNewOrder((prev) => ({ ...prev, deliveryDueDate: e.target.value }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 8: Status */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Initial Status
              </label>
              <ReactSelect
                value={{
                  value: newOrder.status,
                  label: statusConfig[newOrder.status]?.label || newOrder.status,
                }}
                options={[
                  { value: "draft", label: "Draft" },
                  { value: "assigned", label: "Assigned" },
                  { value: "delivered", label: "Received After Manufacture" },
                  { value: "quality_inspection", label: "QA Check" },
                ]}
                onChange={(opt) => {
                  if (opt) setNewOrder((prev) => ({ ...prev, status: opt.value as VendorOrderStatus }));
                }}
                isSearchable={false}
              />
            </div>

            {/* Row 9: Notes */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Machining & Delivery Notes
              </label>
              <textarea
                rows={2}
                value={newOrder.notes}
                onChange={(e) => setNewOrder((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Special surface roughness requirements, material certification notes..."
                className="w-full min-w-0 max-w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white resize-y"
              />
            </div>
          </div>

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveNewOrder}
              disabled={!newOrder.productName.trim() || !newOrder.poNumber.trim()}
            >
              Create Order
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* ── ASSIGN ORDER LEFT-SIDE SLIDER (Sheet) ── */}
      <Sheet
        open={!!selectedOrder}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedOrder(null);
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
              {selectedOrder?.assignedVendorId ? "Reassign Order" : "Assign Order to Vendor"}
            </SheetTitle>
          </SheetHeader>

          {selectedOrder && assignForm && (
            <div className="space-y-4 py-2 w-full min-w-0">
              {/* Order summary info */}
              <div className="w-full min-w-0 rounded-xl border border-gray-100 bg-gray-50/80 p-3.5 dark:border-white/5 dark:bg-white/5 text-xs space-y-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                    {selectedOrder.poNumber}
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    Qty: {selectedOrder.givenQuantity.toLocaleString()} pcs
                  </span>
                </div>
                <div className="font-medium text-gray-800 dark:text-white/90 truncate">
                  {selectedOrder.productName}
                </div>
                <div className="text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-2">
                  <span>SKU: {selectedOrder.productSku}</span>
                  <span>•</span>
                  <span>Rev: {selectedOrder.currentRevision}</span>
                  <span>•</span>
                  <span>{selectedOrder.cncMaterial}</span>
                </div>
              </div>

              {/* Form fields */}
              <div className="space-y-4 w-full min-w-0">
                {/* Vendor Dropdown using ReactSelect */}
                <div className="flex flex-col gap-1.5 w-full min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Select Vendor <span className="text-error-500">*</span>
                  </label>
                  <ReactSelect
                    value={
                      assignForm.assignedVendorId
                        ? {
                            value: assignForm.assignedVendorId,
                            label: `${assignForm.assignedVendorName || "Vendor"}`,
                          }
                        : null
                    }
                    placeholder="Choose a Vendor"
                    options={dummyVendorsData.map((v) => ({
                      value: v.id,
                      label: `${v.name} (${v.code})`,
                    }))}
                    onChange={(opt) => {
                      if (opt) handleVendorChange(opt.value);
                    }}
                    isSearchable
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
                        setAssignForm((prev) =>
                          prev
                            ? { ...prev, extraQuantity: Math.max(0, parseInt(e.target.value) || 0) }
                            : null
                        )
                      }
                      className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                      placeholder="e.g. 5 or 10 pcs"
                    />
                    <span className="text-[11px] text-gray-400">
                      Total: {selectedOrder.givenQuantity + (Number(assignForm.extraQuantity) || 0)} pcs
                    </span>
                  </div>

                  {/* Status using ReactSelect */}
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Order Status
                    </label>
                    <ReactSelect
                      value={{
                        value: assignForm.status,
                        label: statusConfig[assignForm.status]?.label || assignForm.status,
                      }}
                      options={[
                        { value: "draft", label: "Draft" },
                        { value: "assigned", label: "Assigned" },
                        { value: "delivered", label: "Received After Manufacture" },
                        { value: "quality_inspection", label: "QA Check" },
                      ]}
                      onChange={(opt) => {
                        if (opt) {
                          setAssignForm((prev) =>
                            prev ? { ...prev, status: opt.value as VendorOrderStatus } : null
                          );
                        }
                      }}
                      isSearchable={false}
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
                        setAssignForm((prev) => (prev ? { ...prev, givenDate: e.target.value } : null))
                      }
                      className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                    />
                  </div>

                  {/* Delivery Due Date */}
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Delivery Due Date
                    </label>
                    <input
                      type="date"
                      value={assignForm.deliveryDueDate}
                      onChange={(e) =>
                        setAssignForm((prev) =>
                          prev ? { ...prev, deliveryDueDate: e.target.value } : null
                        )
                      }
                      className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-1.5 w-full min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Notes / Delivery Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={assignForm.notes}
                    onChange={(e) =>
                      setAssignForm((prev) => (prev ? { ...prev, notes: e.target.value } : null))
                    }
                    placeholder="Enter special manufacturing instructions, tolerance notes, etc."
                    className="w-full min-w-0 max-w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white resize-y"
                  />
                </div>
              </div>
            </div>
          )}

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button
              variant="outline"
              onClick={() => {
                setSelectedOrder(null);
                setAssignForm(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveAssignment}
              disabled={!assignForm?.assignedVendorId}
            >
              Confirm Assignment
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
