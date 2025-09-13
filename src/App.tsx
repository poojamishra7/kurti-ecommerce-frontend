import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Cart from './components/Cart';
import CheckoutPage from './components/CheckoutPage';
import NewArrivals from './components/NewArrivals';
import Collections from './components/Collections';
import Sale from './components/Sale';
import About from './components/About';
import Reviews from './components/Reviews'
import { CartProvider } from './context/CartContext';
import SizeGuidePage from './components/SizeGuide';
import { WishlistProvider } from './context/WishlistContext';
import WishlistPage from './components/WishlistPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

type PageType = 'home' | 'new-arrivals' | 'collections' | 'sale' | 'about' | 'checkout' | 'contact' | 'faq' | 'returns' | 'shipping' | 'reviews' | 'size-guide' | 'wishlist' | 'login' | 'register' | 'forgotPassword';

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#A83C56]"></div>
  </div>
);
function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const ContactUs = React.lazy(() => import('./components/ContactUs'));
  const FAQ = React.lazy(() => import('./components/FAQ'));
  const Returns = React.lazy(() => import('./components/Returns'));
  const ShippingInfo = React.lazy(() => import('./components/ShippingInfo'));

  const renderPage = () => {
    switch (currentPage) {
      case 'new-arrivals':
        return <NewArrivals />;
      case 'collections':
        return <Collections />;
      case 'sale':
        return <Sale />;
      case 'about':
        return <About onNavigate={setCurrentPage} />;
      case 'checkout':
        return (
          <CheckoutPage
            onBack={() => setCurrentPage('home')}
            onAddReview={() => setCurrentPage('reviews')}
          />)
      case 'reviews':
        return <Reviews onBack={() => setCurrentPage('home')} />;
      case 'size-guide':
        return <SizeGuidePage onClose={() => setCurrentPage('home')} />;
      case 'wishlist':
        return <WishlistPage onBack={() => setCurrentPage('home')} />;
      case 'faq':
        return <React.Suspense fallback={<Loader />}> <FAQ /> </React.Suspense>
      case 'returns':
        return <React.Suspense fallback={<Loader />}> <Returns /></React.Suspense>
      case 'shipping':
        return <React.Suspense fallback={<Loader />}> <ShippingInfo /></React.Suspense>
      case 'contact':
        return <React.Suspense fallback={<Loader />}><ContactUs /></React.Suspense>
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;

      case 'register':
        return <RegisterPage onNavigate={setCurrentPage} />;
      case 'forgotPassword':
        const ForgotPasswordPage = React.lazy(() => import('./components/ForgotPasswordPage'));
        return <React.Suspense fallback={<Loader />}><ForgotPasswordPage onNavigate={setCurrentPage} /></React.Suspense>;
      default:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <FeaturedProducts onNavigate={setCurrentPage} />
            <Categories />
            <ProductGrid />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen bg-white">
          <Header
            onCartClick={() => setIsCartOpen(true)}
            onNavigate={setCurrentPage}
            currentPage={currentPage}
            onCheckout={() => setCurrentPage('checkout')}
            onWishlistClick={() => setCurrentPage('wishlist')}
          />
          {renderPage()}
          <Footer onNavigate={setCurrentPage} />
          <Cart
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => {
              setIsCartOpen(false);
              setCurrentPage('checkout');
            }}
          />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;