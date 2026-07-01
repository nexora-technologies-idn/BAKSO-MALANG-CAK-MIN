import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestSellers from './components/BestSellers';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import MenuGrid from './components/MenuGrid';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import { CartItem, Product } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'menu'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load cart and theme from localStorage on mount
useEffect(() => {
  const timer = setTimeout(() => setLoading(false), 1200);

  const savedCart = localStorage.getItem('cakmin_cart');
  if (savedCart) {
    try {
      setCart(JSON.parse(savedCart));
    } catch (e) {
      console.error('Failed to parse cart data', e);
    }
  }

  const savedTheme = localStorage.getItem('cakmin_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

  setIsDarkMode(initialDark);

  if (initialDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  return () => clearTimeout(timer);
}, []);

  // Sync cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('cakmin_cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    const updatedCart = [...cart];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({ product, quantity: 1 });
    }

    saveCart(updatedCart);
    
    // Auto open cart drawer as confirmation feedback
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const updatedCart = cart.map((item) => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(updatedCart);
  };

  const handleRemoveItem = (productId: string) => {
    const updatedCart = cart.filter((item) => item.product.id !== productId);
    saveCart(updatedCart);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    localStorage.setItem('cakmin_theme', nextDark ? 'dark' : 'light');
    
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="min-h-screen bg-brand-background dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Main Content Sections based on Selected Tab */}
      {activeTab === 'home' ? (
        <main className="animate-fade-in">
          {/* Hero Banner */}
          <Hero 
            onSeeMenu={() => {
              setActiveTab('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
            onOpenReservation={() => setIsReservationOpen(true)} 
          />

          {/* Horizontal Scrolling Best Sellers */}
          <BestSellers onAddToCart={handleAddToCart} />

          {/* Our Story & History */}
          <About />

          {/* Masonry Corners Gallery */}
          <Gallery />

          {/* Reviews Grid */}
          <Testimonials />

          {/* Interactive Contacts & Map */}
          <Contact onOpenReservation={() => setIsReservationOpen(true)} />
        </main>
      ) : (
        <main className="animate-fade-in">
          {/* Dedicated Catalog Menu View */}
          <MenuGrid 
            onAddToCart={handleAddToCart} 
            onBackToHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>
      )}

      {/* Structured Footer */}
      <Footer onNavigate={(tab) => setActiveTab(tab)} />

      {/* Interactive Floating Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Interactive Reservation / Inquiry Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

    </div>
  );
}
