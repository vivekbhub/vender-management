import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  AlertIcon,
  CheckCircleIcon,
  ClockIcon,
  DocIcon,
} from "@/icons";
import { ErpNavTabs } from "../nav-tabs";
import InvoicesTable from "./invoices-table";

export default function ErpInvoicesPage() {
  return (
    <div>
      <PageMeta
        title="Sales Invoicing & Accounts Receivable | ERP System | TailAdmin"
        description="Commercial sales invoices, tax ID references, payment terms, collections aging, and itemized billing slips."
      />

      <PageBreadcrumb pageTitle="Sales Invoicing & Accounts Receivable" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 Metrics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <DocIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Total Invoiced (YTD)
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $2,456,880
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Across 12 enterprise corporate accounts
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
                Settled / Paid Invoices
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $1,684,240
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            7 invoices successfully cleared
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
                Pending Receivables
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $535,040
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Within standard Net 30/45 credit terms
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
                Overdue Receivables
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $237,600
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            1 invoice past due: Vanguard Industrial
          </p>
        </div>
      </div>

      {/* Main Table */}
      <InvoicesTable />
    </div>
  );
}
