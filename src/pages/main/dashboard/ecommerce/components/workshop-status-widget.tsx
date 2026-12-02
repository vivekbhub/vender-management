import { Badge } from "@/components/ui/badge";
import { workshopProductsData } from "@/pages/main/production/workshop/data";
import { Link } from "react-router";

export default function WorkshopStatusWidget() {
  const topLines = workshopProductsData.slice(0, 4);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
        <div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
            Live Workshop Floor Cells
          </h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Real-time machine cell output yield and WIP counts.
          </p>
        </div>
        <Link
          to="/production/workshop"
          className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          Floor Status →
        </Link>
      </div>

      <div className="mt-4 space-y-4">
        {topLines.map((line) => (
          <div
            key={line.id}
            className="rounded-xl border border-gray-100 p-3.5 dark:border-gray-800 dark:bg-white/[0.01]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-semibold text-xs text-gray-800 dark:text-white/90">
                  {line.workshopLine}
                </span>
                <span className="block text-[11px] text-gray-400">
                  {line.productName} • Lead: {line.stationLead}
                </span>
              </div>
              <Badge
                variant="solid"
                size="sm"
                color={
                  line.status === "operational"
                    ? "success"
                    : line.status === "rush"
                      ? "error"
                      : "warning"
                }
              >
                {line.status === "operational"
                  ? "Running"
                  : line.status === "rush"
                    ? "Rush Line"
                    : "Maintenance"}
              </Badge>
            </div>

            <div className="mt-3">
              <div className="flex justify-between text-[11px] text-gray-500 dark:text-gray-400">
                <span>
                  Yield: {line.dailyProduced} / {line.dailyTarget} pcs
                </span>
                <span className="font-bold text-gray-700 dark:text-gray-200">
                  {line.efficiencyPercent}% Efficiency
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                <div
                  className={`h-full rounded-full ${
                    line.efficiencyPercent >= 100
                      ? "bg-success-500"
                      : line.efficiencyPercent >= 70
                        ? "bg-brand-500"
                        : "bg-warning-500"
                  }`}
                  style={{
                    width: `${Math.min(line.efficiencyPercent, 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
