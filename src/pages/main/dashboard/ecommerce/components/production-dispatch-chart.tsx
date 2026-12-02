import { useTheme } from "@/contexts";
import type { ApexOptions } from "apexcharts";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";

export default function ProductionDispatchChart() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<"overview" | "workshop" | "dispatch">("overview");

  const categories = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

  const seriesData = {
    overview: [
      {
        name: "Workshop In-House Production",
        data: [3200, 4100, 3900, 5200, 6100, 7400],
      },
      {
        name: "Outbound Dispatched Shipments",
        data: [2800, 3700, 3600, 4800, 5700, 6900],
      },
      {
        name: "Subcontracted Deliveries",
        data: [1200, 1500, 1800, 2100, 2400, 2800],
      },
    ],
    workshop: [
      {
        name: "Workshop In-House Production",
        data: [3200, 4100, 3900, 5200, 6100, 7400],
      },
    ],
    dispatch: [
      {
        name: "Outbound Dispatched Shipments",
        data: [2800, 3700, 3600, 4800, 5700, 6900],
      },
    ],
  };

  const chartColors =
    activeTab === "overview"
      ? ["#465FFF", "#10B981", "#F59E0B"]
      : activeTab === "workshop"
        ? ["#465FFF"]
        : ["#10B981"];

  const options: ApexOptions = {
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 310,
      type: "area",
      toolbar: { show: false },
    },
    colors: chartColors,
    stroke: {
      curve: "smooth",
      width: 2.5,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.35,
        opacityTo: 0.05,
        stops: [0, 90, 100],
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#64748B",
          fontFamily: "Outfit, sans-serif",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#64748B",
          fontFamily: "Outfit, sans-serif",
        },
        formatter: (val) => `${(val / 1000).toFixed(1)}k pcs`,
      },
    },
    grid: {
      borderColor: theme === "dark" ? "#1E2640" : "#F1F5F9",
      strokeDashArray: 4,
    },
    tooltip: {
      theme: theme === "dark" ? "dark" : "light",
      y: {
        formatter: (val) => `${val?.toLocaleString() ?? 0} Units`,
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit, sans-serif",
      labels: {
        colors: theme === "dark" ? "#CBD5E1" : "#334155",
      },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
        <div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
            Manufacturing Output & Dispatch Flow
          </h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Monthly volume correlation between shop floor machining, subcontracting, and outbound consignments.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "overview"
                ? "bg-white text-gray-800 shadow-xs dark:bg-gray-700 dark:text-white"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            All Channels
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("workshop")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "workshop"
                ? "bg-white text-gray-800 shadow-xs dark:bg-gray-700 dark:text-white"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            In-House Only
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("dispatch")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "dispatch"
                ? "bg-white text-gray-800 shadow-xs dark:bg-gray-700 dark:text-white"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            Dispatched Shipments
          </button>
        </div>
      </div>

      <div className="mt-4">
        <ReactApexChart
          options={options}
          series={seriesData[activeTab]}
          type="area"
          height={310}
        />
      </div>
    </div>
  );
}
