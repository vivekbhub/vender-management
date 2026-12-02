import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeftIcon,
  CallIcon,
  DocIcon,
  EnvelopeIcon,
  LayerIcon,
  MapIcon,
  PencilIcon,
  TruckDeliveryIcon,
  UserCircleIcon,
} from "@/icons";
import type { ErpVendor, VendorOrder, VendorOrderStatus } from "./types";

export interface VendorDetailPageProps {
  vendor: ErpVendor;
  orders: VendorOrder[];
  onBack: () => void;
  onEditVendor: (vendor: ErpVendor) => void;
  onOpenAssignModal: (order: VendorOrder) => void;
  onOpenRevisionModal: (order: VendorOrder) => void;
  onOpenManageQtyModal: (order: VendorOrder) => void;
}

const statusBadgeConfig: Record<
  VendorOrderStatus,
  { label: string; color: "success" | "warning" | "error" | "info" | "primary" | "gray" }
> = {
  draft: { label: "Draft PO", color: "gray" },
  assigned: { label: "Assigned", color: "primary" },
  in_production: { label: "In Production", color: "info" },
  quality_inspection: { label: "QA Check", color: "warning" },
  dispatched: { label: "Dispatched", color: "primary" },
  delivered: { label: "Delivered", color: "success" },
};

export default function VendorDetailPage({
  vendor,
  orders,
  onBack,
  onEditVendor,
  onOpenAssignModal,
  onOpenRevisionModal,
  onOpenManageQtyModal,
}: VendorDetailPageProps) {
  const assignedOrders = orders.filter((o) => o.assignedVendorId === vendor.id);
  const totalSpend = assignedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="gap-2 font-medium"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Back to Vendor Directory</span>
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onEditVendor(vendor)}
            className="gap-1.5"
          >
            <PencilIcon className="size-3.5" />
            <span>Edit Vendor Contact</span>
          </Button>
        </div>
      </div>

      {/* Main Vendor Header Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <TruckDeliveryIcon className="size-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
                  {vendor.name}
                </h2>
                <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">
                  [{vendor.code}]
                </span>
                <span className="rounded-full bg-success-50 px-2 py-0.5 text-xs font-semibold text-success-700 dark:bg-success-500/10 dark:text-success-400">
                  {vendor.rating} ★ Rating
                </span>
                <span className="rounded-md bg-brand-50 px-2 py-0.5 font-mono text-xs font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                  GSTIN: {vendor.gstNumber || vendor.contact.gstNumber || "27AABCU9603R1ZM"}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Specialization: <span className="font-medium text-gray-700 dark:text-gray-300">{vendor.cncSpecialization || vendor.category}</span> • Machine Capacity:{" "}
                <span className="font-semibold text-brand-600 dark:text-brand-400">{vendor.machineCapacity || "16 DMG Mori Centers"}</span> • Terms:{" "}
                <span className="font-semibold text-gray-800 dark:text-white/90">{vendor.paymentTerms}</span>
              </p>
            </div>
          </div>

          {/* Contact Liaison Card */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 lg:w-96 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              Primary Contact Liaison
            </span>
            <div className="mt-2 flex items-center gap-2.5">
              <UserCircleIcon className="size-6 text-brand-500" />
              <div>
                <h4 className="text-sm font-bold text-gray-800 dark:text-white/90">
                  {vendor.contact.name}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {vendor.contact.title}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-2.5 text-xs text-gray-600 dark:border-white/5 dark:text-gray-300">
              <div className="flex items-center gap-2">
                <EnvelopeIcon className="size-3.5 text-gray-400" />
                <span className="font-mono">{vendor.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <CallIcon className="size-3.5 text-gray-400" />
                <span>{vendor.contact.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapIcon className="mt-0.5 size-3.5 shrink-0 text-gray-400" />
                <span>
                  {vendor.contact.address}, {vendor.contact.city}, {vendor.contact.state ? `${vendor.contact.state}, ` : ""}{vendor.contact.country}
                </span>
              </div>
              {vendor.contact.panNumber && (
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">
                    PAN: {vendor.contact.panNumber}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4 Metrics Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Active Assigned Orders
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-gray-800 dark:text-white/90">
                {assignedOrders.length}
              </span>
              <span className="text-xs text-gray-400">POs committed</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Total Contracted Spend
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                ${totalSpend.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400">USD</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              On-Time Delivery Rate
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-success-600">
                {vendor.onTimeDeliveryRate}%
              </span>
              <span className="text-xs text-gray-400">benchmark &gt;95%</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              QA Compliance Rating
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                {vendor.qualityComplianceRate}%
              </span>
              <span className="text-xs text-gray-400">ISO/AS9100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Assigned to this Vendor */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs dark:border-white/5 dark:bg-white/3">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-800 dark:text-white/90">
              Purchase Orders Assigned to {vendor.name}
            </h3>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              All active and historical contracts routed to this manufacturing partner.
            </p>
          </div>
          <Badge variant="light" size="sm" color="primary">
            {assignedOrders.length} Orders Found
          </Badge>
        </div>

        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  PO Number & Revision
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  CNC Component & Material
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  Given & Due Date
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  Machining Qty & Scrap Yield
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-end text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
              {assignedOrders.length > 0 ? (
                assignedOrders.map((ord) => {
                  const status = statusBadgeConfig[ord.status];
                  return (
                    <TableRow
                      key={ord.id}
                      className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                    >
                      <TableCell className="px-5 py-4 text-start sm:px-6">
                        <button
                          type="button"
                          onClick={() => onOpenRevisionModal(ord)}
                          className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
                        >
                          {ord.poNumber}
                        </button>
                        <span className="ms-2 inline-block rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                          {ord.currentRevision}
                        </span>
                      </TableCell>

                      <TableCell className="px-5 py-4 text-start sm:px-6">
                        <span className="block font-medium text-gray-800 dark:text-white/90">
                          {ord.productName}
                        </span>
                        <span className="block text-xs text-brand-600 dark:text-brand-400">
                          {ord.cncMaterial || ord.productSku}
                        </span>
                      </TableCell>

                      <TableCell className="px-5 py-4 text-start sm:px-6">
                        <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                          Given: {ord.givenDate || "—"}
                        </span>
                        <span className="block text-[11px] text-gray-400">
                          Due: {ord.deliveryDueDate}
                        </span>
                      </TableCell>

                      <TableCell className="px-5 py-4 text-start sm:px-6">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-sm font-bold text-gray-800 dark:text-white/90">
                            {ord.completedQuantity}/{ord.givenQuantity} pcs
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.2 text-[10px] font-bold ${
                              ord.yieldRate >= 98
                                ? "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400"
                                : ord.yieldRate >= 95
                                  ? "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400"
                                  : "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400"
                            }`}
                          >
                            {ord.yieldRate}% Yield
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-[11px]">
                          <span className="text-gray-400">
                            Scrap: <span className="font-semibold text-error-600 dark:text-error-400">{ord.rejectedQuantity} pcs</span>
                          </span>
                          <span className="text-gray-300 dark:text-gray-600">•</span>
                          <span className="font-semibold text-gray-700 dark:text-gray-300">
                            ${ord.totalAmount.toLocaleString()}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="px-5 py-4 text-start sm:px-6">
                        <Badge variant="light" size="sm" color={status.color}>
                          {status.label}
                        </Badge>
                      </TableCell>

                      <TableCell className="px-5 py-4 text-end sm:px-6">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={() => onOpenManageQtyModal(ord)}
                            className="gap-1 border-brand-200 text-xs text-brand-600 hover:bg-brand-50 dark:border-brand-500/30 dark:text-brand-400"
                          >
                            <LayerIcon className="size-3.5" />
                            <span>Qty & Scrap</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={() => onOpenRevisionModal(ord)}
                            className="gap-1 text-xs"
                          >
                            <DocIcon className="size-3.5" />
                            <span>Revisions</span>
                          </Button>
                          <Button
                            variant="default"
                            size="xs"
                            onClick={() => onOpenAssignModal(ord)}
                            className="gap-1 text-xs"
                          >
                            <TruckDeliveryIcon className="size-3.5" />
                            <span>Reassign</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    No orders currently assigned to this vendor.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
