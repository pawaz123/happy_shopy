export type Role = 'USER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  active: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  mrp: number;
  discount: number;
  images: string[];
  categoryId: string;
  stock: number;
  rating: number;
  reviewsCount: number;
  active: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'FLAT' | 'PERCENTAGE';
  value: number;
  minAmount: number;
  expiry: string; // ISO date string
  active: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  couponUsed?: string;
  discountAmount: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface StoreState {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: string[];
}