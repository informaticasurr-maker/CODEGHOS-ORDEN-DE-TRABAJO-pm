export type OrderStatus = 
  | 'presupuesto_pendiente'
  | 'en_revision'
  | 'en_reparacion'
  | 'listo_retiro'
  | 'entregado';

export interface ChecklistItem {
  id: string;
  name: string;
  status: 'ok' | 'fail' | 'unverified';
}

export interface WorkOrder {
  id: string; // e.g. OT-2026-1001
  date: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerDni: string;
  customerAddress: string;
  deviceModel: string;
  deviceCategory: 'Smartphone' | 'Notebook' | 'Tablet' | 'Consola' | 'PC Escritorio' | 'Otro';
  serialImei: string;
  pinPassword?: string;
  accessories: string;
  issueDescription: string;
  internalNote?: string;
  status: OrderStatus;
  totalBudget: number;
  depositPaid: number;
  remainingBalance: number;
  isPaidInFull: boolean;
  checklist: ChecklistItem[];
  services: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  photosCount: number;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  costPrice: number;
  salePrice: number;
  location: string;
}

export interface CashMovement {
  id: string;
  timestamp: string;
  type: 'ingreso' | 'egreso';
  category: string;
  description: string;
  paymentMethod: 'Efectivo' | 'Transferencia / Alias' | 'QR Mercado Pago' | 'Tarjeta';
  amount: number;
  orderId?: string;
}

export interface WorkshopConfig {
  name: string;
  tagline: string;
  taxId: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  technicianInCharge: string;
  currency: string;
  paymentAlias: string;
  paymentQrUrl?: string;
  warrantyDays: number;
  termsAndConditions: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'general' | 'tecnico' | 'sincronizacion' | 'costos';
}
