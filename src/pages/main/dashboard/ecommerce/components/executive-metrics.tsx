import { erpInventoryData } from "@/pages/main/erp/inventory/data";
import { erpSalesInvoicesData } from "@/pages/main/erp/invoices/data";
import { erpWorkOrdersData } from "@/pages/main/erp/work-orders/data";
import { productionOrdersData } from "@/pages/main/production/orders/data";
import {
  BoxIcon,
  CheckCircleIcon,
  DatabaseIcon,
  DocIcon,
  LayerIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { Link } from "react-router";

export default function ExecutiveMetrics() {
  const totalInvoiced = erpSalesInvoicesData.reduce(
    (acc, inv) => acc + inv.totalAmount,
    0,
  );
  const totalInventoryValuation = erpInventoryData.reduce(
    (acc, inv) => acc + inv.totalValuation,
    0,
  );
  const activeWorkOrdersCount = erpWorkOrdersData.filter(
    (wo) => wo.status === "in_production" || wo.status === "quality_inspection",
  ).length;
  const readyDispatchedOrdersCount = productionOrdersData.filter(
    (ord) =>
      ord.status === "ready_for_dispatch" ||
      ord.status === "dispatched" ||
      ord.status === "delivered",
  ).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      {/* Metric 1: Invoiced Revenue */}
      <Link
        to="/erp/invoices"
        className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 transition-transform group-hover:scale-105 dark:bg-brand-500/15 dark:text-brand-400">
            <DocIcon className="size-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Total Invoiced Revenue
            </span>
            <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
              ${totalInvoiced.toLocaleString()}
            </h4>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="text-success-600 dark:text-success-400 font-medium flex items-center gap-1">
            <CheckCircleIcon className="size-3.5" /> 12 Corporate Accounts
          </span>
          <span className="font-semibold text-brand-600 group-hover:underline dark:text-brand-400">
            View Invoices →
          </span>
        </div>
      </Link>

      {/* Metric 2: Live Work Orders */}
      <Link
        to="/erp/work-orders"
        className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition-transform group-hover:scale-105 dark:bg-purple-500/15 dark:text-purple-400">
            <LayerIcon className="size-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Shop Floor Work Orders
            </span>
            <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
              {activeWorkOrdersCount} In Production
            </h4>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>9,150 Target Units</span>
          <span className="font-semibold text-purple-600 group-hover:underline dark:text-purple-400">
            Floor BOM →
          </span>
        </div>
      </Link>

      {/* Metric 3: Warehouse Inventory */}
      <Link
        to="/erp/inventory"
        className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform group-hover:scale-105 dark:bg-blue-500/15 dark:text-blue-400">
            <DatabaseIcon className="size-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Total Stock Valuation
            </span>
            <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
              ${totalInventoryValuation.toLocaleString()}
            </h4>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>85,125 Pcs Across 4 Depots</span>
          <span className="font-semibold text-blue-600 group-hover:underline dark:text-blue-400">
            Bin Locations →
          </span>
        </div>
      </Link>

      {/* Metric 4: Dispatched & Delivery Pipeline */}
      <Link
        to="/production/orders"
        className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 transition-transform group-hover:scale-105 dark:bg-success-500/15 dark:text-success-400">
            <TruckDeliveryIcon className="size-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Orders Dispatched / Ready
            </span>
            <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
              {readyDispatchedOrdersCount} Shipments
            </h4>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="text-brand-600 dark:text-brand-400 font-medium flex items-center gap-1">
            <BoxIcon className="size-3.5" /> 99.1% On-Time Dispatch
          </span>
          <span className="font-semibold text-success-600 group-hover:underline dark:text-success-400">
            Pack Manifest →
          </span>
        </div>
      </Link>
    </div>
  );
}
