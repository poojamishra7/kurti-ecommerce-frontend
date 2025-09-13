import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Star, Zap, Heart, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';

const heroImages = [
  {
    url: 'src/assets/kurti2.webp',
    title: 'Elegant Collection',
    subtitle: 'Traditional meets Modern'
  },
  {
    url: 'src/assets/pic1.jpg',
    title: 'Festive Wear',
    subtitle: 'Celebrate in Style'
  },
  {
    url: 'src/assets/pic2.jpg',
    title: 'Casual Comfort',
    subtitle: 'Everyday Elegance'
  },
  {
    url: 'src/assets/kurti4.jpg',
    title: 'Premium Quality',
    subtitle: 'Handcrafted Perfection'
  }
];
interface HeroProps {
  onNavigate: (page: 'home' | 'new-arrivals' | 'collections' | 'sale' | 'about') => void;
}
const Hero: React.FC<HeroProps> = ({onNavigate}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-pink-50 to-rose-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating geometric shapes */}
        <div className="absolute top-10 left-5 lg:top-20 lg:left-10 animate-float">
          <div className="w-12 h-12 lg:w-20 lg:h-20 bg-gradient-to-br from-[#A83C56]/20 to-pink-300/20 rounded-full blur-xl"></div>
        </div>
        <div className="absolute top-20 right-10 lg:top-40 lg:right-20 animate-float animation-delay-1000">
          <div className="w-8 h-8 lg:w-16 lg:h-16 bg-gradient-to-br from-pink-400/30 to-[#A83C56]/30 rounded-lg rotate-45 blur-lg"></div>
        </div>
        <div className="absolute bottom-20 left-10 lg:bottom-40 lg:left-20 animate-pulse">
          <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 text-[#A83C56] opacity-40" />
        </div>
        <div className="absolute top-32 right-20 lg:top-60 lg:right-40 animate-bounce">
          <Star className="w-4 h-4 lg:w-6 lg:h-6 text-pink-400 opacity-50" />
        </div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 lg:w-32 lg:h-32 bg-gradient-to-r from-[#A83C56]/10 to-pink-300/10 rounded-full animate-pulse blur-2xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-20 h-20 lg:w-40 lg:h-40 bg-gradient-to-r from-pink-400/10 to-[#A83C56]/10 rounded-full animate-pulse animation-delay-2000 blur-2xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-10 lg:py-10 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 animate-fade-in-up text-center lg:text-left">
            {/* Brand Badge */}
            {/* <div className="inline-flex items-center px-4 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 animate-shimmer shadow-lg backdrop-blur-sm">
              <Zap className="w-4 h-4 lg:w-5 lg:h-5 text-[#A83C56] mr-2 lg:mr-3 animate-pulse" />
              <span className="text-xs lg:text-sm font-semibold text-[#A83C56] tracking-wide">PREMIUM COLLECTION 2024</span>
              <Sparkles className="w-3 h-3 lg:w-4 lg:h-4 text-[#A83C56] ml-2 lg:ml-3 animate-spin" />
            </div> */}
            
            {/* Main Heading with Creative Typography */}
            <div className="space-y-2 lg:space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-black text-gray-900 leading-none" style={{ width: '70%' }}>
                <img src='src/assets/logo.png'></img>
              </h1>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-2 sm:space-y-0 sm:space-x-4 animate-fade-in-up animation-delay-600">
                <div className="h-1 w-12 lg:w-20 bg-gradient-to-r from-[#A83C56] to-pink-400 rounded-full"></div>
                <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-gray-700 font-light italic">
                  Twist in Every Kurti
                </p>
                <div className="h-1 w-12 lg:w-20 bg-gradient-to-r from-pink-400 to-[#A83C56] rounded-full"></div>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-base lg:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0 animate-fade-in-up animation-delay-500">
              Experience the perfect blend of traditional elegance and contemporary style. Each kurti tells a unique story of craftsmanship and modern fashion sensibilities.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 animate-fade-in-up animation-delay-600">
              <button className="group relative bg-gradient-to-r from-[#A83C56] via-pink-600 to-[#A83C56] text-white px-6 lg:px-10 py-3 lg:py-5 rounded-xl lg:rounded-2xl font-bold text-base lg:text-lg hover:shadow-2xl hover:shadow-[#A83C56]/30 transform hover:scale-105 transition-all duration-500 overflow-hidden" onClick={() => onNavigate('collections')}>
                <span className="relative z-10 flex items-center justify-center">
                  <ShoppingBag className="mr-2 lg:mr-3 w-5 h-5 lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform duration-300" />
                  Shop Now
                  <ArrowRight className="ml-2 lg:ml-3 w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-[#A83C56] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button className="group border-2 lg:border-3 border-[#A83C56] text-[#A83C56] px-6 lg:px-10 py-3 lg:py-5 rounded-xl lg:rounded-2xl font-bold text-base lg:text-lg hover:bg-[#A83C56] hover:text-white transform hover:scale-105 transition-all duration-500 relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center">
                  <Heart className="mr-2 lg:mr-3 w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-125 transition-transform duration-300" />
                  Our Story
                </span>
                <div className="absolute inset-0 bg-[#A83C56] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </button>
            </div>
            
            {/* Enhanced Stats */}
            {/* <div className="flex flex-col sm:flex-row gap-6 lg:gap-12 pt-8 lg:pt-12 border-t border-gray-200 animate-fade-in-up animation-delay-1000">
              <div className="text-center group cursor-pointer">
                <div className="text-2xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] to-pink-500 group-hover:scale-110 transition-transform duration-300">1000+</div>
                <div className="text-xs lg:text-sm text-gray-600 font-medium">Happy Customers</div>
                <div className="w-full h-1 bg-gradient-to-r from-[#A83C56] to-pink-400 rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-2xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-[#A83C56] group-hover:scale-110 transition-transform duration-300">200+</div>
                <div className="text-xs lg:text-sm text-gray-600 font-medium">Unique Designs</div>
                <div className="w-full h-1 bg-gradient-to-r from-pink-400 to-[#A83C56] rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-2xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] to-pink-500 group-hover:scale-110 transition-transform duration-300">4.9★</div>
                <div className="text-xs lg:text-sm text-gray-600 font-medium">Customer Rating</div>
                <div className="w-full h-1 bg-gradient-to-r from-[#A83C56] to-pink-400 rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
          </div> */}
          </div>
          
          {/* Right Content - Image Slider */}
          <div className="relative animate-fade-in-right animation-delay-300 mt-8 lg:mt-0">
            <div className="relative">
              {/* Main Slider Container */}
              <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-2xl h-64 sm:h-80 lg:h-[700px]">
                {heroImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      index === currentSlide 
                        ? 'opacity-100 transform translate-x-0' 
                        : index < currentSlide 
                          ? 'opacity-0 transform -translate-x-full' 
                          : 'opacity-0 transform translate-x-full'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    
                    {/* Image Content */}
                    <div className="absolute bottom-4 lg:bottom-8 left-4 lg:left-8 text-white">
                      <h3 className="text-xl lg:text-3xl font-bold mb-1 lg:mb-2">{image.title}</h3>
                      <p className="text-sm lg:text-lg opacity-90">{image.subtitle}</p>
                    </div>
                  </div>
                ))}
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 lg:p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronLeft className="w-4 h-4 lg:w-6 lg:h-6" />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-2 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 lg:p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronRight className="w-4 h-4 lg:w-6 lg:h-6" />
                </button>
                
                {/* Slide Indicators */}
                <div className="absolute bottom-2 lg:bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-white scale-125' 
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Premium Badge */}
              <div className="absolute -top-3 lg:-top-6 -right-3 lg:-right-6 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black px-4 lg:px-8 py-2 lg:py-4 rounded-full shadow-2xl animate-bounce font-black text-sm lg:text-lg">
                <span className="flex items-center">
                  <Star className="w-3 h-3 lg:w-5 lg:h-5 mr-1 lg:mr-2 animate-spin" />
                  PREMIUM
                </span>
              </div>
              
              {/* Enhanced Floating Elements */}
              {/* <div className="absolute -left-6 lg:-left-12 top-1/3 transform -translate-y-1/2 bg-white/95 backdrop-blur-lg p-3 lg:p-6 rounded-2xl lg:rounded-3xl shadow-2xl animate-float border border-[#A83C56]/20">
                <div className="flex items-center space-x-2 lg:space-x-4">
                  <div className="w-8 h-8 lg:w-16 lg:h-16 bg-gradient-to-br from-[#A83C56] to-pink-500 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <Sparkles className="w-4 h-4 lg:w-8 lg:h-8 text-white animate-pulse" />
                  </div>
                  <div>
                    <div className="font-black text-gray-900 text-sm lg:text-lg">Handcrafted</div>
                    <div className="text-xs lg:text-sm text-gray-600">Premium Quality</div>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2 h-2 lg:w-3 lg:h-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div> */}
              
              {/* <div className="absolute -right-6 lg:-right-12 bottom-12 lg:bottom-24 bg-white/95 backdrop-blur-lg p-3 lg:p-6 rounded-2xl lg:rounded-3xl shadow-2xl animate-float animation-delay-1000 border border-[#A83C56]/20">
                <div className="text-center">
                  <div className="text-xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] to-pink-500">₹1,299</div>
                  <div className="text-sm lg:text-lg text-gray-500 line-through">₹1,899</div>
                  <div className="text-xs lg:text-sm text-green-600 font-bold bg-green-100 px-2 lg:px-3 py-1 rounded-full mt-2">
                    Free Shipping ✨
                  </div>
                </div>
              </div> */}
              
              {/* Background Decorative Elements */}
              <div className="absolute -top-6 lg:-top-12 -left-6 lg:-left-12 w-20 h-20 lg:w-40 lg:h-40 bg-gradient-to-br from-[#A83C56]/20 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-6 lg:-bottom-12 -right-6 lg:-right-12 w-24 h-24 lg:w-48 lg:h-48 bg-gradient-to-br from-pink-300/20 to-[#A83C56]/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;