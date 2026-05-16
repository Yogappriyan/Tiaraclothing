export type Category = 'Kurti Sets' | 'Kurtis' | 'Cord sets' | 'Premium Kurtis' | '3 piece sets';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discount_price?: number;
  category: Category;
  images: string[];
  sizes: string[];
  inventory: number;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  is_admin: boolean;
}

export interface CartItem {
  product_id: string;
  quantity: number;
  size: string;
}
