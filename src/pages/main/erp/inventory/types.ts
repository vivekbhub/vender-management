export type InventoryHealthStatus =
  | "in_stock"
  | "low_stock"
  | "critical_stock"
  | "surplus";

export interface ErpInventoryItem {
  id: string;
  sku: string;
  itemName: string;
  category: string;
  warehouse: string;
  binLocation: string;
  onHandQty: number;
  reservedQty: number;
  availableQty: number;
  reorderPoint: number;
  unitCost: number;
  totalValuation: number;
  primarySupplier: string;
  lastStockAudit: string;
  status: InventoryHealthStatus;
}
