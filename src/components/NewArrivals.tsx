import React , {useEffect,useState} from 'react';
import ProductCard from './ProductCard';
import { useProducts } from "../context/ProductContext";
import { Product } from '../types/Product';
import { Sparkles, TrendingUp } from 'lucide-react';
import QuickViewModal from './QuickViewModal';
const NewArrivals: React.FC = () => {
   const products = useProducts();
  const newArrivals = products.slice(-8).reverse();
  const [quickViewProduct, setQuickViewProduct] = React.useState<Product | null>(null);
    const [isQuickViewOpen, setIsQuickViewOpen] = React.useState(false);
  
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
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-rose-50 py-10">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <TrendingUp className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">FRESH ARRIVALS</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            New <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">Arrivals</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our latest collection of handcrafted kurtis that blend traditional elegance with contemporary style. Each piece is carefully designed to add that perfect twist to your wardrobe.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {newArrivals.map((product, index) => (
            <div 
              key={product.productId} 
              className="animate-fade-in-up" 
              style={{animationDelay: `${index * 100}ms`}}
            >
              <ProductCard product={product} onQuickView={handleQuickView}/>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Love what you see? 
            </h3>
            <p className="text-gray-600 mb-6">
              Get notified when we add new designs to our collection
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56]"
              />
              <button className="bg-gradient-to-r from-[#A83C56] to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </>
  );
};

export default NewArrivals;