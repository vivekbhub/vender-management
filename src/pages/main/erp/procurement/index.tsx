import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  AlertIcon,
  CheckCircleIcon,
  ClockIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { ErpNavTabs } from "../nav-tabs";
import ProcurementTable from "./procurement-table";

export default function ErpProcurementPage() {
  return (
    <div>
      <PageMeta
        title="Procurement & Vendor Management | ERP System | TailAdmin"
        description="Global supply chain purchase orders, vendor tier rankings, lead time metrics, and payment terms."
      />

      <PageBreadcrumb pageTitle="Procurement & Vendor Management" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 Metrics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <TruckDeliveryIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Total Open PO Value
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $1,388,460
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Across 12 global contracted purchase orders
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <CheckCircleIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Avg Vendor Rating
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                4.89 / 5.0
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            8 Tier-1 Strategic partner suppliers
          </p>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <ClockIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                On-Time Lead Compliance
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                94.8%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Avg global replenishment lead time: 19 days
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
              <AlertIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Customs Hold Alert
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                1 Consignment
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Toray Carbon Fiber awaiting clearance
          </p>
        </div>
      </div>

      {/* Main Table */}
      <ProcurementTable />
    </div>
  );
}
