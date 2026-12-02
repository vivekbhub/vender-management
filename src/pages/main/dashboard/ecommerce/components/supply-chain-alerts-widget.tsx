import { Badge } from "@/components/ui/badge";
import { AlertIcon } from "@/icons";
import { Link } from "react-router";

export default function SupplyChainAlertsWidget() {
  const alerts = [
    {
      id: "alert-1",
      title: "Titanium Round Bar Below Critical Safety Stock",
      detail: "Stock at 70 units vs 250 min threshold at Central Depot Alpha.",
      type: "Inventory Risk",
      link: "/erp/inventory",
      color: "error" as const,
    },
    {
      id: "alert-2",
      title: "Toray Carbon Fiber Consignment Held at Customs",
      detail: "Customs declaration review delayed at Port of Long Beach.",
      type: "Customs Hold",
      link: "/erp/procurement",
      color: "warning" as const,
    },
    {
      id: "alert-3",
      title: "Stuttgart Forged Flange (SC-PO-8840) Subcontract Delayed",
      detail: "Heat treatment cycle delayed by 6 days. Target updated to Dec 14.",
      type: "Subcontract Delay",
      link: "/production/outsourcing",
      color: "error" as const,
    },
    {
      id: "alert-4",
      title: "Overdue Corporate Invoice: Vanguard Industrial ($237,600)",
      detail: "Payment Net 30 terms expired on Nov 25. Collections notice issued.",
      type: "Accounts Receivable",
      link: "/erp/invoices",
      color: "warning" as const,
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <AlertIcon className="size-5 text-warning-500" />
          <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
            Critical Operations & Risk Alerts
          </h3>
        </div>
        <Badge variant="solid" size="sm" color="error">
          4 Action Required
        </Badge>
      </div>

      <div className="mt-4 divide-y divide-gray-100 dark:divide-gray-800">
        {alerts.map((alt) => (
          <div key={alt.id} className="py-3.5 first:pt-1 last:pb-1">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="light" size="sm" color={alt.color}>
                {alt.type}
              </Badge>
              <Link
                to={alt.link}
                className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                Inspect →
              </Link>
            </div>
            <h4 className="mt-2 text-xs font-semibold text-gray-800 dark:text-white/90">
              {alt.title}
            </h4>
            <p className="mt-1 text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
              {alt.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
