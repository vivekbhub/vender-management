import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SearchIcon } from "@/icons";
import { useState } from "react";
import { productionOrdersData } from "./data";
import OrderRow from "./order-row";
import PackDetailModal from "./pack-detail-modal";
import type { OrderDispatchStatus, ProductionOrder } from "./types";

const statusFilterTabs: { label: string; value: OrderDispatchStatus | "all" }[] =
  [
    { label: "All Orders", value: "all" },
    { label: "Pending Pack", value: "pending_pack" },
    { label: "Packing in Progress", value: "packing_in_progress" },
    { label: "Ready to Dispatch", value: "ready_for_dispatch" },
    { label: "Dispatched", value: "dispatched" },
    { label: "Delivered", value: "delivered" },
  ];

export default function OrdersTable() {
  const [orders, setOrders] =
    useState<ProductionOrder[]>(productionOrdersData);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    OrderDispatchStatus | "all"
  >("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewPackDetail = (order: ProductionOrder) => {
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

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.packDetail.packingSlipId
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      order.productSku.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : order.status === statusFilter;

    const matchesSource =
      sourceFilter === "all"
        ? true
        : sourceFilter === "workshop"
          ? order.productionSource.includes("Workshop")
          : order.productionSource.includes("Outsourced");

    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
      {/* Search & Filter Header */}
      <div className="border-b border-gray-100 p-5 sm:p-6 dark:border-white/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Order Fulfillment, Dispatch Schedule & Pack Detailing
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Track purchase orders, packing weights, barcode manifests,
              carriers, and dispatch tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search PO, client, tracking..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ps-9"
              />
            </div>

            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
            >
              <option value="all">All Sources</option>
              <option value="workshop">In-House Workshop</option>
              <option value="outsourced">Outsourced Partner</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pt-2">
          {statusFilterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            const count =
              tab.value === "all"
                ? orders.length
                : orders.filter((i) => i.status === tab.value).length;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-brand-500 text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Data */}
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
                Product & Origin Source
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Packed / Ordered Qty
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
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  onViewPackDetail={handleViewPackDetail}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  No orders match your current search or filter criteria.
                </TableCell>
              </TableRow>
            )}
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
