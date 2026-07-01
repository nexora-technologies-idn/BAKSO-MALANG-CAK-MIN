import React from 'react';
import { Sun, Moon, ShoppingBag, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  activeTab: 'home' | 'menu';
  setActiveTab: (tab: 'home' | 'menu') => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenReservation: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cart,
  setIsCartOpen,
  isDarkMode,
  toggleDarkMode,
  onOpenReservation,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { label: 'Beranda', value: 'home' as const, href: '#' },
    { label: 'Menu Favorit', value: 'menu' as const, href: '#menu' },
    { label: 'Gallery', value: null, href: '#gallery' },
    { label: 'Tentang Kami', value: null, href: '#about' },
    { label: 'Hubungi Kami', value: null, href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, value: 'home' | 'menu' | null, href: string) => {
    if (value !== null) {
      e.preventDefault();
      setActiveTab(value);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-rose-950/5 dark:border-white/5 glass-nav dark:glass-nav-dark shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col cursor-pointer"
            id="nav-logo"
          >
            <span className="font-serif text-2xl sm:text-3xl font-black text-brand-primary dark:text-rose-400 tracking-tight">
              Bakso Malang <span className="text-brand-secondary dark:text-rose-200">Cak Min</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-brand-secondary/70 dark:text-rose-200/50 -mt-1">
              Makan Enak Bersama Keluarga!
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isSelected = link.value ? activeTab === link.value : false;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.value, link.href)}
                  className={`font-sans text-sm font-semibold transition-all duration-300 pb-1 relative ${
                    isSelected 
                      ? 'text-brand-primary dark:text-rose-400' 
                      : 'text-brand-secondary dark:text-rose-200/80 hover:text-brand-primary dark:hover:text-rose-300'
                  }`}
                >
                  {link.label}
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-primary dark:bg-rose-400 rounded-full animate-fade-in" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-brand-secondary dark:text-rose-200 transition-colors"
              aria-label="Toggle dark mode"
              id="btn-dark-mode"
            >
              {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-brand-secondary dark:text-rose-200 transition-colors relative"
              aria-label="Open cart"
              id="btn-nav-cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-brand-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-brand-background dark:border-rose-950">
                  {cartCount}
                </span>
              )}
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/30"
              id="btn-nav-order"
             >
               Pesan via WhatsApp
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-brand-secondary dark:text-rose-200 focus:outline-none"
              aria-label="Toggle mobile menu"
              id="btn-mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-nav dark:glass-nav-dark border-t border-rose-950/5 dark:border-white/5 animate-fade-in">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.value, link.href)}
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold font-sans transition-colors ${
                  link.value && activeTab === link.value
                    ? 'bg-brand-primary/10 text-brand-primary dark:text-rose-400'
                    : 'text-brand-secondary dark:text-rose-200/90 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full mt-4 bg-brand-primary hover:bg-brand-primary-hover text-white py-3 rounded-full font-sans text-sm font-semibold uppercase tracking-wider transition-all duration-300"
            >Pesan via WhatsApp →
              
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
