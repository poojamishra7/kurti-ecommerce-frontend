import React, { useState } from 'react';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");

  const inWishlist = isInWishlist(product.productId, selectedSize);

  const handleAddToCart = () => {
    addToCart({
      originalPrice : product.originalPrice,
      salePrice : product.salePrice,
      name:product.name,
      images:[product.images[0]],
      productId: product.productId,
      selectedSize,
      selectedColor,
      quantity: 1,
      priceAtAdd: product.salePrice,
    });
  };

  const handleWishlistClick = () => {
    if (inWishlist) {
      removeFromWishlist(product.productId, selectedSize);
    } else {
      addToWishlist(product, selectedSize);
    }
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 hover:scale-105">
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-contain group-hover:scale-110 transition-transform duration-700"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg animate-pulse">
            {product.discount}% OFF
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-2 lg:top-3 right-2 lg:right-3 p-1.5 lg:p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-300 ${
              inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-600'
            }`}
          />
        </button>

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView && onQuickView(product)}
          className="absolute top-2 lg:top-3 right-10 lg:right-12 p-1.5 lg:p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
        >
          <Eye className="w-4 h-4 transition-colors duration-300 text-gray-600 hover:text-[#A83C56]" />
        </button>

        <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-md p-2 lg:p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white py-1.5 lg:py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-105 text-sm lg:text-base"
          >
            <ShoppingBag className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="p-3 lg:p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#A83C56] transition-colors duration-300 text-sm lg:text-base">
          {product.name}
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 lg:w-4 lg:h-4 ${
                  i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs lg:text-sm text-gray-500 ml-2">
            ({product.reviews})
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {/* Price */}
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-[#A83C56]">₹{product.salePrice}</span>
            {product.originalPrice > product.salePrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Size selector */}
          <div className="flex space-x-1">
            {product.sizes.map((size) => (
              <span
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-1.5 py-0.5 border rounded cursor-pointer transition ${
                  selectedSize === size
                    ? 'bg-[#A83C56] text-white border-[#A83C56]'
                    : 'hover:bg-[#A83C56] hover:text-white'
                }`}
              >
                {size}
              </span>
            ))}
          </div>

          {/* Color selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex space-x-2 mt-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-6 h-6 rounded-full border-2 ${
                    selectedColor === color ? 'border-[#A83C56]' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;