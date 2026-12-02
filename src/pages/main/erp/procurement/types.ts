export type ProcurementStatus =
  | "approved"
  | "pending_approval"
  | "dispatched"
  | "customs_hold"
  | "received";

export interface ErpPurchaseOrder {
  id: string;
  poNumber: string;
  vendorName: string;
  vendorCountry: string;
  vendorTier: "Tier 1 Strategic" | "Tier 2 Approved" | "Spot Supplier";
  vendorRating: number;
  itemDescription: string;
  lineItemsCount: number;
  totalVolumeQty: number;
  totalAmount: number;
  currency: string;
  paymentTerms: string;
  orderDate: string;
  expectedDelivery: string;
  leadTimeDays: number;
  status: ProcurementStatus;
  buyerAgent: string;
}
