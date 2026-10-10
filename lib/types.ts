export interface AdminUser {
  id: number;
  username: string;
  name: string;
  role: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  stock: number;
  emoji: string;
  categoryId: number;
  category?: Category;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName?: string;
  qty: number;
  price: number;
}

export type OrderStatus = "MENUNGGU" | "DIPROSES" | "SELESAI" | "BATAL";

export interface Order {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}
