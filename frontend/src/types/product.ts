export interface ProductPrice {
  value: number;
  symbol: "USD" | "UAH";
  isDefault: number;
}
export type ProductStatus = "available" | "in_repair";

export interface Product {
  id: number;
  serialNumber: number;
  status: ProductStatus;
  isNew: number;
  photo: string;
  title: string;
  type?: string;
  specification: string;
  guarantee_start: string;
  guarantee_end: string;
  price: ProductPrice[];
  order_id: number;
  date: string;
}

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  isLoaded: boolean;
  loadedType: string | null;
}

export interface OrderProduct {
  title: string;
  photo: string;
  serial_number: number;
  status: ProductStatus;
}
