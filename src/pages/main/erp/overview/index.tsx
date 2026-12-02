import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import { Badge } from "@/components/ui/badge";
import {
  AlertIcon,
  BoxIcon,
  DocIcon,
  LayerIcon,
  TruckDeliveryIcon,
} from "@/icons";
import { Link } from "react-router";
import { ErpNavTabs } from "../nav-tabs";

export default function ErpOverviewPage() {
  const warehouses = [
    {
      name: "Central Depot Alpha",
      location: "Chicago, IL, USA",
      type: "Raw Metals & Structural",
      utilization: 88,
      skus: "4,200 SKUs",
      status: "Near Capacity",
    },
    {
      name: "Electronics Logistics Hub",
      location: "Stuttgart, Germany",
      type: "SMT, Sensors & Controllers",
      utilization: 74,
      skus: "7,800 SKUs",
      status: "Optimal",
    },
    {
      name: "West Industrial Center",
      location: "Houston, TX, USA",
      type: "Hydraulics & Seals",
      utilization: 62,
      skus: "1,950 SKUs",
      status: "Optimal",
    },
    {
      name: "Hazmat / Chem Depot",
      location: "Rotterdam, Netherlands",
      type: "Lubricants & Adhesives",
      utilization: 45,
      skus: "420 Barrels",
      status: "Available",
    },
  ];

  const recentAlerts = [
    {
      id: "alt-1",
      severity: "error",
      title: "Critical Low Stock on Aerospace Grade 5 Titanium",
      desc: "On-hand stock is down to 70 units (safety threshold is 250 units). Expedited PO requested.",
      module: "Inventory",
      time: "15 mins ago",
    },
    {
      id: "alt-2",
      severity: "warning",
      title: "Toray Carbon Fiber PO Held at Customs",
      desc: "Customs declaration review delayed at Port of Long Beach. Expected delay: 4 days.",
      module: "Procurement",
      time: "1 hour ago",
    },
    {
      id: "alt-3",
      severity: "info",
      title: "Work Order WO-2024-5511 Passed Final QC",
      desc: "1,200 Servo Motors packaged and transferred to Outbound Staging Area.",
      module: "Work Orders",
      time: "3 hours ago",
    },
    {
      id: "alt-4",
      severity: "error",
      title: "Overdue Invoice: Vanguard Industrial ($237,600)",
      desc: "Payment due date expired on Nov 25. Automated reminder dispatched to accounts payable.",
      module: "Sales / Billing",
      time: "5 hours ago",
    },
  ];

  return (
    <div>
      <PageMeta
        title="ERP Enterprise Command Center | TailAdmin"
        description="Unified Enterprise Resource Planning management for inventory, procurement, work orders, BOM, and sales invoicing."
      />

      <PageBreadcrumb pageTitle="ERP Enterprise Command Center" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 ERP Enterprise KPIs */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* KPI 1 */}
        <Link
          to="/erp/inventory"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 group-hover:scale-105 transition-transform dark:bg-brand-500/15 dark:text-brand-400">
              <BoxIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Inventory Valuation
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $1,482,902
              </h4>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>16 Master Categories</span>
            <span className="font-semibold text-brand-600 dark:text-brand-400">
              View Inventory →
            </span>
          </div>
        </Link>

        {/* KPI 2 */}
        <Link
          to="/erp/procurement"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:scale-105 transition-transform dark:bg-blue-500/15 dark:text-blue-400">
              <TruckDeliveryIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Active Procurement POs
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $1,388,460
              </h4>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>12 Global Suppliers</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              View POs →
            </span>
          </div>
        </Link>

        {/* KPI 3 */}
        <Link
          to="/erp/work-orders"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:scale-105 transition-transform dark:bg-purple-500/15 dark:text-purple-400">
              <LayerIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Manufacturing Work Orders
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                12 Live Orders
              </h4>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>9,150 Units Target</span>
            <span className="font-semibold text-purple-600 dark:text-purple-400">
              View Floor BOM →
            </span>
          </div>
        </Link>

        {/* KPI 4 */}
        <Link
          to="/erp/invoices"
          className="group block rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-500/50 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/3"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 group-hover:scale-105 transition-transform dark:bg-success-500/15 dark:text-success-400">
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
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>$237.6K Overdue Alert</span>
            <span className="font-semibold text-success-600 dark:text-success-400">
              Manage Invoices →
            </span>
          </div>
        </Link>
      </div>

      {/* Main Grid: Warehouse Utilization & Live Alerts */}
      <div className="grid grid-cols-12 gap-6">
        {/* Warehouse Network Capacity */}
        <div className="col-span-12 xl:col-span-7">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
              <div>
                <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                  Global Warehouse Network Utilization
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Real-time space occupancy and bin capacity across regional
                  facilities.
                </p>
              </div>
              <Badge variant="light" color="primary">
                4 Depots Live
              </Badge>
            </div>

            <div className="mt-5 space-y-5">
              {warehouses.map((wh) => (
                <div key={wh.name} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-gray-800 dark:text-white/90">
                        {wh.name}
                      </span>
                      <span className="ms-2 text-gray-400">
                        ({wh.location} • {wh.type})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">
                        {wh.utilization}% Full
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          wh.utilization > 85
                            ? "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400"
                            : "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400"
                        }`}
                      >
                        {wh.status}
                      </span>
                    </div>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        wh.utilization > 85
                          ? "bg-error-500"
                          : wh.utilization > 70
                            ? "bg-brand-500"
                            : "bg-success-500"
                      }`}
                      style={{ width: `${wh.utilization}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Automated stock rebalance scheduled for Sunday 02:00 AM UTC.
              </span>
              <Link
                to="/erp/inventory"
                className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                Inspect Bin Locations →
              </Link>
            </div>
          </div>
        </div>

        {/* Live ERP Supply Chain Alerts Feed */}
        <div className="col-span-12 xl:col-span-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <AlertIcon className="size-5 text-warning-500" />
                <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                  Critical Supply Chain Alerts
                </h3>
              </div>
              <Badge variant="solid" color="error" size="sm">
                4 Active
              </Badge>
            </div>

            <div className="mt-4 divide-y divide-gray-100 dark:divide-gray-800">
              {recentAlerts.map((alt) => (
                <div key={alt.id} className="py-3.5 first:pt-1 last:pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <Badge
                      variant="light"
                      size="sm"
                      color={
                        alt.severity === "error"
                          ? "error"
                          : alt.severity === "warning"
                            ? "warning"
                            : "info"
                      }
                    >
                      {alt.module}
                    </Badge>
                    <span className="text-[11px] text-gray-400">{alt.time}</span>
                  </div>
                  <h4 className="mt-1.5 text-xs font-semibold text-gray-800 dark:text-white/90">
                    {alt.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
                    {alt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
