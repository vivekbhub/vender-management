export type InvoicePaymentStatus =
  | "paid"
  | "pending"
  | "overdue"
  | "processing";

export interface InvoiceItem {
  description: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface ErpSalesInvoice {
  id: string;
  invoiceNumber: string;
  poReference: string;
  clientName: string;
  clientTaxId: string;
  clientCountry: string;
  destinationAddress: string;
  invoiceDate: string;
  dueDate: string;
  paymentTerms: string;
  subtotal: number;
  taxAmount: number;
  shippingFee: number;
  totalAmount: number;
  currency: string;
  paymentStatus: InvoicePaymentStatus;
  items: InvoiceItem[];
}
