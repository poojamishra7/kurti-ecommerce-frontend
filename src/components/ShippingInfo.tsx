import React from 'react';
import { Truck, Clock, MapPin, Package, Shield, Zap, Sparkles } from 'lucide-react';

const ShippingInfo: React.FC = () => {
  const shippingOptions = [
    {
      icon: Truck,
      title: "Standard Shipping",
      time: "3-5 Business Days",
      cost: "Free on orders ₹999+",
      description: "Regular delivery to your doorstep with tracking included."
    },
    {
      icon: Zap,
      title: "Express Shipping",
      time: "1-2 Business Days",
      cost: "₹99 (Free on orders ₹2999+)",
      description: "Priority delivery for urgent orders in major cities."
    },
    {
      icon: Package,
      title: "Same Day Delivery",
      time: "Within 24 Hours",
      cost: "₹199",
      description: "Available in Mumbai, Delhi, Bangalore for orders before 2 PM."
    }
  ];

  const deliveryZones = [
    {
      zone: "Metro Cities",
      cities: "Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad",
      time: "1-3 days",
      color: "green"
    },
    {
      zone: "Tier 1 Cities",
      cities: "Pune, Ahmedabad, Jaipur, Lucknow, Kanpur, Nagpur",
      time: "2-4 days",
      color: "blue"
    },
    {
      zone: "Tier 2 Cities",
      cities: "Indore, Bhopal, Patna, Vadodara, Coimbatore",
      time: "3-5 days",
      color: "yellow"
    },
    {
      zone: "Other Areas",
      cities: "All other serviceable locations across India",
      time: "4-7 days",
      color: "purple"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Secure Packaging",
      description: "Every kurti is carefully packed to prevent damage during transit."
    },
    {
      icon: MapPin,
      title: "Real-time Tracking",
      description: "Track your order from our warehouse to your doorstep."
    },
    {
      icon: Clock,
      title: "Flexible Delivery",
      description: "Choose convenient delivery slots that work for your schedule."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-emerald-50 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <Truck className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">DELIVERY INFORMATION</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Shipping & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">Delivery</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fast, reliable, and secure delivery across India. We ensure your beautiful kurtis reach you safely and on time, every time.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="mb-16 animate-fade-in-up animation-delay-200">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Shipping Options</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {shippingOptions.map((option, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100 text-center hover:scale-105 transition-all duration-500">
                <div className="w-20 h-20 bg-gradient-to-r from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <option.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{option.title}</h3>
                <div className="text-lg font-semibold text-[#A83C56] mb-2">{option.time}</div>
                <div className="text-lg font-semibold text-green-600 mb-4">{option.cost}</div>
                <p className="text-gray-600 leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Zones */}
        <div className="mb-16 animate-fade-in-up animation-delay-400">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Delivery Timeline by Location</h2>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100 max-w-5xl mx-auto">
            <div className="space-y-6">
              {deliveryZones.map((zone, index) => (
                <div key={index} className="flex items-start space-x-6 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300">
                  <div className={`w-4 h-4 rounded-full mt-2 flex-shrink-0 ${
                    zone.color === 'green' ? 'bg-green-500' :
                    zone.color === 'blue' ? 'bg-blue-500' :
                    zone.color === 'yellow' ? 'bg-yellow-500' :
                    'bg-purple-500'
                  }`}></div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{zone.zone}</h3>
                      <span className={`text-lg font-semibold px-3 py-1 rounded-full ${
                        zone.color === 'green' ? 'bg-green-100 text-green-800' :
                        zone.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                        zone.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {zone.time}
                      </span>
                    </div>
                    <p className="text-gray-600">{zone.cities}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16 animate-fade-in-up animation-delay-600">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose Our Delivery?</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100 text-center hover:scale-105 transition-all duration-500">
                <div className="w-16 h-16 bg-gradient-to-r from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Policy */}
        <div className="animate-fade-in-up animation-delay-800">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Shipping Policy</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Order Processing</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Orders placed before 2 PM are processed the same day</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Weekend orders are processed on the next business day</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Custom orders may take 2-3 additional days</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Delivery Attempts</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Up to 3 delivery attempts will be made</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>SMS and call notifications before delivery</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Flexible delivery time slots available</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Special Services</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Gift wrapping available for ₹50</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Installation and fitting assistance</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#A83C56] rounded-full mt-2 flex-shrink-0"></span>
                      <span>Contactless delivery available</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">International Shipping</h3>
                  <div className="bg-gradient-to-r from-[#A83C56]/10 to-pink-100 rounded-2xl p-4">
                    <p className="text-gray-700">
                      Currently shipping within India only. International shipping coming soon! 
                      Subscribe to our newsletter for updates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;