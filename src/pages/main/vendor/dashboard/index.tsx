import { useMemo, useState } from "react";
import { Link } from "react-router";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { PageMeta } from "@/components/shared/page-meta";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Badge } from "@/components/ui/badge";
import { ReactSelect } from "@/components/ui/react-select";
import { useTheme } from "@/contexts";
import { dummyVendorOrdersData, dummyVendorsData } from "@/pages/main/erp/vendors/data";
import type { VendorOrderStatus } from "@/pages/main/erp/vendors/types";

// ─── Status label / badge helper ────────────────────────────────────────────
const statusLabel: Record<VendorOrderStatus, string> = {
  draft: "Draft",
  assigned: "Assigned",
  in_production: "Assigned",
  quality_inspection: "QA Check",
  dispatched: "Dispatched",
  delivered: "Received After Manufacture",
};

const badgeVariant: Record<VendorOrderStatus, "ghost" | "light" | "solid"> = {
  draft: "light",
  assigned: "solid",
  in_production: "solid",
  quality_inspection: "ghost",
  dispatched: "solid",
  delivered: "solid",
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function VendorDashboardPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const orders = dummyVendorOrdersData;
  const vendors = dummyVendorsData;
  const [selectedMonth, setSelectedMonth] = useState<string>("All");

  const monthOptions = useMemo(() => {
    const uniqueMonths = Array.from(new Set(orders.map((o) => o.month)));
    return [
      { value: "All", label: "All Months" },
      ...uniqueMonths.map((m) => ({ value: m, label: m })),
    ];
  }, [orders]);

  // ── Aggregate KPIs ──────────────────────────────────────────────────────
  const kpis = useMemo(() => {
    const totalOrders = orders.length;
    const assigned = orders.filter((o) => o.assignedVendorId && o.status !== "draft").length;
    const unassigned = orders.filter((o) => !o.assignedVendorId || o.status === "draft").length;
    const delivered = orders.filter((o) => o.status === "delivered").length;
    const totalValue = orders.reduce((s, o) => s + (o.totalAmount ?? 0), 0);
    const totalGiven = orders.reduce((s, o) => s + o.givenQuantity, 0);
    const totalCompleted = orders.reduce((s, o) => s + (o.completedQuantity ?? 0), 0);
    const totalRejected = orders.reduce((s, o) => s + (o.rejectedQuantity ?? 0), 0);
    const yieldRate = totalGiven > 0 ? ((totalCompleted / totalGiven) * 100).toFixed(1) : "0.0";
    const activeVendors = vendors.filter((v) => v.status === "active").length;
    return {
      totalOrders,
      assigned,
      unassigned,
      delivered,
      totalValue,
      totalGiven,
      totalCompleted,
      totalRejected,
      yieldRate,
      activeVendors,
    };
  }, [orders, vendors]);

  // ── Per-vendor summary ────────────────────────────────────────────────────
  const vendorSummary = useMemo(() => {
    return vendors
      .map((v) => {
        const vOrders = orders.filter((o) => o.assignedVendorId === v.id);
        const totalQty = vOrders.reduce((s, o) => s + o.givenQuantity, 0);
        const completedQty = vOrders.reduce((s, o) => s + (o.completedQuantity ?? 0), 0);
        const rejectedQty = vOrders.reduce((s, o) => s + (o.rejectedQuantity ?? 0), 0);
        const totalAmt = vOrders.reduce((s, o) => s + (o.totalAmount ?? 0), 0);
        return {
          vendor: v,
          orderCount: vOrders.length,
          totalQty,
          completedQty,
          rejectedQty,
          totalAmt,
        };
      })
      .sort((a, b) => b.totalAmt - a.totalAmt);
  }, [orders, vendors]);

  // ── Recent 5 orders ───────────────────────────────────────────────────────
  const recentOrders = useMemo(() => [...orders].slice(0, 5), [orders]);

  // ── Status breakdown (filtered by selected month for Orders by Status) ────
  const statusBreakdown = useMemo(() => {
    const counts: Partial<Record<VendorOrderStatus, number>> = {};
    orders.forEach((o) => {
      counts[o.status] = (counts[o.status] ?? 0) + 1;
    });
    return (Object.entries(counts) as [VendorOrderStatus, number][])
      .map(([status, count]) => ({ status, count }))
      .sort((a, b) => b.count - a.count);
  }, [orders]);

  const monthOrders = useMemo(
    () => (selectedMonth === "All" ? orders : orders.filter((o) => o.month === selectedMonth)),
    [orders, selectedMonth]
  );

  const monthStatusBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    monthOrders.forEach((o) => {
      const label = statusLabel[o.status] ?? o.status;
      counts[label] = (counts[label] ?? 0) + 1;
    });
    return Object.entries(counts)
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }, [monthOrders]);

  // ── Charts Config (Vendor Quantities Bar + Status Donut) ──────────────────
  const barChartOptions: ApexOptions = useMemo(
    () => ({
      colors: ["#465FFF", "#12B76A"],
      chart: {
        fontFamily: "Outfit, sans-serif",
        type: "bar",
        height: 290,
        toolbar: { show: false },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "45%",
          borderRadius: 6,
          borderRadiusApplication: "end",
        },
      },
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: {
        categories: vendorSummary.map((v) =>
          v.vendor.name.length > 16
            ? `${v.vendor.name.slice(0, 16)}…`
            : v.vendor.name
        ),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: {
            colors: isDark ? "#94A3B8" : "#64748B",
            fontSize: "11px",
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: isDark ? "#94A3B8" : "#64748B",
            fontSize: "11px",
          },
        },
      },
      grid: {
        borderColor: isDark ? "rgba(255,255,255,0.06)" : "#F1F5F9",
        strokeDashArray: 4,
      },
      legend: {
        position: "top",
        horizontalAlign: "left",
        labels: { colors: isDark ? "#CBD5E1" : "#334155" },
      },
      tooltip: {
        theme: isDark ? "dark" : "light",
      },
    }),
    [vendorSummary, isDark]
  );

  const barChartSeries = useMemo(
    () => [
      { name: "Given Qty", data: vendorSummary.map((v) => v.totalQty) },
      { name: "Completed Qty", data: vendorSummary.map((v) => v.completedQty) },
    ],
    [vendorSummary]
  );

  const donutChartOptions: ApexOptions = useMemo(
    () => ({
      colors: ["#465FFF", "#12B76A", "#F79009", "#0BA5EC", "#98A2B3", "#7A5AF8"],
      chart: {
        fontFamily: "Outfit, sans-serif",
        type: "donut",
        height: 290,
      },
      labels: monthStatusBreakdown.map((s) => s.label),
      legend: {
        position: "bottom",
        labels: { colors: isDark ? "#CBD5E1" : "#334155" },
      },
      dataLabels: { enabled: true },
      plotOptions: {
        pie: {
          donut: {
            size: "62%",
            labels: {
              show: true,
              total: {
                show: true,
                label: selectedMonth === "All" ? "Orders" : selectedMonth,
                color: isDark ? "#94A3B8" : "#64748B",
                formatter: () => String(monthOrders.length),
              },
            },
          },
        },
      },
      stroke: {
        colors: [isDark ? "#1E293B" : "#FFFFFF"],
      },
      tooltip: {
        theme: isDark ? "dark" : "light",
      },
    }),
    [monthStatusBreakdown, isDark, monthOrders.length, selectedMonth]
  );

  const donutChartSeries = useMemo(
    () => monthStatusBreakdown.map((s) => s.count),
    [monthStatusBreakdown]
  );

  return (
    <>
      <PageMeta
        title="Vendor Dashboard — Vendor Management"
        description="Overview of vendor orders, assignments, and performance"
      />
      <PageBreadcrumb pageTitle="Vendor Dashboard" />

      {/* ── Top KPI Cards ── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 mb-6">
        {[
          { label: "Total Orders", value: kpis.totalOrders, color: "text-primary", bg: "bg-primary/10" },
          { label: "Assigned", value: kpis.assigned, color: "text-success", bg: "bg-success/10" },
          { label: "Unassigned", value: kpis.unassigned, color: "text-warning", bg: "bg-warning/10" },
          { label: "Received After Manufacture", value: kpis.delivered, color: "text-success", bg: "bg-success/10" },
          { label: "Active Vendors", value: kpis.activeVendors, color: "text-primary", bg: "bg-primary/10" },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-stroke bg-white p-4 shadow-theme-xs dark:border-dark-3 dark:bg-dark-2"
          >
            <div className={`mb-2 inline-flex size-9 items-center justify-center rounded-lg ${k.bg}`}>
              <span className={`text-lg font-bold ${k.color}`}>{k.value}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{k.label}</p>
          </div>
        ))}
      </div>

      {/* ── Quantity + Value Summary ── */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-6">
        {[
          { label: "Total Given Qty", value: kpis.totalGiven.toLocaleString("en-IN"), sub: "Parts ordered" },
          {
            label: "Completed Qty",
            value: kpis.totalCompleted.toLocaleString("en-IN"),
            sub: `Yield rate ${kpis.yieldRate}%`,
            color: "text-success",
          },
          {
            label: "Rejected Qty",
            value: kpis.totalRejected.toLocaleString("en-IN"),
            sub: "Defect / QC fail",
            color: "text-error",
          },
          {
            label: "Total Order Value",
            value: `₹${kpis.totalValue.toLocaleString("en-IN")}`,
            sub: "All orders combined",
            color: "text-primary",
          },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-stroke bg-white p-5 shadow-theme-xs dark:border-dark-3 dark:bg-dark-2"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{k.label}</p>
            <p className={`text-2xl font-bold ${k.color ?? "text-gray-800 dark:text-white"}`}>{k.value}</p>
            <p className="mt-1 text-[11px] text-gray-400">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Analytics Graphs (Vendor Qty + Order Status) ── */}
      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-theme-xs dark:border-white/5 dark:bg-white/3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white/90">
                Vendor Production Quantity (Given vs Completed)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Comparison of assigned vs completed parts across vendors
              </p>
            </div>
          </div>
          <ReactApexChart
            options={barChartOptions}
            series={barChartSeries}
            type="bar"
            height={290}
          />
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-theme-xs dark:border-white/5 dark:bg-white/3">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white/90">
                Orders by Status
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {selectedMonth === "All" ? "All months combined" : `Orders for ${selectedMonth}`}
              </p>
            </div>
            <div className="w-36">
              <ReactSelect
                value={{
                  value: selectedMonth,
                  label: selectedMonth === "All" ? "All Months" : selectedMonth,
                }}
                options={monthOptions}
                onChange={(opt) => {
                  if (opt) setSelectedMonth(opt.value);
                }}
                isSearchable={false}
              />
            </div>
          </div>
          {monthOrders.length === 0 ? (
            <div className="flex h-[290px] items-center justify-center text-xs text-gray-400">
              No orders for {selectedMonth}.
            </div>
          ) : (
            <ReactApexChart
              options={donutChartOptions}
              series={donutChartSeries}
              type="donut"
              height={290}
            />
          )}
        </div>
      </div>

      {/* ── Status Breakdown + Recent Orders ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-6">
        {/* Status breakdown */}
        <div className="rounded-xl border border-stroke bg-white p-5 shadow-theme-xs dark:border-dark-3 dark:bg-dark-2">
          <h3 className="mb-4 text-sm font-semibold text-gray-800 dark:text-white">Order Status Breakdown</h3>
          <div className="space-y-3">
            {statusBreakdown.map(({ status, count }) => {
              const pct = kpis.totalOrders > 0 ? Math.round((count / kpis.totalOrders) * 100) : 0;
              return (
                <div key={status}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700 dark:text-gray-200">
                      {statusLabel[status] ?? status}
                    </span>
                    <span className="text-gray-500">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-dark-3">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent orders */}
        <div className="lg:col-span-2 rounded-xl border border-stroke bg-white p-5 shadow-theme-xs dark:border-dark-3 dark:bg-dark-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Recent Orders</h3>
            <Link to="/vendor/assign-order" className="text-xs font-medium text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-stroke dark:border-dark-3 text-left text-gray-400">
                  <th className="pb-2 font-medium">PO #</th>
                  <th className="pb-2 font-medium">Product</th>
                  <th className="pb-2 font-medium">Qty</th>
                  <th className="pb-2 font-medium">Vendor</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke dark:divide-dark-3">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/50 dark:hover:bg-dark-3/30">
                    <td className="py-2 font-mono text-primary font-semibold">{o.poNumber}</td>
                    <td className="py-2 max-w-[150px]">
                      <p className="font-medium text-gray-800 dark:text-white truncate">{o.productName}</p>
                      <p className="text-gray-400 truncate">{o.productSku}</p>
                    </td>
                    <td className="py-2 font-semibold text-gray-700 dark:text-gray-200">{o.givenQuantity}</td>
                    <td className="py-2 max-w-[120px]">
                      {o.assignedVendorName ? (
                        <span className="text-gray-600 dark:text-gray-300 truncate block">
                          {o.assignedVendorName}
                        </span>
                      ) : (
                        <span className="text-warning font-medium">Unassigned</span>
                      )}
                    </td>
                    <td className="py-2">
                      <Badge size="sm" variant={badgeVariant[o.status] ?? "light"}>
                        {statusLabel[o.status] ?? o.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Vendor Performance Table ── */}
      <div className="rounded-xl border border-stroke bg-white shadow-theme-xs dark:border-dark-3 dark:bg-dark-2">
        <div className="flex items-center justify-between border-b border-stroke px-5 py-4 dark:border-dark-3">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Vendor Performance Summary</h3>
          <Link to="/vendor/vendor-list" className="text-xs font-medium text-primary hover:underline">
            Manage Vendors →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stroke text-left text-xs font-semibold uppercase text-gray-500 dark:border-dark-3 dark:text-gray-400">
                {[
                  "Vendor",
                  "Orders",
                  "Given Qty",
                  "Completed",
                  "Rejected",
                  "Yield %",
                  "Total Value",
                  "Rating",
                  "Status",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vendorSummary.map(
                ({ vendor: v, orderCount, totalQty, completedQty, rejectedQty, totalAmt }, idx) => {
                  const yield_ = totalQty > 0 ? ((completedQty / totalQty) * 100).toFixed(1) : "—";
                  return (
                    <tr
                      key={v.id}
                      className={`border-b border-stroke last:border-0 dark:border-dark-3 ${
                        idx % 2 === 0 ? "bg-white dark:bg-dark-2" : "bg-gray-50/50 dark:bg-dark-3/30"
                      }`}
                    >
                      {/* Vendor */}
                      <td className="px-4 py-3 min-w-[180px]">
                        <p className="font-semibold text-gray-800 dark:text-white text-xs">{v.name}</p>
                        <p className="text-[10px] text-gray-400">{v.code}</p>
                      </td>
                      {/* Orders */}
                      <td className="px-4 py-3 text-center font-bold text-primary">{orderCount}</td>
                      {/* Given Qty */}
                      <td className="px-4 py-3 text-center font-mono text-xs text-gray-700 dark:text-gray-200">
                        {totalQty.toLocaleString("en-IN")}
                      </td>
                      {/* Completed */}
                      <td className="px-4 py-3 text-center font-mono text-xs font-bold text-success">
                        {completedQty.toLocaleString("en-IN")}
                      </td>
                      {/* Rejected */}
                      <td className="px-4 py-3 text-center font-mono text-xs font-bold text-error">
                        {rejectedQty}
                      </td>
                      {/* Yield */}
                      <td className="px-4 py-3 text-center text-xs font-semibold">
                        <span
                          className={
                            Number(yield_) >= 90
                              ? "text-success"
                              : Number(yield_) >= 75
                                ? "text-warning"
                                : "text-error"
                          }
                        >
                          {yield_}
                          {typeof yield_ === "string" && yield_ !== "—" ? "%" : ""}
                        </span>
                      </td>
                      {/* Total Value */}
                      <td className="px-4 py-3 text-xs whitespace-nowrap font-semibold text-gray-800 dark:text-white">
                        ₹{totalAmt.toLocaleString("en-IN")}
                      </td>
                      {/* Rating */}
                      <td className="px-4 py-3 text-center text-xs font-semibold text-amber-500">
                        ★ {v.rating.toFixed(1)}
                      </td>
                      {/* Status */}
                      <td className="px-4 py-3">
                        <Badge
                          size="sm"
                          variant={v.status === "active" ? "solid" : v.status === "under_review" ? "ghost" : "light"}
                        >
                          {v.status === "active" ? "Active" : v.status === "under_review" ? "Review" : "Inactive"}
                        </Badge>
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Quick Links ── */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Role Manager", path: "/vendor/roles", desc: "Manage admin, manager & customer roles" },
          { label: "Product Orders", path: "/vendor/product-orders", desc: "View all orders across years" },
          { label: "Vendor List", path: "/vendor/vendor-list", desc: "CRUD for all registered vendors" },
          { label: "Assign Orders", path: "/vendor/assign-order", desc: "Assign & track order delivery" },
        ].map((q) => (
          <Link
            key={q.path}
            to={q.path}
            className="flex flex-col gap-1 rounded-xl border border-stroke bg-white p-4 shadow-theme-xs transition hover:border-primary hover:shadow-md dark:border-dark-3 dark:bg-dark-2"
          >
            <p className="text-sm font-semibold text-gray-800 dark:text-white">{q.label}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{q.desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
