import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Plus } from 'lucide-react';
import { Product, PRODUCTS } from '../types';

interface BestSellersProps {
  onAddToCart: (product: Product) => void;
}

export default function BestSellers({ onAddToCart }: BestSellersProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Only display products marked as Best Sellers
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = 340; // Approx card width + gap
      const newScrollLeft = direction === 'left' 
        ? scrollLeft - scrollAmount 
        : scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900 transition-colors duration-300 overflow-hidden" id="menu">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section with Navigation Triggers */}
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3">
              Paling Dicari
            </h2>
            <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm sm:text-base">
              Pilihan terfavorit pelanggan setia Bakso Malang Cak Min.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-primary hover:text-white dark:hover:bg-rose-500 hover:border-transparent transition-all duration-300 active:scale-90"
              aria-label="Scroll left"
              id="best-seller-prev"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-primary hover:text-white dark:hover:bg-rose-500 hover:border-transparent transition-all duration-300 active:scale-90"
              aria-label="Scroll right"
              id="best-seller-next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Cards Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth custom-scrollbar"
          style={{ scrollbarWidth: 'thin' }}
        >
          {bestSellers.map((product) => (
            <div 
              key={product.id}
              className="min-w-[280px] sm:min-w-[340px] md:min-w-[380px] snap-start flex-shrink-0"
              id={`best-seller-card-${product.id}`}
            >
              <div className="relative bg-brand-background dark:bg-zinc-950 rounded-[32px] p-5 border border-rose-950/5 dark:border-zinc-800/80 hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                
                {/* Best Seller Badge */}
                <div className="absolute top-4 left-4 z-20 bg-brand-gold text-amber-950 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase shadow-sm flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Best Seller
                </div>

                {/* Image Frame */}
                <div className="rounded-2xl overflow-hidden h-52 sm:h-60 mb-5 relative">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="font-serif text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-zinc-50 leading-tight group-hover:text-brand-primary dark:group-hover:text-rose-400 transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-brand-primary dark:text-rose-400 font-bold font-sans text-base sm:text-lg flex-shrink-0">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  <p className="text-brand-secondary dark:text-zinc-400 text-xs sm:text-sm line-clamp-2 mb-6 flex-grow">
                    {product.description}
                  </p>

                  {/* Rating & Action Button */}
                  <div className="flex justify-between items-center pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50">
                    <div className="flex items-center gap-1 text-brand-gold">
                      <Star size={14} fill="currentColor" />
                      <span className="font-bold text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">{product.rating.toFixed(1)}</span>
                      <span className="text-zinc-400 dark:text-zinc-500 text-[11px]">({product.reviewsCount}+)</span>
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className="flex items-center gap-1.5 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white px-4 py-2 rounded-xl transition-all duration-300 font-sans text-xs font-bold active:scale-95"
                      id={`btn-add-best-${product.id}`}
                    >
                      <Plus size={14} />
                      Tambah
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
