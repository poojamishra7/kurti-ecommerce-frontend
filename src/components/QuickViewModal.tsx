import React, { useEffect, useState } from 'react';
import { X, Heart, ShoppingBag, Star, Plus, Minus , Share2} from 'lucide-react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart, removeFromCart, isInCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Initialize defaults when product changes
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || '');
      setSelectedColor(product.colors?.[0] || '');
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen || !product) return null;
  const sizeToUse = selectedSize || product.sizes?.[0] || '';
  const inCart = sizeToUse ? isInCart(product.productId, sizeToUse) : false;

  const inWishlist = isInWishlist(product.productId, selectedSize); // mirrors ProductCard usage

  const handleCartClick = () => {
    const sizeToUse = selectedSize || product.sizes?.[0] || '';
    if (!sizeToUse) return;

    if (inCart) {
      removeFromCart(product.productId, sizeToUse);
    } else {
      addToCart({ ...product, selectedSize: sizeToUse as string, quantity: 1, priceAtAdd: product.salePrice});
    }
  };
  const handleShare = (product: Product) => {
  const shareUrl = `${window.location.origin}/product/${product.productId}`;
  const shareText = `Check out this product: ${product.name}`;

  if (navigator.share) {
    navigator
      .share({
        title: product.name,
        text: shareText,
        url: shareUrl,
      })
      .catch((err) => console.log("Share cancelled", err));
  } else {
    navigator.clipboard.writeText(`${shareText} - ${shareUrl}`);
    alert("Product link copied to clipboard!");
  }
};

  const handleWishlistClick = () => {
    const sizeToUse = selectedSize || product.sizes?.[0] || '';
    if (!sizeToUse) return; // no sizes available; silently ignore
    if (inWishlist) {
      removeFromWishlist(product.productId, sizeToUse);
    } else {
      addToWishlist(product, sizeToUse);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className="absolute inset-4 md:inset-8 lg:inset-16 bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-in-up">
        <div className="flex flex-col lg:flex-row h-full">
          {/* Product Image */}
          <div className="lg:w-1/2 relative">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-48 object-contain lg:h-full"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>

            {product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-pulse">
                {product.discount}% OFF
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2 p-6 lg:p-8 overflow-y-auto">
            <div className="space-y-6">
              {/* Product Title and Rating */}
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">{product.name}</h2>
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 ml-2">({product.reviews} reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-[#A83C56]">₹{product.salePrice}</span>
                {product.originalPrice > product.salePrice && (
                  <span className="text-xl text-gray-500 line-through">₹{product.originalPrice}</span>
                )}
                {product.discount > 0 && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Save ₹{product.originalPrice - product.salePrice}
                  </span>
                )}
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">Size</h3>
                  {!!selectedSize && <span className="text-sm text-gray-500">Selected: {selectedSize}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded-xl font-medium transition-all duration-300 ${
                        selectedSize === size
                          ? 'border-[#A83C56] bg-[#A83C56] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-[#A83C56] hover:text-[#A83C56]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">Color</h3>
                  {!!selectedColor && <span className="text-sm text-gray-500">Selected: {selectedColor}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border-2 rounded-xl font-medium transition-all duration-300 ${
                        selectedColor === color
                          ? 'border-[#A83C56] bg-[#A83C56] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-[#A83C56] hover:text-[#A83C56]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button
                onClick={handleCartClick}
                className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center
                  ${inCart
                    ? 'bg-gray-200 text-gray-700 border-2 border-gray-400'
                    : 'bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white hover:shadow-xl'}
                `}
                disabled={!selectedSize && product.sizes?.length > 0}
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                {inCart ? 'Remove from Cart' : 'Add to Cart'}
              </button>


                <button
                  onClick={handleWishlistClick}
                  className={`flex-1 border-2 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center
                    ${inWishlist
                      ? 'border-red-500 text-red-600 hover:bg-red-50'
                      : 'border-[#A83C56] text-[#A83C56] hover:bg-[#A83C56] hover:text-white'}
                  `}
                  disabled={!selectedSize && product.sizes?.length > 0}
                >
                  <Heart className={`w-5 h-5 mr-2 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                  {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
                <button onClick={() => handleShare(product)} className="flex items-center text-gray-600 hover:text-[#A83C56]">
                  <Share2 className="w-5 h-5 mr-2" /> Share
                </button>
              </div>

              {/* Product Features */}
              <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Free shipping on orders above ₹999
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Easy 30-day returns
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                  Premium quality fabric
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;