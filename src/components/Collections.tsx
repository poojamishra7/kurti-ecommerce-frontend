import React, { useState} from 'react';
import ProductCard from './ProductCard';
import { useProducts } from "../context/ProductContext";
import { Product } from '../types/Product';
import { Grid, List, Sparkles } from 'lucide-react';
import QuickViewModal from './QuickViewModal';

const Collections: React.FC = () => {
  const products = useProducts();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', name: 'All Collections', count: products.length },
    { id: 'casual', name: 'Casual Wear', count: products.filter(p => p.category === 'casual').length },
    { id: 'party', name: 'Party Wear', count: products.filter(p => p.category === 'party').length },
    { id: 'work', name: 'Work Wear', count: products.filter(p => p.category === 'work').length },
    { id: 'festive', name: 'Festive Collection', count: products.filter(p => p.category === 'festive').length },
  ];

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
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.salePrice - b.salePrice;
      case 'price-high':
        return b.salePrice - a.salePrice;
      // case 'newest':
      //   return b.id - a.id;
      case 'rating':
        return b.rating - a.rating;
      default:
        return b.featured ? 1 : -1;
    }
  });
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-rose-50 py-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <Sparkles className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">CURATED COLLECTIONS</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">Collections</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our carefully curated collections designed for every occasion. From casual comfort to festive elegance, find your perfect kurti with that signature D&P twist.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-gray-100 mb-12 animate-fade-in-up animation-delay-200">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-[#A83C56] to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                  <span className="ml-2 text-sm opacity-75">({category.count})</span>
                </button>
              ))}
            </div>

            {/* Sort and View Controls */}
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] bg-white"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 animate-fade-in-up animation-delay-300">
          <p className="text-lg text-gray-600">
            Showing <span className="font-semibold text-[#A83C56]">{sortedProducts.length}</span> products
            {selectedCategory !== 'all' && (
              <span> in <span className="font-semibold text-[#A83C56]">{categories.find(c => c.id === selectedCategory)?.name}</span></span>
            )}
          </p>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 lg:grid-cols-2'
        }`}>
          {sortedProducts.map((product, index) => (
            <div 
              key={product.productId} 
              className="animate-fade-in-up" 
              style={{animationDelay: `${index * 50}ms`}}
            >
              <ProductCard product={product} onQuickView={handleQuickView}/>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {sortedProducts.length > 12 && (
          <div className="text-center mt-16 animate-fade-in-up">
            <button className="bg-gradient-to-r from-[#A83C56] to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#A83C56]/30 transform hover:scale-105 transition-all duration-500">
              Load More Products
            </button>
          </div>
        )}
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

export default Collections;