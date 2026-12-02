import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  CheckCircleIcon,
  ClockIcon,
  TargetIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { ProductionNavTabs } from "../nav-tabs";
import OutsourcedTable from "./outsourced-table";

export default function OutsourcingPage() {
  return (
    <div>
      <PageMeta
        title="Production Outsourcing Products | TailAdmin React Dashboard"
        description="Monitor subcontracted manufacturing, vendor production stages, quality pass rates, and subcontract purchase orders."
      />

      <PageBreadcrumb pageTitle="Outsourced Production" />

      {/* Lifecycle Navigation Tabs */}
      <ProductionNavTabs />

      {/* Top Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <TruckDeliveryIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Active Subcontracts
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                7 Batches
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Across 5 international partner plants
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <TargetIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Units in Pipeline
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                27,000 Pcs
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            22,250 units received (82.4% fulfilled)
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
                Avg QA Pass Rate
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                98.8%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Meets ISO-9001 precision standard
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
              <ClockIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Total Subcontract Value
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $867,950
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            1 batch flagged for delivery delay
          </p>
        </div>
      </div>

      {/* Main Table */}
      <OutsourcedTable />
    </div>
  );
}
