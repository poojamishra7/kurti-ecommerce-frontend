import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

type PageType = 'home' | 'new-arrivals' | 'collections' | 'sale' | 'about' | 'checkout' | 'contact' | 'faq' | 'returns' | 'shipping';

import SizeGuide from './SizeGuide';
import NewsletterForm from './NewsletterForm';
interface FooterProps {
  onNavigate: (page: PageType) => void;
}
const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Company Info */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base lg:text-lg">D&P</span>
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-[#A83C56]">D&P TWIST</h3>
                <p className="text-xs lg:text-sm text-gray-400 italic">Twist in Every Kurti</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-base">
              Your destination for elegant and contemporary kurtis with a twist. We bring you the finest collection of handcrafted garments that celebrate Indian tradition with modern style and creativity.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#A83C56] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#A83C56] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#A83C56] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base lg:text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('about')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">About Us</button></li>
              <li><button onClick={() => onNavigate('new-arrivals')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">New Arrivals</button></li>
              <li><a href="#" className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Best Sellers</a></li>
              <li><button onClick={() => setIsSizeGuideOpen(true)} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Size Guide</button></li>
              {isSizeGuideOpen && (
                <SizeGuide onClose={() => setIsSizeGuideOpen(false)} />
              )}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-base lg:text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('contact')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Contact Us</button></li>
              <li><button onClick={() => onNavigate('shipping')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Shipping Info</button></li>
              <li><button onClick={() => onNavigate('returns')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Returns</button></li>
              <li><button onClick={() => onNavigate('faq')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">FAQ</button></li>
              {/* <li><button onClick={() => onNavigate('home')} className="text-gray-300 hover:text-[#A83C56] transition-colors text-sm lg:text-base">Track Order</button></li> */}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base lg:text-lg font-semibold">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 lg:w-5 lg:h-5 text-[#A83C56] flex-shrink-0" />
                <span className="text-gray-300 text-sm lg:text-base">+91 82914 75036</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 lg:w-5 lg:h-5 text-[#A83C56] flex-shrink-0" />
                <span className="text-gray-300 text-sm lg:text-base">info@dptwist.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 lg:w-5 lg:h-5 text-[#A83C56] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm lg:text-base">
                  Mumbai, Maharashtra 400001
                </span>
              </div>
              <div className='flex items-start space-x-3'>
                {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> */}
                  <NewsletterForm />
                {/* </div> */}
              </div>
            </div>            
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 lg:mt-12 pt-6 lg:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">            
            <p className="text-gray-400 text-xs lg:text-sm">
              © 2024 D&P Twist. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center space-x-4 lg:space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[#A83C56] text-xs lg:text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-[#A83C56] text-xs lg:text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-[#A83C56] text-xs lg:text-sm transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;