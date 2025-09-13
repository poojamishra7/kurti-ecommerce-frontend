import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { fetchProducts } from "../data/products";
import { Product } from "../types/Product";
import { Flame, Clock, Zap, Sparkles } from 'lucide-react';

const Sale: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  // Sale products (products with discount > 20%)
  const saleProducts = products.filter(product => product.discount >= 20);

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
    });
  }, []);
  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 py-10">
      <div className="container mx-auto px-4">
        {/* Header Section with Countdown */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/10 via-pink-100 to-orange-500/10 rounded-full border border-red-500/20 mb-6">
            <Flame className="w-5 h-5 text-red-500 mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-red-500 tracking-wide">MEGA SALE EVENT</span>
            <Zap className="w-4 h-4 text-red-500 ml-3 animate-bounce" />
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 animate-gradient">SALE</span>
          </h1>
          
          <p className="text-2xl text-gray-700 mb-8 font-semibold">
            Up to <span className="text-red-500 text-3xl">50% OFF</span> on Selected Kurtis
          </p>

          {/* Countdown Timer */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-red-500 mr-3 animate-pulse" />
              <h3 className="text-xl font-bold text-gray-900">Sale Ends In:</h3>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Seconds', value: timeLeft.seconds }
              ].map((item, index) => (
                <div key={item.label} className="text-center">
                  <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-2xl p-4 mb-2 shadow-lg animate-pulse">
                    <div className="text-3xl font-black">{item.value.toString().padStart(2, '0')}</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-600">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't miss out on our biggest sale of the year! Grab your favorite kurtis at unbeatable prices. 
            Limited time offer with limited stock!
          </p>
        </div>

        {/* Sale Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fade-in-up animation-delay-200">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-gray-100 text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Flame className="w-8 h-8 text-white animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">50% OFF</h3>
            <p className="text-gray-600">Maximum Discount</p>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-gray-100 text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white animate-spin" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{saleProducts.length}+</h3>
            <p className="text-gray-600">Products on Sale</p>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-gray-100 text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-white animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">FREE</h3>
            <p className="text-gray-600">Shipping on All Orders</p>
          </div>
        </div>

        {/* Sale Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {saleProducts.map((product, index) => (
            <div 
              key={product.productId} 
              className="animate-fade-in-up relative" 
              style={{animationDelay: `${index * 100}ms`}}
            >
              {/* Hot Deal Badge */}
              {product.discount >= 30 && (
                <div className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-red-500 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse shadow-lg">
                  HOT DEAL! 🔥
                </div>
              )}
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-8 shadow-2xl text-white max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              🎉 Limited Time Offer!
            </h3>
            <p className="text-xl mb-6 opacity-90">
              Use code <span className="bg-white/20 px-3 py-1 rounded-lg font-bold">MEGA50</span> for extra 10% off
            </p>
            <button className="bg-white text-red-500 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              Shop Now & Save Big!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sale;