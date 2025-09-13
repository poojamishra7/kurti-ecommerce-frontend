import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, onCheckout }) => {
  const { items, updateCart, removeFromCart, getTotal, getItemCount } = useCart();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
  return () => {
    document.body.style.overflow = '';
  };
}, [isOpen]);


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Shopping Cart ({getItemCount()})</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="space-y-4">
              {Array(3).fill(null).map((_, index) => (
                <div key={index} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 animate-slide-in-up">
                  <Skeleton width={64} height={64} circle={true} />
                  <div className="flex-1">
                    <Skeleton width="60%" height={20} />
                    <Skeleton width="40%" height={20} />
                    <div className="flex items-center space-x-2 mt-2">
                      <Skeleton width={30} height={20} />
                      <Skeleton width={30} height={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-bounce" />
              <p className="text-gray-500 mb-4">Your cart is empty</p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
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
                    <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                    <p className="text-[#A83C56] font-semibold">₹{item.salePrice}</p>
                    <p className="text-sm text-gray-500">Size: {item.selectedSize}</p>

                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateCart(item.productId,item.selectedSize, Math.max(0, item.quantity - 1))}
                        className="p-1 hover:bg-gray-200 rounded transition-all duration-300 hover:scale-110"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateCart(item.productId, item.selectedSize, item.quantity + 1)}
                        className="p-1 hover:bg-gray-200 rounded transition-all duration-300 hover:scale-110"
                      >
                        <Plus className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.productId, item.selectedSize)}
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

        {loading ? (
          <div className="border-t p-4 animate-slide-in-up">
            <Skeleton width="60%" height={20} />
            <Skeleton width="100%" height={48} className="mt-4" />
          </div>
        ) : (
          items.length > 0 && (
            <div className="border-t p-4 animate-slide-in-up">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold animate-pulse">Total: ₹{getTotal()}</span>
              </div>

              <button onClick={onCheckout} className="w-full bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                Proceed to Checkout
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Cart;
