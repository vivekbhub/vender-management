import {
  BoxIcon,
  DatabaseIcon,
  DocIcon,
  LayerIcon,
  TruckDeliveryIcon,
  UsersIcon,
} from "@/icons";
import { cn } from "@/utils";
import { Link, useLocation } from "react-router";

export function ErpNavTabs() {
  const location = useLocation();
  const pathname = location.pathname;

  const tabs = [
    {
      label: "ERP Overview",
      path: "/erp/overview",
      icon: <DatabaseIcon className="size-5" />,
    },
    {
      label: "Inventory & Warehouse",
      path: "/erp/inventory",
      icon: <BoxIcon className="size-5" />,
      badge: 16,
    },
    {
      label: "Procurement Orders",
      path: "/erp/procurement",
      icon: <TruckDeliveryIcon className="size-5" />,
      badge: 12,
    },
    {
      label: "Vendor Management",
      path: "/erp/vendors",
      icon: <UsersIcon className="size-5" />,
      badge: 5,
    },
    {
      label: "Work Orders & BOM",
      path: "/erp/work-orders",
      icon: <LayerIcon className="size-5" />,
      badge: 12,
    },
    {
      label: "Sales & Invoicing",
      path: "/erp/invoices",
      icon: <DocIcon className="size-5" />,
      badge: 12,
    },
  ];

  return (
    <div className="mb-6 border-b border-gray-200 dark:border-gray-800">
      <nav className="no-scrollbar -mb-px flex space-x-2 overflow-x-auto sm:space-x-4">
        {tabs.map((tab) => {
          const isActive = pathname === tab.path;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "group flex items-center gap-2.5 border-b-2 px-3 py-3 text-sm font-medium whitespace-nowrap transition-colors sm:px-4",
                isActive
                  ? "border-brand-500 text-brand-500 dark:border-brand-400 dark:text-brand-400"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-300",
              )}
            >
              <span
                className={cn(
                  "transition-colors",
                  isActive
                    ? "text-brand-500 dark:text-brand-400"
                    : "text-gray-400 group-hover:text-gray-500 dark:text-gray-500 dark:group-hover:text-gray-400",
                )}
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
              {typeof tab.badge === "number" && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold",
                    isActive
                      ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
