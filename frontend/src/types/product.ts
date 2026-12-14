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
  id: number;
  title: string;
  photo: string;
  serialNumber: number;
  status: ProductStatus;
}

export type ProductProps =
  | {
      product: Product;
      variant?: "default";
    }
  | {
      product: OrderProduct;
      variant: "compact";
    };
