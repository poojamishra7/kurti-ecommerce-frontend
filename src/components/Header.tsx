import React from 'react';
import { Search, ShoppingBag, Menu, Heart, User, Sparkles , X , LogOut} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from "../context/ProductContext";
import { Product } from '../types/Product';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
type PageType = 'home' | 'new-arrivals' | 'collections' | 'sale' | 'about' | 'checkout' | 'reviews' | 'size-guide' | 'wishlist' | 'contact' | 'faq' | 'returns' | 'shipping' | 'login' | 'register';

interface HeaderProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
  onNavigate: (page: PageType) => void;
  currentPage: PageType;
  onCheckout: () => void;
  onProductSelect?: (product: Product) => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick, onWishlistClick, onNavigate, currentPage }) => {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [searchResults, setSearchResults] = React.useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
   const products = useProducts();
  // Dummy implementation for wishlist count, replace with your actual logic or context
  const { getWishlistCount } = useWishlist();
  const wishlistCount = getWishlistCount();
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'new-arrivals', label: 'New Arrivals' },
    { id: 'collections', label: 'Collections' },
    { id: 'sale', label: 'Sale' },
    { id: 'about', label: 'About' },
  ] as const;

   const { isLoggedIn, user, logout } = useAuth();
  // Search functionality
  React.useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearchSelect = (product: Product) => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearchOpen(false);
    // if (onProductSelect) {
    //   onProductSelect(product);
    // }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#A83C56] to-[#8d334a] text-white text-sm py-2 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">Free shipping on orders above ₹999 | Use code: WELCOME10 for 10% off</span>
            <span className="sm:hidden">Free shipping ₹999+ | Code: WELCOME10</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3 lg:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 lg:space-x-3 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className="relative">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                  <img
                    src="src/assets/logo.png"
                    alt="Logo"
                    className="w-6 h-6 lg:w-8 lg:h-8 object-cover rounded-full"
                  />
                </div>
              </div>
              <div>
                <h1 className="text-lg lg:text-2xl font-bold text-[#A83C56] leading-none">D&P TWIST</h1>
                <p className="text-xs text-gray-500 italic hidden sm:block">Twist in Every Kurti</p>
              </div>
            </button>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as PageType)}
                className={`text-gray-700 hover:text-[#A83C56] transition-all duration-300 relative group ${
                  currentPage === item.id ? 'text-[#A83C56] font-semibold' : ''
                  }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#A83C56] transition-all duration-300 ${
                  currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </button>
            ))}
          </nav>

          {/* Search and actions */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            {/* Search - Hidden on small screens */}
            <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 transition-colors duration-300 focus-within:ring-2 focus-within:ring-[#A83C56]/20 relative">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search kurtis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                className="bg-transparent outline-none text-sm flex-1 placeholder:text-gray-400 w-32 lg:w-48"
              />
              
              {/* Search Results Dropdown */}
              {isSearchOpen && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 max-h-96 overflow-y-auto z-50">
                  {searchResults.slice(0, 6).map((product) => (
                    <div
                      key={product.productId}
                      onClick={() => handleSearchSelect(product)}
                      className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg mr-4"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-sm">{product.name}</h4>
                        <p className="text-[#A83C56] font-bold text-sm">₹{product.salePrice}</p>
            </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Search Button */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110"
            >
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            
            {/* User icon - Hidden on mobile */}
            {/* 👉 User Auth Section */}
            {isLoggedIn ? (
              <div className="relative group">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300 flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-700" />
                  <span className="hidden md:inline text-sm">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-xl shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                  <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              >
                <User className="w-5 h-5 text-gray-700" />
              </button>
            )}

            {/* Heart icon */}
            <button 
              onClick={onWishlistClick}
              className="relative hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110 group"
            >
              <Heart className="w-5 h-5 text-gray-700 group-hover:text-[#A83C56]-500 transition-colors duration-300" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#A83C56] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>


            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ShoppingBag className="w-5 h-5 text-gray-700" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#A83C56] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
              <Menu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
          
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 border-t pt-4 animate-slide-in-up">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-3 focus-within:ring-2 focus-within:ring-[#A83C56]/20 relative">
                <Search className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search kurtis..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-sm flex-1 placeholder:text-gray-400"
                />
              </div>
              
              {/* Mobile Search Results */}
              {searchResults.length > 0 && (
                <div className="mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 max-h-64 overflow-y-auto">
                  {searchResults.slice(0, 4).map((product) => (
                    <div
                      key={product.productId}
                      onClick={() => handleSearchSelect(product)}
                      className="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded-lg mr-3"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-sm">{product.name}</h4>
                        <p className="text-[#A83C56] font-bold text-sm">₹{product.salePrice}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          <div className="grid grid-cols-3 gap-2">
            {navItems.slice(0, 6).map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id as PageType);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-sm py-2 px-3 rounded-lg transition-all duration-300 ${
                  currentPage === item.id 
                    ? 'bg-[#A83C56] text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
        )}
      </div>
      
      {/* Search Overlay for mobile */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsSearchOpen(false)} />
      )}
    </header>
  );
};

export default Header;