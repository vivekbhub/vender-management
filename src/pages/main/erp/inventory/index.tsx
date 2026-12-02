import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  AlertIcon,
  BoxIcon,
  CheckCircleIcon,
  DatabaseIcon,
} from "@/icons";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { ErpNavTabs } from "../nav-tabs";
import { erpInventoryData } from "./data";
import InventoryDetailPage from "./inventory-detail-page";
import InventoryTable from "./inventory-table";
import type { ErpInventoryItem, InventoryHealthStatus } from "./types";

export default function ErpInventoryPage() {
  const [inventoryList, setInventoryList] =
    useState<ErpInventoryItem[]>(erpInventoryData);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("id");

  const selectedItem = inventoryList.find((i) => i.id === selectedId);

  const handleAdjustStock = (id: string, delta: number) => {
    setInventoryList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newOnHand = Math.max(item.onHandQty + delta, 0);
          const newAvailable = Math.max(newOnHand - item.reservedQty, 0);
          const newStatus: InventoryHealthStatus =
            newAvailable <= 0
              ? "critical_stock"
              : newAvailable <= item.reorderPoint
                ? "low_stock"
                : newAvailable >= item.reorderPoint * 4
                  ? "surplus"
                  : "in_stock";

          return {
            ...item,
            onHandQty: newOnHand,
            availableQty: newAvailable,
            totalValuation: Math.round(newOnHand * item.unitCost),
            status: newStatus,
          };
        }
        return item;
      }),
    );
  };

  if (selectedItem) {
    return (
      <div>
        <PageMeta
          title={`${selectedItem.itemName} (${selectedItem.sku}) Detail | ERP Inventory | TailAdmin`}
          description={`Comprehensive warehouse bin location, stock movements ledger, and batch traceability for ${selectedItem.itemName}.`}
        />

        <PageBreadcrumb
          pageTitle={`Item Master: ${selectedItem.itemName} (${selectedItem.sku})`}
        />

        <div className="mb-6">
          <ErpNavTabs />
        </div>

        <InventoryDetailPage
          item={selectedItem}
          onBack={() => setSearchParams({})}
          onAdjustStock={handleAdjustStock}
        />
      </div>
    );
  }

  return (
    <div>
      <PageMeta
        title="Inventory & Warehouse Management | ERP System | TailAdmin"
        description="Enterprise materials resource ledger, aisle and bin tracking, inventory valuations, safety stock levels, and supply thresholds."
      />

      <PageBreadcrumb pageTitle="Inventory & Warehouse Management" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
              <DatabaseIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Total Inventory Valuation
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                $1,482,902
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            16 master material categories audited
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
                Physical Units in Warehouses
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                48,120 Units
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            32,840 available / 15,280 reserved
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
                Audit Accuracy Score
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                99.2%
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Within 0.8% variance threshold
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
              <AlertIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Low Stock Triggers
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                3 SKUs Below Safety
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Replenishment POs auto-suggested
          </p>
        </div>
      </div>

      {/* Main Inventory Table */}
      <InventoryTable
        inventoryList={inventoryList}
        onViewDetails={(item) => setSearchParams({ id: item.id })}
      />
    </div>
  );
}
