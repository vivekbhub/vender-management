export type VendorTier =
  | "Tier 1 Strategic"
  | "Tier 2 Approved"
  | "Spot Supplier";

export type VendorStatus = "active" | "under_review" | "inactive";

export interface VendorContact {
  name: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  gstNumber: string; // GST / GSTIN identification
  panNumber: string;
}

export interface ErpVendor {
  id: string;
  name: string;
  code: string;
  category: string;
  tier: VendorTier;
  rating: number;
  gstNumber: string; // Primary GST / GSTIN identification
  taxId: string;
  paymentTerms: string;
  status: VendorStatus;
  contact: VendorContact;
  cncSpecialization: string; // e.g. "5-Axis Milling, Wire EDM & High-Speed Turning"
  machineCapacity: string; // e.g. "14 CNC Centers (DMG Mori, Mazak, Makino)"
  onTimeDeliveryRate: number;
  qualityComplianceRate: number;
  contractStartDate: string;
}

export type OrderPriority = "Critical" | "High" | "Standard";

export type VendorOrderStatus =
  | "draft"
  | "assigned"
  | "in_production"
  | "quality_inspection"
  | "dispatched"
  | "delivered";

export interface OrderRevision {
  revNumber: string;
  revDate: string;
  changeReason: string;
  changedBy: string;
  previousAmount: number;
  newAmount: number;
  approvalStatus: "Approved" | "Pending Approval" | "Draft";
  drawingRef: string;
}

export interface VendorOrder {
  id: string;
  poNumber: string;
  currentRevision: string;
  productName: string; // CNC machined component
  productSku: string;
  category: string;
  cncMaterial: string; // e.g. "Alloy Steel 4140", "Titanium Ti-6Al-4V", "SS316L", "Al 7075-T6"
  machineRequired: string; // e.g. "5-Axis DMG Mori CNC", "Haas VF-4 VMC", "Mazak CNC Lathe"

  // Given Qty vs Rejected Qty management
  givenQuantity: number; // Given / Allocated Qty
  extraQuantity?: number; // Extra / buffer / setup allowance qty
  completedQuantity: number; // Passed / Accepted Qty
  rejectedQuantity: number; // Rejected / Defect Qty
  rejectionReason?: string; // Cause of rejection
  yieldRate: number; // Yield percentage

  unitPrice: number;
  totalAmount: number;

  // Given Date & Delivery Date
  givenDate: string; // Order Given / Allotment Date (YYYY-MM-DD)
  deliveryDueDate: string; // Target Committed Delivery Date (YYYY-MM-DD)
  actualDeliveryDate?: string;

  year: number;
  month: string; // e.g. "March-2026"
  assignedVendorId: string;
  assignedVendorName: string;
  priority: OrderPriority;
  status: VendorOrderStatus;
  buyerAgent: string;
  notes: string;
  revisions: OrderRevision[];
}
