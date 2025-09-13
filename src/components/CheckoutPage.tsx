import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { User, Mail, Phone, MapPin, CreditCard, CheckCircle, Sparkles, ArrowLeft, ShoppingBag } from 'lucide-react';
import axios from "axios";

interface CheckoutPageProps {
  onBack: () => void;
  onAddReview: () => void;
}

// Define a type for the submitted order details
interface SubmittedOrderDetails {
  count: number;
  total: number;
  email: string;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack, onAddReview }) => {
  const { items, getTotal, getItemCount, clearCart } = useCart();
  const [formData, setFormData] = useState({
    userId: '',
    name: '',
    email: '',
    mobile: '',
    address: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 1. ADD NEW STATE TO STORE DETAILS OF THE SUBMITTED ORDER
  const [submittedOrderDetails, setSubmittedOrderDetails] = useState<SubmittedOrderDetails | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post("http://localhost:4000/api/orders/cod", {
        items,
        total: getTotal(),
        customer: formData,
        status: "PENDING",
      });

      // 2. CAPTURE ORDER DETAILS BEFORE CLEARING THE CART
      const orderDetails = {
        count: getItemCount(),
        total: getTotal(),
        email: formData.email,
      };
      
      // SET THE NEW STATE FOR THE SUCCESS SCREEN
      setSubmittedOrderDetails(orderDetails);

      // Now it's safe to update state and clear the cart
      setIsSubmitted(true);
      clearCart();

    } catch (error) {
      console.error("Order submit failed", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Show success message first
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
            <div className="bg-white rounded-3xl shadow-2xl p-12 border border-green-200">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Order Placed Successfully! 🎉
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Thank you for choosing <span className="font-bold text-[#A83C56]">D&P Twist</span>!  
                We’ll contact you soon with confirmation and delivery details.
              </p>

              {/* 3. USE THE NEW STATE TO DISPLAY THE ORDER SUMMARY */}
              {submittedOrderDetails && (
                <div className="bg-gradient-to-r from-[#A83C56]/10 to-pink-100 rounded-2xl p-6 mb-6">
                  <h3 className="font-bold text-[#A83C56] mb-3 text-lg">Order Summary</h3>
                  <div className="space-y-2 text-left text-base">
                    <div className="flex justify-between">
                      <span>Total Products:</span>
                      <span className="font-semibold">{submittedOrderDetails.count}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Amount:</span>
                      <span className="font-bold text-[#A83C56] text-xl">₹{submittedOrderDetails.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Contact:</span>
                      <span className="font-semibold">{submittedOrderDetails.email}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={onBack}
                  className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={onAddReview}
                  className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Add Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show "cart empty" only if not submitted
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
            <div className="bg-white rounded-3xl shadow-2xl p-12 border border-gray-200">
              <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-8" />
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
              <p className="text-xl text-gray-600 mb-8">Add some beautiful kurtis to your cart first!</p>
              <button
                onClick={onBack}
                className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main checkout form
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 py-10">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center text-[#A83C56] hover:text-[#8d334a] transition-colors duration-300 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          Back to Shopping
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Your <span className="text-[#A83C56]">Order</span>
            </h1>
            <p className="text-lg text-gray-600">
              Just a few details and your beautiful kurtis will be on their way!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Order Summary */}
            <div className="animate-fade-in-up animation-delay-200">
              <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 sticky top-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <CreditCard className="w-7 h-7 text-[#A83C56] mr-3" />
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-base">{item.name}</h3>
                        <p className="text-[#A83C56] font-bold text-base">₹{item.salePrice} × {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 text-lg">₹{item.salePrice * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-6">
                  <div className="flex justify-between items-center text-xl font-bold mb-2">
                    <span>Total Amount:</span>
                    <span className="text-[#A83C56] text-2xl">₹{getTotal()}</span>
                  </div>
                  <p className="text-sm text-gray-600">Free shipping included!</p>
                </div>
              </div>
            </div>

            {/* Customer Details Form */}
            <div className="animate-fade-in-up animation-delay-400">
              <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <User className="w-7 h-7 text-[#A83C56] mr-3" />
                  Your Details
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Full Name"
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300 text-base"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address"
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300 text-base"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="Mobile Number"
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300 text-base"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="absolute left-4 top-6 w-5 h-5 text-gray-400" />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Complete Address"
                      required
                      rows={4}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300 text-base resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#A83C56] to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#A83C56]/30 transform hover:scale-105 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Place Order
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-600 text-center leading-relaxed">
                    By submitting, you agree to our terms and conditions. We'll contact you to confirm your order and arrange delivery.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;