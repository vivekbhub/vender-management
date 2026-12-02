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
import { dummyVendorsData, dummyVendorOrdersData } from "@/pages/main/erp/vendors/data";
import { CheckCircleIcon, ChevronDownIcon, DownloadIcon, EyeIcon, TimeIcon } from "@/icons";

// ── Types ──────────────────────────────────────────────────────────────────
export type PaymentStatus = "paid" | "partial" | "pending" | "overdue";
export type PaymentMode = "NEFT / RTGS" | "Cheque" | "Wire Transfer" | "UPI Business" | "Letter of Credit";

export interface VendorPayment {
  id: string;
  paymentRef: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  paidDate?: string;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: PaymentStatus;
  paymentMode: PaymentMode;
  transactionRef?: string;
  tdsDeducted: number;
  gstAmount: number;
  notes?: string;
}

// ── Dummy Data ─────────────────────────────────────────────────────────────
const initialPayments: VendorPayment[] = [
  {
    id: "PAY-2026-001",
    paymentRef: "TXN-VND-0891",
    poNumber: "PO-2026-0301",
    vendorId: "vnd-001",
    vendorName: "Apex Precision CNC & Dynamics Ltd",
    invoiceNumber: "INV-APX-4421",
    invoiceDate: "2026-02-15",
    dueDate: "2026-03-15",
    paidDate: "2026-03-05",
    totalAmount: 107250,
    paidAmount: 107250,
    balanceAmount: 0,
    status: "paid",
    paymentMode: "NEFT / RTGS",
    transactionRef: "HDFC99823410",
    tdsDeducted: 2145,
    gstAmount: 19305,
    notes: "Settled against QA metrology clearance report.",
  },
  {
    id: "PAY-2026-002",
    paymentRef: "TXN-VND-0892",
    poNumber: "PO-2026-0302",
    vendorId: "vnd-002",
    vendorName: "Titan Aerospace & Defense Machining",
    invoiceNumber: "INV-TTN-902",
    invoiceDate: "2026-02-20",
    dueDate: "2026-03-22",
    paidDate: "2026-03-10",
    totalAmount: 875000,
    paidAmount: 437500,
    balanceAmount: 437500,
    status: "partial",
    paymentMode: "Letter of Credit",
    transactionRef: "LC-SBIN-88912",
    tdsDeducted: 8750,
    gstAmount: 157500,
    notes: "50% advance released post titanium raw material heat-lot cert verification.",
  },
  {
    id: "PAY-2026-003",
    paymentRef: "TXN-VND-0893",
    poNumber: "PO-2026-0303",
    vendorId: "vnd-003",
    vendorName: "Delta Turn-Mill Technologies",
    invoiceNumber: "INV-DLT-1108",
    invoiceDate: "2026-02-28",
    dueDate: "2026-03-30",
    totalAmount: 147000,
    paidAmount: 0,
    balanceAmount: 147000,
    status: "pending",
    paymentMode: "NEFT / RTGS",
    tdsDeducted: 2940,
    gstAmount: 26460,
    notes: "Payment queued for 30-day net credit cycle approval.",
  },
  {
    id: "PAY-2026-004",
    paymentRef: "TXN-VND-0894",
    poNumber: "PO-2026-0304",
    vendorId: "vnd-004",
    vendorName: "Nexus Hydraulics & Actuators",
    invoiceNumber: "INV-NX-504",
    invoiceDate: "2026-01-10",
    dueDate: "2026-02-10",
    totalAmount: 196000,
    paidAmount: 0,
    balanceAmount: 196000,
    status: "overdue",
    paymentMode: "NEFT / RTGS",
    tdsDeducted: 3920,
    gstAmount: 35280,
    notes: "Overdue alert — pending GRN clearance from warehouse.",
  },
  {
    id: "PAY-2026-005",
    paymentRef: "TXN-VND-0895",
    poNumber: "PO-2026-0305",
    vendorId: "vnd-001",
    vendorName: "Apex Precision CNC & Dynamics Ltd",
    invoiceNumber: "INV-APX-4490",
    invoiceDate: "2026-03-01",
    dueDate: "2026-03-31",
    totalAmount: 155000,
    paidAmount: 155000,
    balanceAmount: 0,
    status: "paid",
    paymentMode: "NEFT / RTGS",
    transactionRef: "HDFC99824901",
    tdsDeducted: 3100,
    gstAmount: 27900,
    notes: "Full payment released via direct corporate bank transfer.",
  },
];

const statusBadge: Record<PaymentStatus, { label: string; color: "success" | "warning" | "info" | "error" }> = {
  paid: { label: "Paid & Settled", color: "success" },
  partial: { label: "Partially Paid", color: "info" },
  pending: { label: "Pending Approval", color: "warning" },
  overdue: { label: "Overdue", color: "error" },
};

const PAYMENT_MODES: PaymentMode[] = [
  "NEFT / RTGS",
  "Cheque",
  "Wire Transfer",
  "UPI Business",
  "Letter of Credit",
];

export default function VendorPaymentManagementPage() {
  const [payments, setPayments] = useState<VendorPayment[]>(initialPayments);
  const [searchQ, setSearchQ] = useState("");
  const [filterVendor, setFilterVendor] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;

  // Sliders & Dialogs
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<VendorPayment | null>(null);
  const [viewingPayment, setViewingPayment] = useState<VendorPayment | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<VendorPayment | null>(null);
  const [isPendingOpen, setIsPendingOpen] = useState(true);
  const [isPaidOpen, setIsPaidOpen] = useState(false);

  // Form State for new payment voucher
  const [newForm, setNewForm] = useState({
    poNumber: dummyVendorOrdersData[0]?.poNumber || "PO-2026-0301",
    vendorId: dummyVendorsData[0]?.id || "vnd-001",
    vendorName: dummyVendorsData[0]?.name || "Apex Precision CNC & Dynamics Ltd",
    invoiceNumber: "INV-VND-",
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    totalAmount: 120000,
    paidAmount: 120000,
    status: "paid" as PaymentStatus,
    paymentMode: "NEFT / RTGS" as PaymentMode,
    transactionRef: "",
    tdsDeducted: 2400,
    gstAmount: 21600,
    notes: "",
  });

  // Filtered List
  const filtered = useMemo(() => {
    return payments.filter((p) => {
      const q = searchQ.toLowerCase();
      const matchSearch =
        !q ||
        p.paymentRef.toLowerCase().includes(q) ||
        p.poNumber.toLowerCase().includes(q) ||
        p.vendorName.toLowerCase().includes(q) ||
        p.invoiceNumber.toLowerCase().includes(q);
      const matchVendor = filterVendor === "all" || p.vendorId === filterVendor;
      const matchStatus = filterStatus === "all" || p.status === filterStatus;
      return matchSearch && matchVendor && matchStatus;
    });
  }, [payments, searchQ, filterVendor, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // KPIs
  const kpis = useMemo(() => {
    const totalInvoiced = payments.reduce((s, p) => s + p.totalAmount, 0);
    const totalDisbursed = payments.reduce((s, p) => s + p.paidAmount, 0);
    const outstanding = payments.reduce((s, p) => s + p.balanceAmount, 0);
    const overdueCount = payments.filter((p) => p.status === "overdue").length;
    const paidCount = payments.filter((p) => p.status === "paid").length;
    return { totalInvoiced, totalDisbursed, outstanding, overdueCount, paidCount };
  }, [payments]);

  // Order-wise Payment Status (Done vs Pending) for Accordion
  const orderPaymentGroups = useMemo(() => {
    const q = searchQ.toLowerCase();
    const mapped = dummyVendorOrdersData
      .filter((ord) => {
        const matchVendor = filterVendor === "all" || ord.assignedVendorId === filterVendor;
        const matchSearch =
          !q ||
          ord.poNumber.toLowerCase().includes(q) ||
          ord.productName.toLowerCase().includes(q) ||
          (ord.assignedVendorName ?? "").toLowerCase().includes(q);
        return matchVendor && matchSearch;
      })
      .map((ord) => {
        const linkedPayments = payments.filter((p) => p.poNumber === ord.poNumber);
        const paidAmount = linkedPayments.reduce((s, p) => s + p.paidAmount, 0);
        const totalExpected =
          linkedPayments.length > 0
            ? linkedPayments.reduce((s, p) => s + p.totalAmount, 0)
            : ord.totalAmount;
        const balanceDue = Math.max(0, totalExpected - paidAmount);
        const isDone = linkedPayments.length > 0 && balanceDue === 0;
        const latestPayment = linkedPayments[0] ?? null;
        return {
          order: ord,
          linkedPayments,
          latestPayment,
          totalExpected,
          paidAmount,
          balanceDue,
          isDone,
        };
      });

    return {
      paidOrders: mapped.filter((m) => m.isDone),
      pendingOrders: mapped.filter((m) => !m.isDone),
    };
  }, [payments, filterVendor, searchQ]);

  // Handle PO selection in record form
  const handlePoChange = (poNum: string) => {
    const order = dummyVendorOrdersData.find((o) => o.poNumber === poNum);
    if (order) {
      const vendor = dummyVendorsData.find((v) => v.id === order.assignedVendorId) || dummyVendorsData[0];
      const amt = order.totalAmount || 100000;
      setNewForm((prev) => ({
        ...prev,
        poNumber: poNum,
        vendorId: vendor.id,
        vendorName: vendor.name,
        totalAmount: amt,
        paidAmount: amt,
        tdsDeducted: Math.round(amt * 0.02),
        gstAmount: Math.round(amt * 0.18),
      }));
    }
  };

  const handleCreatePayment = () => {
    const balance = Math.max(0, newForm.totalAmount - newForm.paidAmount);
    const st: PaymentStatus =
      balance === 0
        ? "paid"
        : newForm.paidAmount > 0
          ? "partial"
          : "pending";

    const voucher: VendorPayment = {
      id: `PAY-2026-${String(payments.length + 1).padStart(3, "0")}`,
      paymentRef: `TXN-VND-${Math.floor(1000 + Math.random() * 9000)}`,
      poNumber: newForm.poNumber,
      vendorId: newForm.vendorId,
      vendorName: newForm.vendorName,
      invoiceNumber: newForm.invoiceNumber,
      invoiceDate: newForm.invoiceDate,
      dueDate: newForm.dueDate,
      paidDate: newForm.paidAmount > 0 ? new Date().toISOString().split("T")[0] : undefined,
      totalAmount: Number(newForm.totalAmount),
      paidAmount: Number(newForm.paidAmount),
      balanceAmount: balance,
      status: st,
      paymentMode: newForm.paymentMode,
      transactionRef: newForm.transactionRef || undefined,
      tdsDeducted: Number(newForm.tdsDeducted),
      gstAmount: Number(newForm.gstAmount),
      notes: newForm.notes,
    };

    setPayments((prev) => [voucher, ...prev]);
    setIsRecordPaymentOpen(false);
  };

  const handleSaveEdit = () => {
    if (!selectedPayment) return;
    const balance = Math.max(0, selectedPayment.totalAmount - selectedPayment.paidAmount);
    let st = selectedPayment.status;
    if (balance === 0) st = "paid";
    else if (selectedPayment.paidAmount > 0) st = "partial";

    setPayments((prev) =>
      prev.map((p) =>
        p.id === selectedPayment.id
          ? {
              ...selectedPayment,
              balanceAmount: balance,
              status: st,
            }
          : p
      )
    );
    setIsEditOpen(false);
    setSelectedPayment(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setPayments((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  // ── Download PDF Voucher Handler ──────────────────────────────────────────
  const handleDownloadPdf = (payment: VendorPayment) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Voucher - ${payment.paymentRef}</title>
        <style>
          * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
          body { padding: 40px; color: #1e293b; background: #fff; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #3b82f6; padding-bottom: 20px; margin-bottom: 25px; }
          .title { font-size: 24px; font-weight: bold; color: #1e293b; margin: 0; }
          .subtitle { font-size: 13px; color: #64748b; margin-top: 4px; }
          .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; text-transform: uppercase; }
          .badge-paid { background: #dcfce7; color: #15803d; }
          .badge-partial { background: #e0f2fe; color: #0369a1; }
          .badge-pending { background: #fef9c3; color: #a16207; }
          .badge-overdue { background: #fee2e2; color: #b91c1c; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }
          .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; font-size: 13px; }
          .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; font-size: 13px; }
          .label { color: #64748b; font-size: 11px; margin-bottom: 2px; }
          .value { font-weight: 600; color: #0f172a; }
          .mono { font-family: monospace; font-size: 14px; }
          .table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          .table th { background: #f8fafc; border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 12px; color: #475569; }
          .table td { border: 1px solid #e2e8f0; padding: 10px; font-size: 13px; }
          .total-box { margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; }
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
            <h1 class="title">VENDOR PAYMENT VOUCHER</h1>
            <div class="subtitle">Official Financial Remittance Disbursement Record</div>
          </div>
          <div style="text-align: right;">
            <div class="mono" style="font-size: 18px; font-weight: bold; color: #2563eb;">${payment.paymentRef}</div>
            <div style="margin-top: 6px;">
              <span class="badge badge-${payment.status}">
                ${statusBadge[payment.status].label}
              </span>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Beneficiary & Purchase Order Details</div>
          <div class="grid">
            <div>
              <div class="label">Vendor Organization</div>
              <div class="value" style="font-size: 15px;">${payment.vendorName}</div>
              <div style="font-size: 12px; color: #64748b;">Vendor ID: ${payment.vendorId}</div>
            </div>
            <div>
              <div class="label">Linked Purchase Order</div>
              <div class="value mono">${payment.poNumber}</div>
              <div style="font-size: 12px; color: #64748b;">Commercial Invoice: ${payment.invoiceNumber}</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Payment & Banking Settlement</div>
          <div class="grid-3">
            <div>
              <div class="label">Invoice Date</div>
              <div class="value">${payment.invoiceDate}</div>
            </div>
            <div>
              <div class="label">Due Date</div>
              <div class="value">${payment.dueDate}</div>
            </div>
            <div>
              <div class="label">Disbursement Date</div>
              <div class="value">${payment.paidDate || "Pending / In Progress"}</div>
            </div>
            <div>
              <div class="label">Payment Mode</div>
              <div class="value">${payment.paymentMode}</div>
            </div>
            <div style="grid-column: span 2;">
              <div class="label">Bank UTR / Transaction Reference</div>
              <div class="value mono">${payment.transactionRef || "N/A (Pending Bank Settlement)"}</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Financial Breakdown & Tax Components</div>
          <table class="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>TDS Deducted (2%)</th>
                <th>GST Component (18%)</th>
                <th>Paid / Disbursed Amount</th>
                <th>Balance Outstanding</th>
                <th>Total Commercial Invoice</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>CNC Machining & Precision Assembly Components</strong></td>
                <td>₹${payment.tdsDeducted.toLocaleString("en-IN")}</td>
                <td>₹${payment.gstAmount.toLocaleString("en-IN")}</td>
                <td style="font-weight: bold; color: #16a34a;">₹${payment.paidAmount.toLocaleString("en-IN")}</td>
                <td style="font-weight: bold; color: ${payment.balanceAmount > 0 ? '#d97706' : '#64748b'};">
                  ₹${payment.balanceAmount.toLocaleString("en-IN")}
                </td>
                <td style="font-weight: bold; font-size: 14px;">₹${payment.totalAmount.toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>
        </div>

        ${payment.notes ? `
          <div class="section">
            <div class="section-title">Remittance Advice / Internal Remarks</div>
            <p style="font-size: 12px; color: #475569; background: #f8fafc; padding: 10px; border-radius: 6px;">
              ${payment.notes}
            </p>
          </div>
        ` : ""}

        <div class="footer">
          <div>
            <div>Generated by: Admin Panel Enterprise System</div>
            <div>Generated on: ${new Date().toLocaleString()}</div>
          </div>
          <div style="display: flex; gap: 40px;">
            <div class="sign-box">Accounts Executive</div>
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
  };

  return (
    <div>
      <PageMeta
        title="Vendor Payment Management | Vendor Management | Admin"
        description="Comprehensive vendor payment processing, ledger settlement, TDS compliance, and invoice tracking."
      />
      <PageBreadcrumb pageTitle="Vendor Payment Management" />

      {/* ── Summary KPI Strip ── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 mb-6">
        {[
          {
            label: "Total Invoiced",
            value: `₹${kpis.totalInvoiced.toLocaleString("en-IN")}`,
            color: "text-gray-800 dark:text-white",
          },
          {
            label: "Total Disbursed",
            value: `₹${kpis.totalDisbursed.toLocaleString("en-IN")}`,
            color: "text-success",
          },
          {
            label: "Outstanding Balance",
            value: `₹${kpis.outstanding.toLocaleString("en-IN")}`,
            color: "text-primary",
          },
          {
            label: "Settled Invoices",
            value: `${kpis.paidCount} Vouchers`,
            color: "text-success",
          },
          {
            label: "Overdue Alerts",
            value: `${kpis.overdueCount} Alerts`,
            color: kpis.overdueCount > 0 ? "text-error" : "text-gray-500",
          },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs dark:border-white/5 dark:bg-white/3"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">{k.label}</p>
            <p className={`mt-1 text-xl font-bold ${k.color}`}>{k.value}</p>
          </div>
        ))}
      </div>

      {/* ── Filter Toolbar ── */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            placeholder="Search payment ref, PO, vendor, invoice..."
            value={searchQ}
            onChange={(e) => {
              setSearchQ(e.target.value);
              setPage(1);
            }}
            className="h-9 w-full sm:w-auto min-w-[220px] rounded-lg border border-gray-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />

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
                label:
                  filterStatus === "all"
                    ? "All Statuses"
                    : filterStatus === "paid"
                      ? "Paid & Settled"
                      : filterStatus === "partial"
                        ? "Partially Paid"
                        : filterStatus === "pending"
                          ? "Pending"
                          : "Overdue",
              }}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "paid", label: "Paid & Settled" },
                { value: "partial", label: "Partially Paid" },
                { value: "pending", label: "Pending" },
                { value: "overdue", label: "Overdue" },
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

        <Button
          size="sm"
          onClick={() => setIsRecordPaymentOpen(true)}
          className="whitespace-nowrap self-start md:self-auto font-semibold shadow-theme-xs"
        >
          + Record Vendor Payment
        </Button>
      </div>

      {/* ── Order Payment Status Accordion (Pending vs Done) ── */}
      <div className="mb-6 space-y-3">
        {/* Pending / Unsettled Orders Accordion */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/5 dark:bg-white/3">
          <button
            type="button"
            onClick={() => setIsPendingOpen((prev) => !prev)}
            className="flex w-full items-center justify-between px-5 py-3.5 text-start transition hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
                <TimeIcon className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white/90">
                  Payment Pending Orders
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Orders awaiting payment or with partial/overdue balance
                </p>
              </div>
              <Badge variant="light" size="sm" color="warning">
                {orderPaymentGroups.pendingOrders.length} Orders
              </Badge>
            </div>
            <ChevronDownIcon
              className={`size-4 text-gray-400 transition-transform duration-200 ${
                isPendingOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isPendingOpen && (
            <div className="border-t border-gray-100 overflow-x-auto dark:border-white/5">
              {orderPaymentGroups.pendingOrders.length === 0 ? (
                <p className="px-5 py-6 text-center text-xs text-gray-400">
                  All matching orders have completed payments.
                </p>
              ) : (
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/60 text-left font-semibold uppercase text-gray-500 dark:border-white/5 dark:bg-white/[0.02] dark:text-gray-400">
                      <th className="px-4 py-2.5">PO Number</th>
                      <th className="px-4 py-2.5">Product</th>
                      <th className="px-4 py-2.5">Vendor</th>
                      <th className="px-4 py-2.5">Order Value</th>
                      <th className="px-4 py-2.5">Paid</th>
                      <th className="px-4 py-2.5">Balance Due</th>
                      <th className="px-4 py-2.5">Payment Status</th>
                      <th className="px-4 py-2.5 text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                    {orderPaymentGroups.pendingOrders.map(
                      ({ order, latestPayment, totalExpected, paidAmount, balanceDue }) => (
                        <tr
                          key={order.id}
                          className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-2.5 font-mono font-bold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                            {order.poNumber}
                          </td>
                          <td className="px-4 py-2.5">
                            <span className="font-medium text-gray-800 dark:text-white/90">
                              {order.productName}
                            </span>
                            <span className="block font-mono text-[10px] text-gray-400">
                              {order.productSku}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-gray-700 dark:text-gray-300">
                            {order.assignedVendorName || "Unassigned"}
                          </td>
                          <td className="px-4 py-2.5 font-semibold text-gray-800 dark:text-white/90 whitespace-nowrap">
                            ₹{totalExpected.toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-2.5 font-semibold text-success-600 dark:text-success-400 whitespace-nowrap">
                            ₹{paidAmount.toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-2.5 font-bold text-warning-600 dark:text-warning-400 whitespace-nowrap">
                            ₹{balanceDue.toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-2.5 whitespace-nowrap">
                            {latestPayment ? (
                              <Badge
                                variant="light"
                                size="sm"
                                color={statusBadge[latestPayment.status].color}
                              >
                                {statusBadge[latestPayment.status].label}
                              </Badge>
                            ) : (
                              <Badge variant="light" size="sm" color="gray">
                                Pending Payment
                              </Badge>
                            )}
                          </td>
                          <td className="px-4 py-2.5 text-end whitespace-nowrap">
                            <Button
                              size="xs"
                              variant="default"
                              onClick={() => {
                                handlePoChange(order.poNumber);
                                setIsRecordPaymentOpen(true);
                              }}
                            >
                              Pay Now
                            </Button>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>

        {/* Payment Done Orders Accordion */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/5 dark:bg-white/3">
          <button
            type="button"
            onClick={() => setIsPaidOpen((prev) => !prev)}
            className="flex w-full items-center justify-between px-5 py-3.5 text-start transition hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
                <CheckCircleIcon className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white/90">
                  Payment Done Orders
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Fully settled purchase orders with zero balance due
                </p>
              </div>
              <Badge variant="light" size="sm" color="success">
                {orderPaymentGroups.paidOrders.length} Orders
              </Badge>
            </div>
            <ChevronDownIcon
              className={`size-4 text-gray-400 transition-transform duration-200 ${
                isPaidOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isPaidOpen && (
            <div className="border-t border-gray-100 overflow-x-auto dark:border-white/5">
              {orderPaymentGroups.paidOrders.length === 0 ? (
                <p className="px-5 py-6 text-center text-xs text-gray-400">
                  No settled orders match your current filters.
                </p>
              ) : (
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/60 text-left font-semibold uppercase text-gray-500 dark:border-white/5 dark:bg-white/[0.02] dark:text-gray-400">
                      <th className="px-4 py-2.5">PO Number</th>
                      <th className="px-4 py-2.5">Product</th>
                      <th className="px-4 py-2.5">Vendor</th>
                      <th className="px-4 py-2.5">Voucher Ref</th>
                      <th className="px-4 py-2.5">Paid Amount</th>
                      <th className="px-4 py-2.5">Settled Date</th>
                      <th className="px-4 py-2.5">Status</th>
                      <th className="px-4 py-2.5 text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                    {orderPaymentGroups.paidOrders.map(
                      ({ order, latestPayment, paidAmount }) => (
                        <tr
                          key={order.id}
                          className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-2.5 font-mono font-bold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                            {order.poNumber}
                          </td>
                          <td className="px-4 py-2.5">
                            <span className="font-medium text-gray-800 dark:text-white/90">
                              {order.productName}
                            </span>
                            <span className="block font-mono text-[10px] text-gray-400">
                              {order.productSku}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-gray-700 dark:text-gray-300">
                            {order.assignedVendorName || latestPayment?.vendorName || "—"}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-gray-600 dark:text-gray-300 whitespace-nowrap">
                            {latestPayment?.paymentRef || "—"}
                          </td>
                          <td className="px-4 py-2.5 font-bold text-success-600 dark:text-success-400 whitespace-nowrap">
                            ₹{paidAmount.toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-2.5 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                            {latestPayment?.paidDate || latestPayment?.invoiceDate || "—"}
                          </td>
                          <td className="px-4 py-2.5 whitespace-nowrap">
                            <Badge variant="light" size="sm" color="success">
                              Paid &amp; Settled
                            </Badge>
                          </td>
                          <td className="px-4 py-2.5 text-end whitespace-nowrap">
                            {latestPayment && (
                              <Button
                                size="xs"
                                variant="outline"
                                onClick={() => setViewingPayment(latestPayment)}
                              >
                                View Voucher
                              </Button>
                            )}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Payments Table ── */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-white/5 dark:bg-white/3">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase text-gray-500 dark:border-white/5 dark:text-gray-400">
              {[
                "Voucher Ref",
                "Vendor & PO",
                "Invoice No.",
                "Invoice Date",
                "Due Date",
                "Total Value",
                "Paid Amount",
                "Balance Due",
                "Mode",
                "Status",
                "Actions",
              ].map((h) => (
                <th key={h} className="px-4 py-3 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {paged.length === 0 ? (
              <tr>
                <td colSpan={11} className="py-8 text-center text-sm text-gray-400">
                  No payment vouchers found matching your filter criteria.
                </td>
              </tr>
            ) : (
              paged.map((p) => {
                const st = statusBadge[p.status];
                return (
                  <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
                    {/* Voucher Ref */}
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs font-bold text-brand-600 dark:text-brand-400">
                        {p.paymentRef}
                      </span>
                      {p.transactionRef && (
                        <span className="block font-mono text-[10px] text-gray-400">
                          Ref: {p.transactionRef}
                        </span>
                      )}
                    </td>

                    {/* Vendor & PO */}
                    <td className="px-4 py-3.5">
                      <span className="block font-semibold text-gray-800 dark:text-white/90">
                        {p.vendorName}
                      </span>
                      <span className="font-mono text-xs text-primary font-medium">
                        {p.poNumber}
                      </span>
                    </td>

                    {/* Invoice No */}
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-700 dark:text-gray-300">
                      {p.invoiceNumber}
                    </td>

                    {/* Dates */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs text-gray-600 dark:text-gray-400">
                      {p.invoiceDate}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs text-gray-600 dark:text-gray-400">
                      {p.dueDate}
                    </td>

                    {/* Financials */}
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-gray-800 dark:text-white">
                      ₹{p.totalAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-success">
                      ₹{p.paidAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-gray-700 dark:text-gray-300">
                      {p.balanceAmount > 0 ? (
                        <span className="text-warning">₹{p.balanceAmount.toLocaleString("en-IN")}</span>
                      ) : (
                        <span className="text-gray-400">₹0</span>
                      )}
                    </td>

                    {/* Mode */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs text-gray-600 dark:text-gray-400">
                      {p.paymentMode}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <Badge variant="light" size="sm" color={st.color}>
                        {st.label}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => setViewingPayment(p)}
                          className="gap-1 text-xs text-brand-600 hover:text-brand-700 dark:text-brand-400"
                          title="View Payment Voucher Details"
                        >
                          <EyeIcon className="size-3.5" />
                          <span>View</span>
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => handleDownloadPdf(p)}
                          className="gap-1 text-xs text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-white"
                          title="Download / Print PDF Payment Voucher"
                        >
                          <DownloadIcon className="size-3.5" />
                          <span>PDF</span>
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => {
                            setSelectedPayment(p);
                            setIsEditOpen(true);
                          }}
                        >
                          Update
                        </Button>
                        <Button
                          size="xs"
                          variant="ghost"
                          className="text-error hover:bg-error/10"
                          onClick={() => setDeleteTarget(p)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-100 p-4 dark:border-white/5">
            <span className="text-xs text-gray-500">
              Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} vouchers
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
      </div>

      {/* ── VIEW PAYMENT VOUCHER DETAIL SLIDER (Sheet) ── */}
      <Sheet open={!!viewingPayment} onOpenChange={(open) => !open && setViewingPayment(null)}>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          {viewingPayment && (
            <div className="space-y-6">
              <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <Badge variant="light" size="sm" color={statusBadge[viewingPayment.status].color}>
                    {statusBadge[viewingPayment.status].label}
                  </Badge>
                  <span className="font-mono text-xs font-bold text-brand-600 dark:text-brand-400">
                    {viewingPayment.paymentRef}
                  </span>
                </div>
                <SheetTitle className="text-lg font-bold text-gray-800 dark:text-white mt-2">
                  Payment Voucher — {viewingPayment.vendorName}
                </SheetTitle>
                <p className="text-xs text-gray-400 font-mono">
                  PO: {viewingPayment.poNumber} • Invoice: {viewingPayment.invoiceNumber}
                </p>
              </SheetHeader>

              {/* Amount Breakdown */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Financial Breakdown</h4>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Invoice Total</span>
                    <p className="font-mono text-sm font-bold text-gray-800 dark:text-white mt-0.5">
                      ₹{viewingPayment.totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Paid Amount</span>
                    <p className="font-mono text-sm font-bold text-success mt-0.5">
                      ₹{viewingPayment.paidAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Balance Due</span>
                    <p className="font-mono text-sm font-bold text-warning mt-0.5">
                      ₹{viewingPayment.balanceAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">TDS Deducted (2%)</span>
                    <p className="font-mono font-medium text-gray-700 dark:text-gray-300 mt-0.5">
                      ₹{viewingPayment.tdsDeducted.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">GST Component (18%)</span>
                    <p className="font-mono font-medium text-gray-700 dark:text-gray-300 mt-0.5">
                      ₹{viewingPayment.gstAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Payment Mode</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">
                      {viewingPayment.paymentMode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Transaction & Settlement Reference */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Banking & Settlement Trace</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Invoice Release Date</span>
                    <p className="font-medium text-gray-800 dark:text-white mt-0.5">{viewingPayment.invoiceDate}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Due Date</span>
                    <p className="font-medium text-gray-800 dark:text-white mt-0.5">{viewingPayment.dueDate}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-400">Bank UTR / Transaction Ref</span>
                    <p className="font-mono font-semibold text-primary mt-0.5">
                      {viewingPayment.transactionRef || "Pending transaction execution"}
                    </p>
                  </div>
                  {viewingPayment.paidDate && (
                    <div className="col-span-2">
                      <span className="text-gray-400">Disbursed Date</span>
                      <p className="font-medium text-success mt-0.5">{viewingPayment.paidDate}</p>
                    </div>
                  )}
                </div>
                {viewingPayment.notes && (
                  <p className="text-xs text-gray-500 italic mt-2 border-t border-gray-200/40 pt-2">
                    Remittance Advice: {viewingPayment.notes}
                  </p>
                )}
              </div>

              <SheetFooter className="flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
                <Button variant="outline" size="sm" onClick={() => setViewingPayment(null)}>
                  Close
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadPdf(viewingPayment)}
                  className="gap-1.5"
                >
                  <DownloadIcon className="size-3.5" />
                  <span>Download PDF</span>
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const target = viewingPayment;
                    setViewingPayment(null);
                    setSelectedPayment(target);
                    setIsEditOpen(true);
                  }}
                >
                  Update Payment
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* ── RECORD VENDOR PAYMENT RIGHT-SIDE SLIDER (Sheet) ── */}
      <Sheet open={isRecordPaymentOpen} onOpenChange={setIsRecordPaymentOpen}>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          <SheetHeader>
            <SheetTitle>Record Vendor Payment Voucher</SheetTitle>
          </SheetHeader>

          <div className="space-y-4 py-2 w-full min-w-0">
            {/* Link Purchase Order using ReactSelect */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Link Purchase Order <span className="text-error">*</span>
              </label>
              <ReactSelect
                placeholder="Select Purchase Order"
                value={{
                  value: newForm.poNumber,
                  label: `${newForm.poNumber} • ${dummyVendorOrdersData.find((o) => o.poNumber === newForm.poNumber)?.productName || ""} (Val: ₹${newForm.totalAmount.toLocaleString()})`,
                }}
                options={dummyVendorOrdersData.map((o) => ({
                  value: o.poNumber,
                  label: `${o.poNumber} • ${o.productName} (Val: ₹${o.totalAmount.toLocaleString()})`,
                }))}
                onChange={(opt) => opt && handlePoChange(opt.value)}
              />
            </div>

            {/* Vendor Display */}
            <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/5 text-xs">
              <span className="text-gray-400">Beneficiary Vendor:</span>
              <p className="font-semibold text-gray-800 dark:text-white mt-0.5">
                {newForm.vendorName}
              </p>
            </div>

            {/* Row 1: Invoice Number & Date */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Vendor Invoice No. <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  value={newForm.invoiceNumber}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, invoiceNumber: e.target.value }))}
                  placeholder="e.g. INV-APX-5001"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Invoice Date
                </label>
                <input
                  type="date"
                  value={newForm.invoiceDate}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, invoiceDate: e.target.value }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 2: Total Amount & Paid Amount */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Total Invoice Amount (₹) <span className="text-error">*</span>
                </label>
                <input
                  type="number"
                  min={0}
                  value={newForm.totalAmount}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, totalAmount: Number(e.target.value) || 0 }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Amount to Disburse (₹) <span className="text-error">*</span>
                </label>
                <input
                  type="number"
                  min={0}
                  value={newForm.paidAmount}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, paidAmount: Number(e.target.value) || 0 }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Balance preview */}
            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between px-1">
              <span>Remaining Balance Due:</span>
              <strong className="text-primary font-mono text-sm">
                ₹{Math.max(0, newForm.totalAmount - newForm.paidAmount).toLocaleString("en-IN")}
              </strong>
            </div>

            {/* Row 3: Payment Mode & Transaction Ref */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Payment Mode
                </label>
                <ReactSelect
                  value={{
                    value: newForm.paymentMode,
                    label: newForm.paymentMode,
                  }}
                  options={PAYMENT_MODES.map((mode) => ({
                    value: mode,
                    label: mode,
                  }))}
                  onChange={(opt) =>
                    opt && setNewForm((prev) => ({ ...prev, paymentMode: opt.value as PaymentMode }))
                  }
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Bank UTR / Transaction Ref
                </label>
                <input
                  type="text"
                  value={newForm.transactionRef}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, transactionRef: e.target.value }))}
                  placeholder="e.g. UTR-HDFC-991208"
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Row 4: Tax Deductions */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  TDS Deducted (2%) (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={newForm.tdsDeducted}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, tdsDeducted: Number(e.target.value) || 0 }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  GST Component (18%) (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={newForm.gstAmount}
                  onChange={(e) => setNewForm((prev) => ({ ...prev, gstAmount: Number(e.target.value) || 0 }))}
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5 w-full min-w-0">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Remittance Advice / Remarks
              </label>
              <textarea
                value={newForm.notes}
                onChange={(e) => setNewForm((prev) => ({ ...prev, notes: e.target.value }))}
                rows={2}
                placeholder="Bank clearance reference, debit note adjustments, or inspection approvals..."
                className="w-full min-w-0 max-w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white resize-y"
              />
            </div>
          </div>

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button variant="outline" onClick={() => setIsRecordPaymentOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreatePayment}>
              Confirm Payment Voucher
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* ── UPDATE PAYMENT SLIDER (Sheet) ── */}
      <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6"
        >
          <SheetHeader>
            <SheetTitle>Update Payment Voucher</SheetTitle>
          </SheetHeader>

          {selectedPayment && (
            <div className="space-y-4 py-2 w-full min-w-0">
              <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/5 text-xs space-y-1">
                <p className="font-bold text-gray-800 dark:text-white">
                  {selectedPayment.vendorName}
                </p>
                <p className="text-gray-400">
                  {selectedPayment.poNumber} • Voucher: {selectedPayment.paymentRef}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full min-w-0">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Paid Amount (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={selectedPayment.paidAmount}
                    onChange={(e) =>
                      setSelectedPayment((prev) =>
                        prev ? { ...prev, paidAmount: Number(e.target.value) || 0 } : null
                      )
                    }
                    className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5 min-w-0">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Payment Status
                  </label>
                  <ReactSelect
                    value={{
                      value: selectedPayment.status,
                      label: statusBadge[selectedPayment.status].label,
                    }}
                    options={[
                      { value: "paid", label: "Paid & Settled" },
                      { value: "partial", label: "Partially Paid" },
                      { value: "pending", label: "Pending Approval" },
                      { value: "overdue", label: "Overdue" },
                    ]}
                    onChange={(opt) =>
                      opt &&
                      setSelectedPayment((prev) =>
                        prev ? { ...prev, status: opt.value as PaymentStatus } : null
                      )
                    }
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 w-full min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Bank UTR / Transaction Ref
                </label>
                <input
                  type="text"
                  value={selectedPayment.transactionRef || ""}
                  onChange={(e) =>
                    setSelectedPayment((prev) =>
                      prev ? { ...prev, transactionRef: e.target.value } : null
                    )
                  }
                  className="h-10 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5 w-full min-w-0">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Notes
                </label>
                <textarea
                  value={selectedPayment.notes || ""}
                  onChange={(e) =>
                    setSelectedPayment((prev) =>
                      prev ? { ...prev, notes: e.target.value } : null
                    )
                  }
                  rows={2}
                  className="w-full min-w-0 max-w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 focus:border-brand-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white resize-y"
                />
              </div>
            </div>
          )}

          <SheetFooter className="mt-6 flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* ── DELETE CONFIRMATION DIALOG ── */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Payment Voucher</DialogTitle>
          </DialogHeader>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Are you sure you want to delete payment reference{" "}
            <strong className="text-gray-800 dark:text-white">{deleteTarget?.paymentRef}</strong>?
            This will reverse the recorded disbursement.
          </p>
          <DialogFooter className="mt-4 flex gap-2 justify-end">
            <Button variant="outline" size="sm" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="default" size="sm" onClick={handleDelete} className="bg-error text-white hover:bg-error/90">
              Confirm Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
