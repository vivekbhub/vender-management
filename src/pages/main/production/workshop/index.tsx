import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import { AlertIcon, BoltIcon, BoxIcon, CheckCircleIcon } from "@/icons";
import { ProductionNavTabs } from "../nav-tabs";
import WorkshopTable from "./workshop-table";

export default function WorkshopPage() {
  return (
    <div>
      <PageMeta
        title="Workshop Product List | TailAdmin React Dashboard"
        description="Monitor in-house manufacturing bays, active WIP quantities, machine line status, cycle times, and stock threshold alerts."
      />

      <PageBreadcrumb pageTitle="Workshop Product List" />

      {/* Lifecycle Navigation Tabs */}
      <ProductionNavTabs />

      {/* Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <BoltIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Workshop Cells Active
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                5 / 7 Lines
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            1 on routine maintenance, 1 on standby
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <BoxIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Current WIP Queue
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                2,190 Pcs
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Across CNC, robotic welding & assembly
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
                Shift Output Yield
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                92.4%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            428 units produced vs 463 target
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
                Low Stock Thresholds
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                2 Alerts
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Titanium Bracket & Valve Core require restock
          </p>
        </div>
      </div>

      {/* Main Workshop Table */}
      <WorkshopTable />
    </div>
  );
}
