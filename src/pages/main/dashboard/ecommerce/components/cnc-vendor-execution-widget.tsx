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
  ArrowRightIcon,
  DocIcon,
  LayerIcon,
} from "@/icons";
import { dummyVendorOrdersData, dummyVendorsData } from "@/pages/main/erp/vendors/data";
import { Link } from "react-router";

export default function CncVendorExecutionWidget() {
  const marchCncOrders = dummyVendorOrdersData.filter(
    (o) => o.month === "March-2026",
  );

  const totalGivenQty = marchCncOrders.reduce(
    (sum, o) => sum + o.givenQuantity,
    0,
  );
  const totalCompletedQty = marchCncOrders.reduce(
    (sum, o) => sum + o.completedQuantity,
    0,
  );
  const totalRejectedQty = marchCncOrders.reduce(
    (sum, o) => sum + o.rejectedQuantity,
    0,
  );
  const totalScrapLoss = marchCncOrders.reduce(
    (sum, o) => sum + o.rejectedQuantity * o.unitPrice,
    0,
  );
  const overallYield =
    totalGivenQty > 0
      ? Math.round((totalCompletedQty / totalGivenQty) * 100 * 10) / 10
      : 100;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-white/5 dark:bg-white/3">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            <LayerIcon className="size-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-gray-800 dark:text-white/90">
                CNC Part Manufacturing & Vendor Execution
              </h3>
              <Badge variant="light" size="sm" color="primary">
                March-2026 Live
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              Live shop floor yield, given vs rejected scrap quantities, and multi-vendor allocations.
            </p>
          </div>
        </div>

        <Link to="/erp/vendors">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs font-semibold">
            <span>Manage All 5 Vendors & POs</span>
            <ArrowRightIcon className="size-3.5" />
          </Button>
        </Link>
      </div>

      {/* KPI Highlight Strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
        <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/[0.02]">
          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
            Allotted Given Qty
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-gray-800 dark:text-white/90">
              {totalGivenQty.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400">units</span>
          </div>
          <span className="mt-1 block text-[10px] text-brand-600 dark:text-brand-400">
            Across 5 CNC partner shops
          </span>
        </div>

        <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/[0.02]">
          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
            Accepted / Machined Qty
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-success-600 dark:text-success-400">
              {totalCompletedQty.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400">passed QA</span>
          </div>
          <span className="mt-1 block text-[10px] text-success-600">
            {overallYield}% Overall Yield Rate
          </span>
        </div>

        <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/[0.02]">
          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
            Rejected Scrap Qty
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-error-600 dark:text-error-400">
              {totalRejectedQty}
            </span>
            <span className="text-xs text-gray-400">pcs scrap</span>
          </div>
          <span className="mt-1 block text-[10px] text-error-500">
            ${totalScrapLoss.toLocaleString()} Scrap loss cost
          </span>
        </div>

        <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 dark:border-white/5 dark:bg-white/[0.02]">
          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
            Active CNC Vendors
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-gray-800 dark:text-white/90">
              {dummyVendorsData.length}
            </span>
            <span className="text-xs text-gray-400">Suppliers</span>
          </div>
          <span className="mt-1 block text-[10px] text-gray-500 dark:text-gray-400">
            100% with registered GSTINs
          </span>
        </div>
      </div>

      {/* Orders Table */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                PO & Revision
              </TableCell>
              <TableCell
                isHeader
                className="px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                CNC Machined Part & Spec
              </TableCell>
              <TableCell
                isHeader
                className="px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Assigned Vendor & GSTIN
              </TableCell>
              <TableCell
                isHeader
                className="px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Given & Due Date
              </TableCell>
              <TableCell
                isHeader
                className="px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Given vs Rejected Qty & Yield
              </TableCell>
              <TableCell
                isHeader
                className="px-4 py-3 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Action
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
            {marchCncOrders.map((ord) => {
              const vendor = dummyVendorsData.find(
                (v) => v.id === ord.assignedVendorId,
              );

              return (
                <TableRow
                  key={ord.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                >
                  <TableCell className="px-4 py-3.5 text-start">
                    <Link
                      to="/erp/vendors"
                      className="font-mono text-xs font-bold text-brand-600 hover:underline dark:text-brand-400"
                    >
                      {ord.poNumber}
                    </Link>
                    <div className="mt-1">
                      <span className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                        {ord.currentRevision}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-start">
                    <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                      {ord.productName}
                    </span>
                    <span className="block text-[11px] text-gray-500 dark:text-gray-400">
                      {ord.cncMaterial}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-start">
                    <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                      {ord.assignedVendorName}
                    </span>
                    <span className="block font-mono text-[10px] text-brand-600 dark:text-brand-400">
                      GST: {vendor?.gstNumber || "27AABCU9603R1ZM"}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-start">
                    <span className="block text-xs text-gray-700 dark:text-gray-300">
                      Given: <span className="font-mono font-medium">{ord.givenDate || "—"}</span>
                    </span>
                    <span className="block text-[11px] text-gray-400">
                      Due: <span className="font-mono">{ord.deliveryDueDate}</span>
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-start">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-gray-800 dark:text-white/90">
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

                    {/* Progress Bar */}
                    <div className="mt-1.5 flex h-1.5 w-36 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                      <div
                        className="bg-success-500 transition-all duration-300"
                        style={{
                          width: `${(ord.completedQuantity / Math.max(ord.givenQuantity, 1)) * 100}%`,
                        }}
                      />
                      <div
                        className="bg-error-500 transition-all duration-300"
                        style={{
                          width: `${(ord.rejectedQuantity / Math.max(ord.givenQuantity, 1)) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-[10px]">
                      <span className="text-gray-400">
                        Scrap: <span className="font-bold text-error-600 dark:text-error-400">{ord.rejectedQuantity} pcs</span>
                      </span>
                      {ord.rejectionReason && (
                        <span className="truncate max-w-[140px] text-gray-400" title={ord.rejectionReason}>
                          ({ord.rejectionReason})
                        </span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-end">
                    <Link to="/erp/vendors">
                      <Button
                        variant="outline"
                        size="xs"
                        className="gap-1 text-xs"
                      >
                        <DocIcon className="size-3" />
                        <span>Inspect PO</span>
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
