import React, { useState, useMemo } from 'react';
import { Search, Star, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Product, PRODUCTS } from '../types';

interface MenuGridProps {
  onAddToCart: (product: Product) => void;
  onBackToHome?: () => void;
}

export default function MenuGrid({ onAddToCart, onBackToHome }: MenuGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [sortBy, setSortBy] = useState<string>('Popularitas');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const categories = ['Semua', 'Bakso', 'Mie Ayam', 'Minuman', 'Paket Hemat'];

  // Filter & Sort Products
  const processedProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by category
    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'Popularitas') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'Harga: Rendah ke Tinggi') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Harga: Tinggi ke Rendah') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Terbaru') {
      // Dummy newer items sorted by ID length as heuristic or stay same
      result.sort((a, b) => b.id.localeCompare(a.id));
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  // Pagination Logic
  const totalPages = Math.ceil(processedProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [processedProducts, currentPage]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Reset page to 1
  };

  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen bg-brand-background dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Title & Search bar */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          {onBackToHome && (
            <button 
              onClick={onBackToHome}
              className="flex items-center gap-2 text-brand-primary dark:text-rose-400 font-sans text-xs font-bold uppercase mb-4 hover:translate-x-[-4px] transition-transform"
              id="menu-btn-back"
            >
              <ArrowLeft size={14} />
              Kembali ke Beranda
            </button>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary dark:text-rose-400 mb-3">
            Sajian Autentik Kami
          </h1>
          <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Cita rasa murni langsung dari jantung kota Malang. Setiap mangkuk diracik dengan dedikasi penuh menggunakan bumbu terbaik dan daging berkualitas premium.
          </p>
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-80 group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-primary transition-colors" />
          <input
            type="text"
            placeholder="Cari bakso favoritmu..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-rose-500/50 focus:border-transparent dark:text-zinc-50 transition-all shadow-sm"
            id="menu-search-input"
          />
        </div>
      </div>

      {/* Sticky Categories & Sorters Filter Section */}
      <div className="sticky top-20 z-30 py-4 bg-brand-background/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-rose-950/5 dark:border-zinc-800/40 mb-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          
          {/* Category Chips */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-5 py-2 rounded-full font-sans text-xs font-bold transition-all duration-300 transform active:scale-95 ${
                    isSelected
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20 dark:bg-rose-500'
                      : 'bg-white dark:bg-zinc-900 text-brand-secondary dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                  id={`category-btn-${cat.toLowerCase().replace(' ', '-')}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <span className="text-xs font-bold font-sans text-brand-secondary/80 dark:text-zinc-400 uppercase tracking-wider">
              Urutkan:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded-xl px-4 py-2 font-sans text-xs font-semibold text-brand-secondary dark:text-zinc-200 focus:ring-2 focus:ring-brand-primary dark:focus:ring-rose-500 transition-all cursor-pointer outline-none shadow-sm"
              id="menu-sort-select"
            >
              <option value="Popularitas">Popularitas</option>
              <option value="Harga: Rendah ke Tinggi">Harga: Rendah ke Tinggi</option>
              <option value="Harga: Tinggi ke Rendah">Harga: Tinggi ke Rendah</option>
              <option value="Terbaru">Terbaru</option>
            </select>
          </div>

        </div>
      </div>

      {/* Menu Products Catalog Grid */}
      {paginatedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {paginatedProducts.map((product) => {
            const hasBadge = product.isFavorit || product.isBestSeller || product.isHemat;
            let badgeLabel = '';
            let badgeStyle = 'bg-brand-primary text-white';

            if (product.isFavorit) {
              badgeLabel = 'FAVORIT';
            } else if (product.isBestSeller) {
              badgeLabel = 'BEST SELLER';
              badgeStyle = 'bg-brand-gold text-amber-950';
            } else if (product.isHemat) {
              badgeLabel = 'HEMAT';
              badgeStyle = 'bg-emerald-600 text-white';
            }

            return (
              <div
                key={product.id}
                className="bg-white dark:bg-zinc-900 rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full border border-rose-950/5 dark:border-zinc-800/80"
                id={`product-card-${product.id}`}
              >
                {/* Photo frame */}
                <div className="relative h-56 sm:h-60 overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                  />
                  {hasBadge && (
                    <div className={`absolute top-4 right-4 ${badgeStyle} px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-md`}>
                      {badgeLabel}
                    </div>
                  )}
                </div>

                {/* Details Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="font-serif text-base sm:text-lg font-extrabold text-zinc-950 dark:text-zinc-50 leading-snug group-hover:text-brand-primary dark:group-hover:text-rose-400 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center text-brand-gold shrink-0">
                      <Star size={12} fill="currentColor" />
                      <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200 ml-0.5">{product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <p className="font-sans text-brand-secondary dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-850">
                    <span className="font-bold text-base sm:text-lg text-brand-primary dark:text-rose-400 font-sans">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-brand-primary hover:bg-brand-primary-hover text-white dark:bg-rose-500 dark:hover:bg-rose-600 p-3 rounded-xl transition-all duration-300 active:scale-95 shadow-md shadow-brand-primary/10"
                      id={`btn-add-menu-${product.id}`}
                      aria-label="Add to cart"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 bg-white dark:bg-zinc-900 rounded-[32px] border border-rose-950/5 dark:border-zinc-800/40 shadow-sm">
          <ShoppingBag size={48} className="mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
          <p className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-100">Sajian tidak ditemukan</p>
          <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm mt-1">Coba gunakan kata kunci pencarian atau kategori lain.</p>
        </div>
      )}

      {/* Pagination component */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-primary/10 hover:text-brand-primary transition-colors disabled:opacity-40 disabled:hover:bg-transparent"
            aria-label="Previous page"
            id="pagination-prev"
          >
            &larr;
          </button>
          {[...Array(totalPages)].map((_, index) => {
            const pageNum = index + 1;
            const isCurrent = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold font-sans text-sm ${
                  isCurrent
                    ? 'bg-brand-primary text-white dark:bg-rose-500'
                    : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-primary/5'
                }`}
                id={`pagination-btn-${pageNum}`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-brand-primary/10 hover:text-brand-primary transition-colors disabled:opacity-40 disabled:hover:bg-transparent"
            aria-label="Next page"
            id="pagination-next"
          >
            &rarr;
          </button>
        </div>
      )}

    </section>
  );
}
