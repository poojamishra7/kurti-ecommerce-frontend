import React, { useState } from 'react';
import { RotateCcw, CheckCircle, Clock, Package, Truck, Sparkles } from 'lucide-react';

const Returns: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('policy');

  const returnSteps = [
    {
      icon: Package,
      title: "Initiate Return",
      description: "Contact us or use our online return form within 30 days of delivery."
    },
    {
      icon: Truck,
      title: "Free Pickup",
      description: "We'll arrange free pickup from your location at your convenience."
    },
    {
      icon: CheckCircle,
      title: "Quality Check",
      description: "Our team inspects the returned item to ensure it meets return conditions."
    },
    {
      icon: RotateCcw,
      title: "Refund Processed",
      description: "Refund is processed within 5-7 business days to your original payment method."
    }
  ];

  const returnReasons = [
    "Size doesn't fit",
    "Color different from image",
    "Quality not as expected",
    "Received wrong item",
    "Damaged during shipping",
    "Changed mind",
    "Fabric quality issues",
    "Stitching defects"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-pink-50 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <RotateCcw className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">HASSLE-FREE RETURNS</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Returns & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">Exchanges</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Not completely satisfied? No worries! We offer easy 30-day returns with free pickup and full refunds. Your satisfaction is our priority.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12 animate-fade-in-up animation-delay-200">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-xl border border-gray-100">
            <div className="flex space-x-2">
              {[
                { id: 'policy', label: 'Return Policy' },
                { id: 'process', label: 'Return Process' },
                { id: 'form', label: 'Return Form' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-[#A83C56] to-pink-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-[#A83C56] hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto">
          {selectedTab === 'policy' && (
            <div className="animate-fade-in-up">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Return Policy */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Return Policy</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">30-Day Return Window</h3>
                        <p className="text-gray-600">You have 30 days from delivery date to return any item for a full refund.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Original Condition</h3>
                        <p className="text-gray-600">Items must be unworn, unwashed, and in original condition with all tags attached.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Truck className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Free Return Shipping</h3>
                        <p className="text-gray-600">We provide free return shipping labels for all returns within India.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Quick Refunds</h3>
                        <p className="text-gray-600">Refunds are processed within 5-7 business days after we receive your return.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return Reasons */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Valid Return Reasons</h2>
                  
                  <div className="space-y-3">
                    {returnReasons.map((reason, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                        <div className="w-2 h-2 bg-[#A83C56] rounded-full"></div>
                        <span className="text-gray-700">{reason}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-gradient-to-r from-[#A83C56]/10 to-pink-100 rounded-2xl">
                    <p className="text-sm text-gray-700">
                      <strong>Note:</strong> Items on sale are also eligible for returns under the same conditions. Custom-sized items may have different return terms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'process' && (
            <div className="animate-fade-in-up">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How Returns Work</h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {returnSteps.map((step, index) => (
                    <div key={index} className="text-center">
                      <div className="relative mb-6">
                        <div className="w-20 h-20 bg-gradient-to-r from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                          <step.icon className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 text-center">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Average Processing Time</h3>
                    <div className="flex justify-center items-center space-x-8">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">1-2</div>
                        <div className="text-sm text-gray-600">Days for pickup</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">2-3</div>
                        <div className="text-sm text-gray-600">Days for inspection</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">5-7</div>
                        <div className="text-sm text-gray-600">Days for refund</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'form' && (
            <div className="animate-fade-in-up">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Initiate a Return</h2>
                
                <form className="space-y-6 max-w-2xl mx-auto">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Order Number *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300"
                        placeholder="DP-2024-001234"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Reason for Return *</label>
                    <select
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300"
                    >
                      <option value="">Select a reason</option>
                      {returnReasons.map((reason, index) => (
                        <option key={index} value={reason}>{reason}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Details</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A83C56]/20 focus:border-[#A83C56] transition-all duration-300 resize-none"
                      placeholder="Please provide any additional details about your return..."
                    />
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="terms"
                      required
                      className="w-5 h-5 text-[#A83C56] border-2 border-gray-300 rounded focus:ring-[#A83C56]/20"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      I confirm that the item is in original condition with tags attached and agree to the return policy terms.
                    </label>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#A83C56] to-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#A83C56]/30 transform hover:scale-105 transition-all duration-500"
                  >
                    Submit Return Request
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Returns;