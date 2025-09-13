export interface Product {
  productId: string;
  name: string;
  images: string[];
  originalPrice: number;
  salePrice: number;
  discount: number;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  featured: boolean;
  category: string;
}