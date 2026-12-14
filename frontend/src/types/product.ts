export interface ProductPrice {
  value: number;
  symbol: string;
  isDefault: number;
}

export interface Product {
  id: number;
  serialNumber: number;
  isNew: number;
  photo: string;
  title: string;
  type: string;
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
