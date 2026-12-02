export type WorkshopStatus = "operational" | "maintenance" | "rush" | "idle";
export type StockLevelStatus = "adequate" | "low_stock" | "critical" | "surplus";

export interface WorkshopProduct {
  id: string;
  sku: string;
  productName: string;
  category: string;
  workshopLine: string;
  stationLead: string;
  onHandStock: number;
  minStockLevel: number;
  stockStatus: StockLevelStatus;
  wipQuantity: number;
  dailyTarget: number;
  dailyProduced: number;
  efficiencyPercent: number;
  unitTimeMinutes: number;
  priority: "urgent" | "high" | "normal";
  status: WorkshopStatus;
  lastUpdated: string;
}
