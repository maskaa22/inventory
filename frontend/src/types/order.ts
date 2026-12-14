import type { OrderProduct, Product } from "./product";

export interface Order {
  id: number;
  title: string;
  date: string;
  description: string;
  productsCount: number;
  totalUSD: number;
  totalUAH: number;
}

// export interface OrderWithProducts extends Order {
//   products: Product[];
// }

export interface OrdersState {
  items: Order[];
  orderProducts: Record<number, OrderProduct[]>;
  loading: boolean;
  orderProductsLoading: boolean;
  error: string | null;
  isLoaded: boolean;
}

export interface OrderDetailsProps {
  order: Order;
}
