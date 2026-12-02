import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CallIcon,
  EnvelopeIcon,
  PencilIcon,
  PlusIcon,
  TrashBinIcon,
  UserCircleIcon,
} from "@/icons";
import type { ErpVendor, VendorOrder } from "./types";

export interface VendorDirectoryTableProps {
  vendors: ErpVendor[];
  orders: VendorOrder[];
  onAddNewVendor: () => void;
  onEditVendor: (vendor: ErpVendor) => void;
  onDeleteVendor: (vendor: ErpVendor) => void;
  onSelectVendor: (vendor: ErpVendor) => void;
}

export default function VendorDirectoryTable({
  vendors,
  orders,
  onAddNewVendor,
  onEditVendor,
  onDeleteVendor,
  onSelectVendor,
}: VendorDirectoryTableProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Table Header & Add Button */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Contracted Supplier Directory & Contact Roster (CRUD)
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage the 5 contracted suppliers, update contact liaisons, and monitor performance.
            </p>
          </div>

          <Button
            variant="default"
            size="sm"
            onClick={onAddNewVendor}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            <span>Add Supplier / Vendor</span>
          </Button>
        </div>
      </div>

      {/* Vendors Table */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Supplier & Code
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Contact Liaison & Tax / GSTIN
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                CNC Machining Specialization & Capacity
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Assigned Orders & Value
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Reliability Metrics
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
            {vendors.map((v) => {
              const vendorOrders = orders.filter(
                (o) => o.assignedVendorId === v.id,
              );
              const totalSpend = vendorOrders.reduce(
                (sum, o) => sum + o.totalAmount,
                0,
              );

              return (
                <TableRow
                  key={v.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                >
                  {/* Name, Code */}
                  <TableCell className="px-5 py-4 text-start sm:px-6">
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectVendor(v)}
                        className="text-start font-medium text-gray-800 hover:text-brand-600 hover:underline dark:text-white/90 dark:hover:text-brand-400"
                      >
                        {v.name}
                      </button>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="font-mono text-xs text-brand-600 dark:text-brand-400">
                          {v.code}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Contact Person & GSTIN */}
                  <TableCell className="px-5 py-4 text-start sm:px-6">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <UserCircleIcon className="size-3.5 text-gray-400" />
                        <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
                          {v.contact.name}
                        </span>
                      </div>
                      <span className="block text-xs text-gray-400">
                        {v.contact.title}
                      </span>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center gap-1">
                          <EnvelopeIcon className="size-3 text-gray-400" />
                          <span className="font-mono text-[11px]">{v.contact.email}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CallIcon className="size-3 text-gray-400" />
                          <span>{v.contact.phone}</span>
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-block rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gray-700 dark:bg-white/10 dark:text-gray-300">
                          GST: {v.gstNumber || v.contact.gstNumber || "27AABCU9603R1ZM"}
                        </span>
                        {v.contact.panNumber && (
                          <span className="inline-block rounded bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-white/5 dark:text-gray-400">
                            PAN: {v.contact.panNumber}
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  {/* CNC Specialization & Capacity */}
                  <TableCell className="px-5 py-4 text-start sm:px-6">
                    <div>
                      <span className="block text-xs font-semibold text-gray-800 dark:text-white/90">
                        {v.cncSpecialization || v.category}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-brand-600 dark:text-brand-400">
                        Capacity: {v.machineCapacity || "10+ CNC Centers"}
                      </span>
                      <span className="block text-[11px] text-gray-400">
                        Terms: {v.paymentTerms} • {v.contact.city}, {v.contact.state ? `${v.contact.state}, ` : ""}{v.contact.country}
                      </span>
                    </div>
                  </TableCell>

                  {/* Orders & Value */}
                  <TableCell className="px-5 py-4 text-start sm:px-6">
                    <div>
                      <span className="block text-sm font-bold text-gray-800 dark:text-white/90">
                        {vendorOrders.length} Active Orders
                      </span>
                      <span className="block text-xs font-semibold text-brand-600 dark:text-brand-400">
                        ${totalSpend.toLocaleString()} Committed
                      </span>
                    </div>
                  </TableCell>

                  {/* Reliability */}
                  <TableCell className="px-5 py-4 text-start sm:px-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="font-semibold text-gray-800 dark:text-white/90">
                          {v.rating}★ Rating
                        </span>
                      </div>
                      <span className="block text-[11px] text-success-600">
                        On-Time: {v.onTimeDeliveryRate}%
                      </span>
                      <span className="block text-[11px] text-gray-400">
                        QA Pass: {v.qualityComplianceRate}%
                      </span>
                    </div>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="px-5 py-4 text-end sm:px-6">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => onSelectVendor(v)}
                        className="text-xs"
                      >
                        Profile & Orders
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => onEditVendor(v)}
                        title="Edit vendor contact"
                        className="gap-1 text-xs"
                      >
                        <PencilIcon className="size-3" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => onDeleteVendor(v)}
                        title="Delete vendor"
                        className="text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10"
                      >
                        <TrashBinIcon className="size-3.5" />
                      </Button>
                    </div>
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
