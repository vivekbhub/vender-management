import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  BoxIcon,
  CheckCircleIcon,
  ClockIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { ProductionNavTabs } from "../nav-tabs";
import OrdersTable from "./orders-table";

export default function OrdersPage() {
  return (
    <div>
      <PageMeta
        title="Order List & Pack Detailing | TailAdmin React Dashboard"
        description="Comprehensive order management with PO numbers, quantities, dispatch dates, carrier tracking, and interactive packing slip detailing."
      />

      <PageBreadcrumb pageTitle="Orders & Pack Detailing" />

      {/* Lifecycle Navigation Tabs */}
      <ProductionNavTabs />

      {/* Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
              <ClockIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Pending Packaging / QA
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                2 Orders
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Awaiting bench QA seal & crate assembly
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <BoxIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Ready for Dispatch
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                2 Shipments
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Stage on Loading Bay 4 & Dock 3
          </p>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <TruckDeliveryIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Dispatched / In Transit
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                2 Consignments
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            FedEx & DHL Air Freight en route
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <CheckCircleIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                On-Time Dispatch Rate
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                99.1%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Zero customer delivery escalations
          </p>
        </div>
      </div>

      {/* Main Orders Table */}
      <OrdersTable />
    </div>
  );
}
