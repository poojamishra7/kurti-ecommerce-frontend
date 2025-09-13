import React, { useState } from 'react';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { useProducts } from "../context/ProductContext";
import { Product } from '../types/Product';
import { Filter } from 'lucide-react';

const ProductGrid: React.FC = () => {
  const products = useProducts();
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.salePrice - b.salePrice;
      case 'price-high':
        return b.salePrice - a.salePrice;
      // case 'newest':
      //   return b.id - a.id;
      default:
        return b.featured ? 1 : -1;
    }
  });

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  return (
    <>
      <section className="py-12 lg:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 lg:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
            All <span className="text-[#A83C56]">Products</span>
          </h2>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-gray-600 hover:text-[#A83C56] transition-colors text-sm lg:text-base"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 lg:px-4 py-1.5 lg:py-2 focus:outline-none focus:border-[#A83C56] text-sm lg:text-base"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.productId} product={product} onQuickView={handleQuickView} />
          ))}
        </div>

        <div className="text-center mt-8 lg:mt-12">
          <button className="bg-[#A83C56] text-white px-6 lg:px-8 py-2 lg:py-3 rounded-lg font-medium hover:bg-[#8d334a] transition-colors text-sm lg:text-base">
            Load More Products
          </button>
        </div>
      </div>
      </section>
      
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </>
  );
};

export default ProductGrid;