import { PageMeta } from "@/components/shared/page-meta";
import {
  BoxIcon,
  DatabaseIcon,
  DocIcon,
  LayerIcon,
  TruckDeliveryIcon,
  UsersIcon,
} from "@/icons";
import { Link } from "react-router";
import CncVendorExecutionWidget from "./components/cnc-vendor-execution-widget";
import ExecutiveMetrics from "./components/executive-metrics";
import LiveOrdersWidget from "./components/live-orders-widget";
import OperationsTargetCard from "./components/operations-target-card";
import ProductionDispatchChart from "./components/production-dispatch-chart";
import SupplyChainAlertsWidget from "./components/supply-chain-alerts-widget";
import WorkshopStatusWidget from "./components/workshop-status-widget";

export default function EcommercePage() {
  const quickLinks = [
    {
      label: "Outsourced Production",
      path: "/production/outsourcing",
      icon: <TruckDeliveryIcon className="size-4" />,
    },
    {
      label: "Vendor Management",
      path: "/erp/vendors",
      icon: <UsersIcon className="size-4" />,
    },
    {
      label: "Workshop Products",
      path: "/production/workshop",
      icon: <BoxIcon className="size-4" />,
    },
    {
      label: "Orders & Pack Detailing",
      path: "/production/orders",
      icon: <TruckDeliveryIcon className="size-4" />,
    },
    {
      label: "Inventory & Warehouse",
      path: "/erp/inventory",
      icon: <DatabaseIcon className="size-4" />,
    },
    {
      label: "Work Orders & BOM",
      path: "/erp/work-orders",
      icon: <LayerIcon className="size-4" />,
    },
    {
      label: "Sales & Invoicing",
      path: "/erp/invoices",
      icon: <DocIcon className="size-4" />,
    },
  ];

  return (
    <>
      <PageMeta
        title="Admin Panel Dashboard | Operations & ERP Command Center"
        description="Comprehensive enterprise operations command center integrating shop floor workshop yield, outsourced contracts, order dispatch manifests, inventory valuations, and corporate invoicing."
      />

      <div className="space-y-6">
        {/* Welcome & Module Jump Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-title-lg font-bold text-gray-800 dark:text-white/90">
              Operations & ERP Command Center
            </h2>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Live enterprise data synchronized across manufacturing cells, global depots, and customer dispatch.
            </p>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {quickLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 whitespace-nowrap transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-gray-800 dark:bg-white/3 dark:text-gray-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                <span className="text-brand-500 dark:text-brand-400">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* 1. Executive Top Metrics */}
        <ExecutiveMetrics />

        {/* 2. Production Flow & Target Radial */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 xl:col-span-8">
            <ProductionDispatchChart />
          </div>

          <div className="col-span-12 xl:col-span-4">
            <OperationsTargetCard />
          </div>
        </div>

        {/* 3. CNC Part Manufacturing & Vendor Execution Widget */}
        <CncVendorExecutionWidget />

        {/* 4. Live Orders & Workshop Lines */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 xl:col-span-8 space-y-6">
            <LiveOrdersWidget />
          </div>

          <div className="col-span-12 xl:col-span-4 space-y-6">
            <WorkshopStatusWidget />
            <SupplyChainAlertsWidget />
          </div>
        </div>
      </div>
    </>
  );
}
