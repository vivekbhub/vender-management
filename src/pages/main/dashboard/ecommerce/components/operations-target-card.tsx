import { useTheme } from "@/contexts";
import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";

export default function OperationsTargetCard() {
  const { theme } = useTheme();

  const series = [84.2];

  const options: ApexOptions = {
    colors: ["#465FFF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 240,
      sparkline: { enabled: true },
    },
    plotOptions: {
      radialBar: {
        startAngle: -105,
        endAngle: 105,
        hollow: {
          size: "72%",
        },
        track: {
          background: theme === "dark" ? "#1E2640" : "#F1F5F9",
          strokeWidth: "100%",
        },
        dataLabels: {
          name: {
            show: true,
            fontSize: "12px",
            fontFamily: "Outfit, sans-serif",
            color: theme === "dark" ? "#94A3B8" : "#64748B",
            offsetY: -8,
          },
          value: {
            offsetY: 2,
            fontSize: "26px",
            fontWeight: "700",
            fontFamily: "Outfit, sans-serif",
            color: theme === "dark" ? "#FFFFFF" : "#1E293B",
            formatter: (val) => `${val}%`,
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#10B981"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    labels: ["Shift Target Yield"],
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div>
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
            Monthly Operations Target
          </h3>
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            Target: 10,000 Units
          </span>
        </div>

        <div className="my-2 flex justify-center">
          <ReactApexChart
            options={options}
            series={series}
            type="radialBar"
            height={220}
          />
        </div>
      </div>

      <div className="space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">
            Total Produced & Dispatched:
          </span>
          <span className="font-bold text-gray-800 dark:text-white/90">
            8,420 / 10,000 pcs
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">
            Quality Acceptance Rate:
          </span>
          <span className="font-semibold text-success-600 dark:text-success-400">
            98.8% Passed
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">
            On-Time Carrier Dispatch:
          </span>
          <span className="font-semibold text-brand-600 dark:text-brand-400">
            99.1% Compliance
          </span>
        </div>
      </div>
    </div>
  );
}
