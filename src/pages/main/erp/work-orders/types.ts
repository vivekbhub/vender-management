export type WorkOrderStatus =
  | "scheduled"
  | "in_production"
  | "quality_inspection"
  | "completed"
  | "on_hold";

export interface ErpWorkOrder {
  id: string;
  workOrderNumber: string;
  bomCode: string;
  productName: string;
  category: string;
  targetQuantity: number;
  completedQuantity: number;
  scrapQuantity: number;
  assignedCell: string;
  shift: "Morning (06:00 - 14:30)" | "Swing (14:30 - 23:00)" | "Night (23:00 - 06:00)";
  supervisor: string;
  materialReadinessPercent: number;
  startDate: string;
  dueDate: string;
  estimatedLaborHours: number;
  actualLaborHours: number;
  status: WorkOrderStatus;
}
