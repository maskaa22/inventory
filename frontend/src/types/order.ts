import type { Product } from "./product";

export interface Order {
  id: number;
  title: string;
  date: string;
  description: string;
}

export interface OrderWithProducts extends Order {
  products: Product[];
}

export interface OrdersState {
  items: Order[];
  loading: boolean;
  error: string | null;
  isLoaded: boolean;
}
