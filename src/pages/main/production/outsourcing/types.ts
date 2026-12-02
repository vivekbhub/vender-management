export type OutsourcedStatus =
  | "in_production"
  | "quality_audit"
  | "ready_for_dispatch"
  | "delayed"
  | "completed";

export interface OutsourcedProduct {
  id: string;
  sku: string;
  productName: string;
  category: string;
  vendorName: string;
  vendorLocation: string;
  poNumber: string;
  subcontractPO: string;
  batchNumber: string;
  orderedQty: number;
  receivedQty: number;
  unitCost: string;
  totalValue: string;
  currentStage: string;
  progressPercent: number;
  orderDate: string;
  targetDate: string;
  status: OutsourcedStatus;
  qualityPassRate: number;
}
