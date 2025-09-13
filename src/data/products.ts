import { Product } from '../types/Product';

const API_URL = "http://localhost:4000/api/products";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch products");
    return await res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
// export const products: Product[] = [
//   {
//     id: 1,
//     name: 'Elegant Floral Print Kurti',
//     image: 'src/assets/kurti4.jpg',
//     originalPrice: 1999,
//     salePrice: 1999,
//     discount: 0,
//     rating: 4.8,
//     reviews: 124,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['Pink', 'Blue', 'Green'],
//     featured: true,
//     category: 'casual'
//   },
//   {
//     id: 2,
//     name: 'Traditional Embroidered Kurti',
//     image: 'src/assets/kurti2.webp',
//     originalPrice: 2499,
//     salePrice: 2499,
//     discount: 0,
//     rating: 4.9,
//     reviews: 89,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Maroon', 'Navy', 'Black'],
//     featured: true,
//     category: 'party'
//   },
//   {
//     id: 3,
//     name: 'Contemporary Block Print Kurti',
//     image: 'src/assets/kurti3.jpg',
//     originalPrice: 1799,
//     salePrice: 1799,
//     discount: 0,
//     rating: 4.7,
//     reviews: 156,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['White', 'Beige', 'Peach'],
//     featured: true,
//     category: 'work'
//   },
//   {
//     id: 4,
//     name: 'Festive Golden Thread Kurti',
//     image: 'src/assets/pic1.jpg',
//     originalPrice: 3499,
//     salePrice: 3499,
//     discount: 0,
//     rating: 4.9,
//     reviews: 203,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Gold', 'Silver', 'Rose Gold'],
//     featured: true,
//     category: 'festive'
//   },
//   {
//     id: 5,
//     name: 'Casual Cotton Kurti',
//     image: 'src/assets/pic2.jpg',
//     originalPrice: 1299,
//     salePrice: 1299,
//     discount: 0,
//     rating: 4.5,
//     reviews: 78,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['Yellow', 'Orange', 'Pink'],
//     featured: false,
//     category: 'casual'
//   },
//   {
//     id: 6,
//     name: 'Designer Mirror Work Kurti',
//     image: 'src/assets/Casual/pic3.jpg',
//     originalPrice: 2799,
//     salePrice: 2799,
//     discount: 0,
//     rating: 4.8,
//     reviews: 167,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Purple', 'Turquoise', 'Magenta'],
//     featured: false,
//     category: 'party'
//   },
//   {
//     id: 7,
//     name: 'Professional Solid Kurti',
//     image: 'src/assets/Casual/pic2.jpg',
//     originalPrice: 1599,
//     salePrice: 1599,
//     discount: 0,
//     rating: 4.6,
//     reviews: 92,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['Black', 'Navy', 'Charcoal'],
//     featured: false,
//     category: 'work'
//   },
//   {
//     id: 8,
//     name: 'Ethnic Bandhej Print Kurti',
//     image: 'src/assets/Fancy/pic1.webp',
//     originalPrice: 2199,
//     salePrice: 2199,
//     discount: 0,
//     rating: 4.7,
//     reviews: 134,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Red', 'Green', 'Blue'],
//     featured: false,
//     category: 'festive'
//   },
//   {
//     id: 9,
//     name: 'Modern Geometric Print Kurti',
//     image: 'src/assets/Casual/pic1.webp',
//     originalPrice: 1899,
//     salePrice: 1899,
//     discount: 0,
//     rating: 4.4,
//     reviews: 65,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['Coral', 'Mint', 'Lavender'],
//     featured: false,
//     category: 'casual'
//   },
//   {
//     id: 10,
//     name: 'Luxury Silk Blend Kurti',
//     image: 'https://images.pexels.com/photos/9693242/pexels-photo-9693242.jpeg?auto=compress&cs=tinysrgb&w=500',
//     originalPrice: 3999,
//     salePrice: 3999,
//     discount: 0,
//     rating: 4.9,
//     reviews: 287,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Emerald', 'Sapphire', 'Ruby'],
//     featured: false,
//     category: 'party'
//   },
//   {
//     id: 11,
//     name: 'Comfortable Rayon Kurti',
//     image: 'https://images.pexels.com/photos/9693159/pexels-photo-9693159.jpeg?auto=compress&cs=tinysrgb&w=500',
//     originalPrice: 1699,
//     salePrice: 1699,
//     discount: 0,
//     rating: 4.5,
//     reviews: 98,
//     sizes: ['S', 'M', 'L', 'XL', 'XXL'],
//     colors: ['Cream', 'Light Blue', 'Peach'],
//     featured: false,
//     category: 'work'
//   },
//   {
//     id: 12,
//     name: 'Wedding Special Heavy Work Kurti',
//     image: 'https://images.pexels.com/photos/9693155/pexels-photo-9693155.jpeg?auto=compress&cs=tinysrgb&w=500',
//     originalPrice: 4999,
//     salePrice: 4999,
//     discount: 0,
//     rating: 4.9,
//     reviews: 145,
//     sizes: ['S', 'M', 'L', 'XL'],
//     colors: ['Deep Red', 'Royal Blue', 'Golden'],
//     featured: false,
//     category: 'festive'
//   }
// ];