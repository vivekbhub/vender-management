export type OrderDispatchStatus =
  | "pending_pack"
  | "packing_in_progress"
  | "ready_for_dispatch"
  | "dispatched"
  | "delivered";

export interface PackageDetail {
  packageType: string;
  cartonCount: number;
  unitsPerCarton: number;
  totalCartons: number;
  grossWeightKg: number;
  netWeightKg: number;
  dimensionsCm: string;
  packingSlipId: string;
  barcode: string;
  packagingMaterial: string;
  qcInspector: string;
  sealNumber: string;
  qcVerified: boolean;
  boxLabels: string[];
}

export interface ProductionOrder {
  id: string;
  poNumber: string;
  clientName: string;
  clientCompany: string;
  clientCountry: string;
  destinationHub: string;
  productSku: string;
  productName: string;
  productionSource: "Workshop (In-House)" | "Outsourced (Vendor)";
  sourceFacility: string;
  orderQuantity: number;
  packedQuantity: number;
  orderDate: string;
  targetDispatchDate: string;
  actualDispatchDate?: string;
  carrier: string;
  trackingNumber: string;
  shippingMethod: string;
  dispatchDock: string;
  status: OrderDispatchStatus;
  packDetail: PackageDetail;
  notes?: string;
}
