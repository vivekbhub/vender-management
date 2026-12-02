import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BoxIcon, TruckDeliveryIcon } from "@/icons";
import PackDetailModal from "@/pages/main/production/orders/pack-detail-modal";
import { productionOrdersData } from "@/pages/main/production/orders/data";
import type {
  OrderDispatchStatus,
  ProductionOrder,
} from "@/pages/main/production/orders/types";
import { useState } from "react";
import { Link } from "react-router";

const statusBadgeConfig: Record<
  OrderDispatchStatus,
  { label: string; color: "warning" | "info" | "primary" | "success" }
> = {
  pending_pack: { label: "Pending Pack", color: "warning" },
  packing_in_progress: { label: "Packing", color: "info" },
  ready_for_dispatch: { label: "Ready to Dispatch", color: "primary" },
  dispatched: { label: "Dispatched", color: "success" },
  delivered: { label: "Delivered", color: "success" },
};

export default function LiveOrdersWidget() {
  const [orders, setOrders] = useState<ProductionOrder[]>(
    productionOrdersData.slice(0, 5),
  );
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (order: ProductionOrder) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = (id: string, newStatus: OrderDispatchStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === id) {
          const updated = {
            ...ord,
            status: newStatus,
            packedQuantity:
              newStatus !== "pending_pack"
                ? ord.orderQuantity
                : ord.packedQuantity,
            actualDispatchDate:
              newStatus === "dispatched" || newStatus === "delivered"
                ? new Date().toISOString().split("T")[0]
                : ord.actualDispatchDate,
          };
          if (selectedOrder && selectedOrder.id === id) {
            setSelectedOrder(updated);
          }
          return updated;
        }
        return ord;
      }),
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
      {/* Header */}
      <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 border-b border-gray-100 dark:border-gray-800">
        <div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
            Live Production Orders & Dispatch Pipeline
          </h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Recent customer purchase orders, gross packing weights, and carrier
            manifests.
          </p>
        </div>

        <Link
          to="/production/orders"
          className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          View All {productionOrdersData.length} Orders →
        </Link>
      </div>

      {/* Table */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                PO Number & Client
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Product & Volume
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Dispatch Date & Dock
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Pack Detailing
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Carrier & Waybill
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
                Action
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
            {orders.map((ord) => {
              const status = statusBadgeConfig[ord.status];
              return (
                <TableRow
                  key={ord.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                >
                  {/* PO & Client */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <div>
                      <button
                        type="button"
                        onClick={() => handleOpenModal(ord)}
                        className="font-mono text-sm font-bold text-brand-600 hover:underline dark:text-brand-400"
                      >
                        {ord.poNumber}
                      </button>
                      <span className="block text-xs font-medium text-gray-800 dark:text-white/90">
                        {ord.clientName}
                      </span>
                    </div>
                  </TableCell>

                  {/* Product & Qty */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <div>
                      <span className="block text-xs font-medium text-gray-800 dark:text-white/90">
                        {ord.productName}
                      </span>
                      <span className="font-mono text-xs text-brand-500 dark:text-brand-400">
                        {ord.packedQuantity.toLocaleString()} /{" "}
                        {ord.orderQuantity.toLocaleString()} pcs
                      </span>
                    </div>
                  </TableCell>

                  {/* Date & Dock */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <div>
                      <span className="block text-xs font-medium text-gray-800 dark:text-white/90">
                        {ord.targetDispatchDate}
                      </span>
                      <span className="block text-[11px] text-gray-400">
                        {ord.dispatchDock}
                      </span>
                    </div>
                  </TableCell>

                  {/* Pack Detailing */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <div className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-gray-300">
                      <BoxIcon className="size-3.5 text-brand-500" />
                      <span>
                        {ord.packDetail.totalCartons} Pkgs (
                        {ord.packDetail.grossWeightKg} kg)
                      </span>
                    </div>
                  </TableCell>

                  {/* Carrier */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <div>
                      <div className="flex items-center gap-1 text-xs font-medium text-gray-800 dark:text-white/90">
                        <TruckDeliveryIcon className="size-3 text-gray-400" />
                        <span>{ord.carrier}</span>
                      </div>
                      <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                        {ord.trackingNumber}
                      </span>
                    </div>
                  </TableCell>

                  {/* Status */}
                  <TableCell className="px-5 py-3.5 text-start sm:px-6">
                    <Badge variant="light" size="sm" color={status.color}>
                      {status.label}
                    </Badge>
                  </TableCell>

                  {/* Modal Trigger */}
                  <TableCell className="px-5 py-3.5 text-end sm:px-6">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleOpenModal(ord)}
                      className="gap-1 text-xs"
                    >
                      <BoxIcon className="size-3.5" />
                      Pack Detail
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Interactive Pack Detailing Modal */}
      <PackDetailModal
        order={selectedOrder}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
