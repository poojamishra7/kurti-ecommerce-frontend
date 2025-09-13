import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { X, ShoppingBag } from "lucide-react";

interface WishlistPageProps {
  onBack: () => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ onBack }) => {
  const { items: wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const moveToCart = () => {
    wishlistItems.forEach((product) => {
      if (product.selectedSize) {
        addToCart({...product, selectedSize: product.selectedSize as string, quantity: 1, priceAtAdd:product.salePrice});
        removeFromWishlist(product.productId, product.selectedSize);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onBack}
      ></div>

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">
            Wishlist ({wishlistItems.length})
          </h2>
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-bounce" />
              <p className="text-gray-500 mb-4">Your wishlist is empty</p>
              <button
                onClick={onBack}
                className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item, index) => (
                <div
                  key={`${item.productId}-${item.selectedSize}`}
                  className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 animate-slide-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg hover:scale-110 transition-transform duration-300"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">
                      {item.name}
                    </h3>
                    <p className="text-[#A83C56] font-semibold">
                      ₹{item.salePrice}
                    </p>
                    <p className="text-sm text-gray-500">
                      Size: {item.selectedSize}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() =>
                          removeFromWishlist(item.productId, item.selectedSize)
                        }
                        className="p-1 text-red-500 hover:bg-red-50 rounded ml-2 transition-all duration-300 hover:scale-110"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer - Move to Cart button */}
        {wishlistItems.length > 0 && (
          <div className="border-t p-4 animate-slide-in-up">
            <button
              onClick={moveToCart}
              className="w-full bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Move All to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
