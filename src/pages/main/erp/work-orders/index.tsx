import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  AlertIcon,
  BoltIcon,
  CheckCircleIcon,
  LayerIcon,
} from "@/icons";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { ErpNavTabs } from "../nav-tabs";
import { erpWorkOrdersData } from "./data";
import type { ErpWorkOrder, WorkOrderStatus } from "./types";
import WorkOrderDetailPage from "./work-order-detail-page";
import WorkOrdersTable from "./work-orders-table";

export default function ErpWorkOrdersPage() {
  const [orders, setOrders] = useState<ErpWorkOrder[]>(erpWorkOrdersData);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("id");

  const selectedWorkOrder = orders.find((wo) => wo.id === selectedId);

  const handleUpdateStatus = (id: string, newStatus: WorkOrderStatus) => {
    setOrders((prev) =>
      prev.map((wo) => {
        if (wo.id === id) {
          return {
            ...wo,
            status: newStatus,
            completedQuantity:
              newStatus === "completed"
                ? wo.targetQuantity
                : wo.completedQuantity,
          };
        }
        return wo;
      }),
    );
  };

  if (selectedWorkOrder) {
    return (
      <div>
        <PageMeta
          title={`${selectedWorkOrder.workOrderNumber} Detail | Manufacturing ERP | TailAdmin`}
          description={`Work order detail traveler, BOM parts allocation, and routing stages for ${selectedWorkOrder.productName}.`}
        />

        <PageBreadcrumb pageTitle={`Work Order: ${selectedWorkOrder.workOrderNumber}`} />

        <div className="mb-6">
          <ErpNavTabs />
        </div>

        <WorkOrderDetailPage
          wo={selectedWorkOrder}
          onBack={() => setSearchParams({})}
          onUpdateStatus={handleUpdateStatus}
        />
      </div>
    );
  }

  return (
    <div>
      <PageMeta
        title="Manufacturing Work Orders & BOM | ERP System | TailAdmin"
        description="Production shop floor routing, BOM allocation, machine cells, shift scheduling, and labor hour execution."
      />

      <PageBreadcrumb pageTitle="Work Orders & Bill of Materials" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 Metrics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <LayerIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Active Production Orders
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                5 Orders Live
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Across CNC, TIG welding & cleanrooms
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <BoltIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Batch Units Target
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                9,150 Pcs
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            5,560 completed (60.7% schedule completion)
          </p>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <CheckCircleIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Avg BOM Readiness
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                94.2%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Materials kitted and pre-allocated
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400">
              <AlertIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Scrap / Defect Rate
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                0.84%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Within ISO Class-4 tolerance (1.50% ceiling)
          </p>
        </div>
      </div>

      {/* Main Work Orders Table */}
      <WorkOrdersTable
        orders={orders}
        onViewDetails={(wo) => setSearchParams({ id: wo.id })}
      />
    </div>
  );
}
