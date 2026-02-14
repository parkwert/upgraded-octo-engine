
export interface Product {
  id: string;
  name: string;
  category: string;
  costPrice: number;
  sellPrice: number;
  stock: number;
  minStock: number;
  image?: string;
  barcode?: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  cost: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  document?: string;
  points: number;
  totalSpent: number;
  createdAt: number;
  defaultDiscount?: number;
}

export interface StoreConfig {
  name: string;
  cnpj: string;
  address: string;
  phone: string;
  logo?: string;
  receiptFooter?: string;
  pixKey?: string;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  totalCost: number;
  profit: number;
  discount: number;
  timestamp: number;
  paymentMethod: 'pix' | 'dinheiro' | 'cartao';
  customerId?: string;
  customerName?: string;
  pixCode?: string;
}

export type ViewType = 'dashboard' | 'inventory' | 'pos' | 'reports' | 'customers' | 'admin' | 'calculator';
