import React from 'react';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { useProducts } from "../context/ProductContext";
import { Product } from '../types/Product';

interface FeaturedProductsProps{
  onNavigate: (page: 'collections' ) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({onNavigate}) => {
  const products = useProducts();
  const featuredProducts = products.filter(product => product.featured).slice(0, 4);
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
      <section className="py-12 lg:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
            Featured <span className="text-[#A83C56]">Collection</span>
          </h2>
          <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Handpicked styles that perfectly blend traditional craftsmanship with modern aesthetics
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featuredProducts.map((product, index) => (
            <div key={product.productId} className="animate-fade-in-up" style={{animationDelay: `${(index + 1) * 200}ms`}}>
              <ProductCard product={product} onQuickView={handleQuickView} />
            </div>
          ))}
        </div>

        <div className="text-center mt-8 lg:mt-12 animate-fade-in-up animation-delay-1000">
          <button className="border-2 border-[#A83C56] text-[#A83C56] px-6 lg:px-8 py-2 lg:py-3 rounded-xl font-medium hover:bg-[#A83C56] hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm lg:text-base" onClick={() => onNavigate('collections')}>
            View All Products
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

export default FeaturedProducts;