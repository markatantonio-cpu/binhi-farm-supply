// the four kinds of products the store sells
export enum ProductCategory {
  Seeds = "Seeds",
  Fertilizer = "Fertilizer",
  Tools = "Tools",
  Irrigation = "Irrigation",
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // in pesos
  unit: string; // what one "piece" is, e.g. "50 g pack"
  stock: number;
  rating: number;
  description: string;
  highlights: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  customer: CheckoutDetails;
  items: CartItem[];
  total: number;
}
