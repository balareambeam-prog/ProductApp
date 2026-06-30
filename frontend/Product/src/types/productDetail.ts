export interface ProductDetail {
  user_id: number;
  id: number;
  cart_detail_id: number;
  name: string;
  item_code: string;
  price: number;
  image: string;
  rating: number | null;
  reviewCount: number | null;
  stock: number;
  description: string;
}

export interface ProductSpecification {
  title?: string;
  value?: string;
}